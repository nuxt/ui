/**
 * Keeps `content/showcase.yml` up to date, using nuxt.fyi to find new sites.
 *
 * Current entries are removed with their screenshot when they fail to load or no longer
 * render the `<style id="nuxt-ui-colors">` tag of the colors plugin, in a plain request
 * and then in a browser. Every nuxt.fyi hit scanned since the last run is fetched and kept
 * when its HTML has that tag. Candidates are inserted with a screenshot, and recorded in
 * `showcase.json` so a site removed during review is never proposed again.
 *
 * Usage: node scripts/showcase.ts [--max=20] [--body=path/to/body.md]
 */
import { existsSync } from 'node:fs'
import { readFile, rm, writeFile } from 'node:fs/promises'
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

interface Removal {
  entry: Entry
  reason: string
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

/** Plain when YAML reads it back as the same string, quoted otherwise (`2026`, `true`, `null`) */
function yamlString(value: string): string {
  const plain = /^\p{L}[\p{L}\p{N} .,()!?'&/+-]*$/u.test(value) && !/^(?:true|false|yes|no|on|off|null)$/i.test(value)
  return plain ? value : JSON.stringify(value)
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
    return { ok: false, reason: errorMessage(error) }
  }
}

/** Second opinion for client only apps, which add the tag late, and sites that block plain requests */
async function checkInBrowser(url: string): Promise<Check> {
  let result: Check = { ok: false, reason: 'Page did not load' }
  try {
    await captureWebsite.buffer(url, {
      timeout: 30,
      launchOptions: { headless: true },
      beforeScreenshot: async (page) => {
        const { status, nuxtUI } = await page.evaluate(() => ({
          status: (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.responseStatus ?? 0,
          nuxtUI: !!document.getElementById('nuxt-ui-colors')
        }))
        result = status >= 400 ? { ok: false, reason: `HTTP ${status}` } : { ok: true, nuxtUI }
      }
    })
  } catch (error) {
    return { ok: false, reason: errorMessage(error) }
  }
  return result
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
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

// Remove current entries that are down or no longer use Nuxt UI
const removals: Removal[] = []
await mapInBatches(entries, async (entry): Promise<Removal | null> => {
  const result = await check(entry.url)
  if (result.ok && result.nuxtUI) {
    return null
  }
  const browser = await checkInBrowser(entry.url)
  if (browser.ok && browser.nuxtUI) {
    return null
  }
  return { entry, reason: browser.ok ? 'No longer uses Nuxt UI' : browser.reason }
}, (removal) => {
  if (removal) {
    removals.push(removal)
  }
  return false
})
for (const { entry } of removals.toSorted((a, b) => b.entry.start - a.entry.start)) {
  lines.splice(entry.start, entry.end - entry.start)
  await rm(screenshotPath(entry.name), { force: true })
}
console.log(`${removals.length} entries removed`)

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
  return result.ok && result.nuxtUI ? { host, url: `${url.origin}${url.pathname}${url.search}` } : null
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

if (candidates.length || removals.length) {
  await writeFile(showcasePath, `${lines.join('\n')}\n`)
  state.cursor = cursor
  state.reviewed = [...new Set([...state.reviewed, ...candidates.map(candidate => candidate.host)])].sort()
  await writeFile(statePath, `${JSON.stringify(state, null, 2)}\n`)
}

if (args.body) {
  const body: string[] = []
  if (candidates.length) {
    body.push(
      `Sites from [nuxt.fyi](https://nuxt.fyi) that render the \`nuxt-ui-colors\` style tag. Remove the ones that don't belong in the showcase before merging, they won't be proposed again.`,
      '',
      '| Site | Rank | Category | Capture |',
      '| --- | --- | --- | --- |',
      ...candidates.map(({ name, url, hit, screenshot }) => {
        const preview = hit.image?.screenshotKey ? `<img src="${IMAGES}${hit.image.screenshotKey}?tr=w-480" width="240">` : ''
        return `| [${name}](${url})<br>[nuxt.fyi](https://nuxt.fyi/hits/${hit.domain})${screenshot ? '' : '<br>Screenshot failed'} | ${hit.rank ?? ''} | ${hit.siteCategory ?? ''} | ${preview} |`
      }),
      ''
    )
  }
  if (removals.length) {
    body.push(
      'These entries were removed after failing both a plain request and a browser check. Restore one by reverting its lines and screenshot before merging.',
      '',
      ...removals.map(({ entry, reason }) => `- [${entry.name}](${entry.url}): ${reason}`)
    )
  }
  await writeFile(args.body, `${body.join('\n').trim()}\n`)
}
