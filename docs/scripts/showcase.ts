/**
 * Proposes showcase entries from nuxt.fyi, which lists Nuxt sites shared on Bluesky.
 *
 * Every hit scanned since the last run is fetched and kept when its HTML has the
 * `<style id="nuxt-ui-colors">` tag rendered by the colors plugin. Candidates are inserted
 * in `content/showcase.yml` with a screenshot, and recorded in `showcase.json` so a site
 * removed during review is never proposed again. Current entries that stopped responding
 * or lost the tag are listed in the pull request body, never removed.
 *
 * Usage: node scripts/showcase.ts [--max=20] [--body=path/to/body.md]
 */
import { existsSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import captureWebsite from 'capture-website'

interface Hit {
  domain: string
  scannedAt: number
  finalUrl: string | null
  title: string | null
  siteCategory: string | null
  rank: number | null
  image: {
    screenshotKey: string | null
    nsfwLabel: string | null
    captureQuality: string | null
  } | null
}

interface HitsResponse {
  pageCount: number
  hits: Hit[]
}

interface State {
  /** `scannedAt` of the last nuxt.fyi hit checked */
  cursor: number
  /** Hosts already proposed, kept or not */
  reviewed: string[]
}

interface Entry {
  name: string
  url: string
  /** Index of the `- name:` line */
  start: number
  /** Index of the line after the entry */
  end: number
}

interface Candidate {
  name: string
  url: string
  host: string
  hit: Hit
  screenshot: boolean
}

type Check = { ok: true, nuxtUI: boolean } | { ok: false, reason: string }

const API = 'https://nuxt.fyi/api'
const IMAGES = 'https://ik.imagekit.io/roe'
const MARKER = /id=["']?nuxt-ui-colors\b/
const CONCURRENCY = 8
const USER_AGENT = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'

const docsDir = join(import.meta.dirname, '..')
const showcasePath = join(docsDir, 'content/showcase.yml')
const statePath = join(import.meta.dirname, 'showcase.json')

const { values: args } = parseArgs({
  options: {
    max: { type: 'string', default: '20' },
    body: { type: 'string' }
  }
})
const max = Number(args.max)

function hostOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '')
}

function parseEntries(lines: string[]): Entry[] {
  const entries: Entry[] = []
  for (const [index, line] of lines.entries()) {
    const name = line.match(/^ {2}- name: (.+)$/)?.[1]
    if (name) {
      entries.push({ name: unquote(name), url: '', start: index, end: index + 1 })
      continue
    }
    const entry = entries.at(-1)
    if (entry && entry.end === index && line.startsWith('    ')) {
      entry.end = index + 1
      const url = line.match(/^ {4}url: (.+)$/)?.[1]
      if (url) {
        entry.url = unquote(url)
      }
    }
  }
  return entries
}

function unquote(value: string): string {
  value = value.trim()
  if (value.startsWith('"')) {
    return JSON.parse(value)
  }
  if (value.startsWith('\'')) {
    return value.slice(1, -1).replace(/''/g, '\'')
  }
  return value
}

function yamlString(value: string): string {
  return /^[\p{L}\p{N}][\p{L}\p{N} .,()!?'&/+-]*$/u.test(value) ? value : JSON.stringify(value)
}

/** Same file name as `modules/showcase.ts` */
function screenshotPath(name: string): string {
  return join(docsDir, 'public/assets/showcase', `${name.toLowerCase().replace(/\s/g, '-')}.png`)
}

function nameFromTitle(title: string | null, host: string): string {
  return title?.split(/\s+[|·•–—-]\s+|:\s/)[0]?.trim() || host
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, { signal: AbortSignal.timeout(30_000) })
  if (!res.ok) {
    throw new Error(`${url} answered ${res.status}`)
  }
  return res.json() as Promise<T>
}

/** Hits scanned after `cursor`, oldest first, one per domain */
async function fetchHits(cursor: number): Promise<Hit[]> {
  const hits = new Map<string, Hit>()
  for (let page = 1; ; page++) {
    const res = await fetchJson<HitsResponse>(`${API}/hits?page=${page}&sort=scanned_at&order=desc`)
    for (const hit of res.hits) {
      if (hit.scannedAt <= cursor) {
        return [...hits.values()].reverse()
      }
      if (!hits.has(hit.domain)) {
        hits.set(hit.domain, hit)
      }
    }
    if (page >= res.pageCount) {
      return [...hits.values()].reverse()
    }
  }
}

async function check(url: string): Promise<Check> {
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': USER_AGENT, 'accept': 'text/html' },
      signal: AbortSignal.timeout(15_000)
    })
    if (!res.ok) {
      return { ok: false, reason: `HTTP ${res.status}` }
    }
    return { ok: true, nuxtUI: MARKER.test(await res.text()) }
  } catch (error) {
    return { ok: false, reason: error instanceof Error ? error.message : String(error) }
  }
}

async function mapInBatches<T, R>(items: T[], fn: (item: T) => Promise<R>, stop: (result: R, item: T) => boolean): Promise<void> {
  for (let i = 0; i < items.length; i += CONCURRENCY) {
    const batch = items.slice(i, i + CONCURRENCY)
    const results = await Promise.all(batch.map(fn))
    for (const [index, result] of results.entries()) {
      if (stop(result, batch[index]!)) {
        return
      }
    }
  }
}

const state: State = JSON.parse(await readFile(statePath, 'utf8'))
const lines = (await readFile(showcasePath, 'utf8')).trimEnd().split('\n')
const entries = parseEntries(lines)
const known = new Set([...state.reviewed, ...entries.map(entry => hostOf(entry.url))])

// Look for new sites
const hits = await fetchHits(state.cursor)
console.log(`${hits.length} hits scanned since ${new Date(state.cursor).toISOString()}`)

const candidates: Candidate[] = []
let cursor = hits.at(-1)?.scannedAt ?? state.cursor

const eligible = hits.filter(hit => hit.finalUrl && hit.image?.nsfwLabel === 'safe' && hit.image.captureQuality === 'ok')
await mapInBatches(eligible, async (hit) => {
  const url = new URL(hit.finalUrl!)
  const host = hostOf(url.href)
  if (known.has(host) || known.has(hostOf(`https://${hit.domain}`))) {
    return null
  }
  const result = await check(url.href)
  return result.ok && result.nuxtUI ? { host, url: `${url.origin}${url.pathname}` } : null
}, (result, hit) => {
  if (result && !known.has(result.host)) {
    known.add(result.host)
    candidates.push({ name: '', url: result.url, host: result.host, hit, screenshot: false })
  }
  if (candidates.length >= max) {
    cursor = hit.scannedAt
    return true
  }
  return false
})
console.log(`${candidates.length} candidates`)

for (const candidate of candidates) {
  const names = new Set(parseEntries(lines).map(entry => entry.name.toLowerCase()))
  let name = nameFromTitle(candidate.hit.title, candidate.host)
  if (names.has(name.toLowerCase()) || existsSync(screenshotPath(name))) {
    name = candidate.host
  }
  candidate.name = name

  const current = parseEntries(lines)
  const next = current.find(entry => entry.name.localeCompare(name, 'en', { sensitivity: 'base' }) > 0)
  const at = next?.start ?? current.at(-1)!.end
  lines.splice(at, 0, `  - name: ${yamlString(name)}`, `    url: ${candidate.url}`)

  try {
    await captureWebsite.file(candidate.url, screenshotPath(name), { launchOptions: { headless: true } })
    candidate.screenshot = true
  } catch (error) {
    console.error(`Screenshot of ${candidate.url} failed:`, error)
  }
}

if (candidates.length) {
  await writeFile(showcasePath, `${lines.join('\n')}\n`)
  state.cursor = cursor
  state.reviewed = [...new Set([...state.reviewed, ...candidates.map(candidate => candidate.host)])].sort()
  await writeFile(statePath, `${JSON.stringify(state, null, 2)}\n`)
}

// Check current entries
const issues: string[] = []
await mapInBatches(entries, async entry => ({ entry, result: await check(entry.url) }), ({ entry, result }) => {
  if (!result.ok) {
    issues.push(`- [${entry.name}](${entry.url}): ${result.reason}`)
  } else if (!result.nuxtUI) {
    issues.push(`- [${entry.name}](${entry.url}): no \`nuxt-ui-colors\` tag`)
  }
  return false
})
console.log(`${issues.length} current entries to check`)

if (args.body) {
  const body = [
    `Sites from [nuxt.fyi](https://nuxt.fyi) that render the \`nuxt-ui-colors\` style tag. Remove the ones that don't belong in the showcase before merging, they won't be proposed again.`,
    '',
    '| Site | Rank | Category | Capture |',
    '| --- | --- | --- | --- |',
    ...candidates.map(({ name, url, hit, screenshot }) => {
      const preview = hit.image?.screenshotKey ? `<img src="${IMAGES}${hit.image.screenshotKey}?tr=w-480" width="240">` : ''
      return `| [${name}](${url})<br>[nuxt.fyi](https://nuxt.fyi/hits/${hit.domain})${screenshot ? '' : '<br>Screenshot failed'} | ${hit.rank ?? ''} | ${hit.siteCategory ?? ''} | ${preview} |`
    })
  ]
  if (issues.length) {
    body.push('', 'These current entries failed to load or lost the tag. A site that only renders on the client never has it.', '', ...issues)
  }
  await writeFile(args.body, `${body.join('\n')}\n`)
}
