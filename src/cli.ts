#!/usr/bin/env node
import { spawnSync } from 'node:child_process'
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { parseArgs } from 'node:util'
import { consola } from 'consola'
import { join, relative, resolve } from 'pathe'
import { escapePath, glob, isDynamicPattern } from 'tinyglobby'
import { GUIDE_URL, migrateFiles, migrations, prefixOf } from './codemod'

const IGNORE = ['**/node_modules/**', '**/dist/**', '**/coverage/**', '**/.git/**', '**/.output/**', '**/.nuxt/**', '**/.data/**', '**/.cache/**', '**/.vercel/**', '**/.netlify/**', '**/.wrangler/**', '**/.turbo/**', '**/.yarn/**']
const EXTENSIONS = '{vue,js,jsx,ts,tsx,mjs,mts,cjs,cts,css,scss,sass,less,styl,pcss,postcss,md}'
const CONFIG = /(?:^|[\\/])(?:nuxt|vite)\.config\.[cm]?[jt]s$/

const HELP = `Usage: nuxt-ui migrate [paths...] [options]

Migrates an app from Nuxt UI v4 to v5: rewrites what the migration guide
allows, and lists the places to check by hand. Run it once, on v4 code:
some v4 names are also v5 names, which a second run would move again.
A file it can't parse is skipped and the exit code is 1.

Options:
  --dry              List the files it would change without writing them
  --section <list>   Only run these sections of the guide, comma separated or repeated:
                     ${migrations.map(migration => migration.section).join(', ')}
  --prefix <prefix>  The component prefix (default: read from the module options, else U)
  -h, --help         Show this help

${GUIDE_URL}`

async function run(argv: string[]) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      dry: { type: 'boolean' },
      section: { type: 'string', multiple: true },
      prefix: { type: 'string' },
      help: { type: 'boolean', short: 'h' }
    }
  })

  const [command, ...paths] = positionals
  if (values.help || command !== 'migrate') {
    console.log(HELP)
    process.exit(values.help ? 0 : 1)
  }

  const sections = values.section?.flatMap(value => value.split(',')).map(section => section.trim()).filter(Boolean)
  const unknown = sections?.filter(section => !migrations.some(migration => migration.section === section))
  if (unknown?.length) {
    consola.error(`Unknown section: ${unknown.join(', ')}`)
    process.exit(1)
  }

  const cwd = process.cwd()
  // Files named one by one are migrated even when git ignores them
  const named = new Set<string>()
  const patterns = (await Promise.all((paths.length ? paths : ['.']).map(async (path) => {
    // A path that exists is taken literally: `(auth)` and `[...slug].vue` aren't patterns
    const stats = await stat(resolve(cwd, path)).catch(() => undefined)
    if (!stats) {
      if (isDynamicPattern(path)) return path
      consola.error(`${path}: no such file or directory`)
      process.exit(1)
    }
    const literal = escapePath(path.replace(/\/$/, ''))
    // `package.json` for the dependencies the guide upgrades, like TanStack Table
    if (!stats.isDirectory()) named.add(resolve(cwd, path))
    return stats.isDirectory() ? [`${literal}/**/*.${EXTENSIONS}`, `${literal}/**/package.json`] : [literal]
  }))).flat()
  // `dot`: `.vitepress` and `.storybook` hold components too
  const found = await glob(patterns, { cwd, ignore: IGNORE, absolute: true, dot: true })
  // What git ignores isn't in the commit to go back to: generated or local files stay as they are
  const ignored = gitIgnored(cwd, found.filter(filename => !named.has(filename)))
  const files = found.filter(filename => !ignored.has(filename))
  if (ignored.size) consola.info(`${ignored.size} files ignored by git were skipped. Name one to migrate it anyway.`)

  let changed = 0
  let reported = 0
  const failed: string[] = []
  const applied = new Set<string>()

  // Read together: settings move between files, like `ui.colors` from `app.config.ts` to the stylesheet.
  // A few at a time, so a large app doesn't run out of file descriptors.
  const read: { filename: string, code: string | Error }[] = []
  for (let start = 0; start < files.length; start += 64) {
    read.push(...await Promise.all(files.slice(start, start + 64).map(async filename => ({ filename, code: await readFile(filename, 'utf8').catch((error: Error) => error) }))))
  }
  const sources: { filename: string, code: string }[] = []
  for (const { filename, code } of read) {
    if (typeof code === 'string') {
      sources.push({ filename, code })
    } else {
      failed.push(filename)
      consola.error(`${relative(cwd, resolve(filename))}: skipped, ${code.message}`)
    }
  }
  // The rest of the app still sets the prefix and the fonts, from outside the paths or ignored by git:
  // its configs (the root ones and their layers count) and stylesheets are read, not written
  const context: { filename: string, code: string }[] = []
  const taken = new Set(read.map(source => source.filename))
  const others = (await glob([`**/{nuxt,vite}.config.{js,ts,mjs,mts,cjs,cts}`, `**/*.{css,scss,sass,less,styl,pcss,postcss}`], { cwd, ignore: IGNORE, absolute: true, dot: true })).filter(filename => !taken.has(filename))
  const unreadable = read.filter(({ filename, code }) => typeof code !== 'string' && CONFIG.test(filename)).map(({ filename }) => filename)
  for (const filename of others) {
    const code = await readFile(filename, 'utf8').catch(() => undefined)
    if (code !== undefined) context.push({ filename, code })
    else if (CONFIG.test(filename)) unreadable.push(filename)
  }
  // A config it can't read may set the prefix too
  if (values.prefix === undefined && unreadable.length) {
    consola.error(`${unreadable.map(filename => relative(cwd, filename)).join(', ')} can't be read, so neither can the component \`prefix\` of the module options: pass it with \`--prefix\`. Nothing was changed.`)
    process.exit(1)
  }
  if (values.prefix === undefined && prefixOf([...sources, ...context]) === null) {
    // Reading components as `U` would migrate the wrong ones
    consola.error('The component `prefix` of the module options can\'t be read: pass it with `--prefix`. Nothing was changed.')
    process.exit(1)
  }
  const results = migrateFiles(sources, { prefix: values.prefix, sections, context, dry: values.dry })

  // All or nothing: a setting moved out of one file must not be lost when writing the other fails
  const pending = [...results.entries()].filter(([index, result]) => !result.error && result.code !== sources[index]!.code)
  if (!values.dry && pending.length) {
    // The originals stay on disk until every file is written or put back
    const backup = await mkdtemp(join(tmpdir(), 'nuxt-ui-migrate-'))
    const copies = new Map<number, string>()
    for (const [index] of pending) {
      // The index alone: a long file name plus a prefix can pass the name limit
      const copy = join(backup, String(index))
      await writeFile(copy, sources[index]!.code)
      copies.set(index, copy)
    }
    const written: number[] = []
    try {
      for (const [index, result] of pending) {
        written.push(index)
        await writeFile(result.filename, result.code)
      }
    } catch (error) {
      // The file that failed is put back too: a failed write can leave it cut short
      const lost: string[] = []
      for (const index of written) {
        await writeFile(sources[index]!.filename, sources[index]!.code).catch(() => lost.push(`${relative(cwd, sources[index]!.filename)} (original in ${copies.get(index)})`))
      }
      if (lost.length) throw new Error(`Writing failed: ${(error as Error).message}. These files could not be put back:\n${lost.join('\n')}`, { cause: error })
      await clean(backup)
      throw new Error(`Nothing was migrated, writing failed: ${(error as Error).message}`, { cause: error })
    }
    await clean(backup)
  }

  for (const [index, result] of results.entries()) {
    const name = relative(cwd, resolve(result.filename))
    if (result.error) {
      failed.push(name)
      consola.error(`${name}: skipped, ${result.error.message}`)
      continue
    }

    for (const section of result.notes) applied.add(section)
    if (result.code !== sources[index]!.code) {
      changed++
      for (const [section] of result.changes) applied.add(section)
      consola.success(`${name} ${result.changes.map(([section, count]) => `(${section}: ${count})`).join(' ')}`)
    }

    for (const report of result.reports) {
      reported++
      consola.warn(`${name}:${report.line}:${report.column} ${report.message}\n  ${report.snippet}\n  ${GUIDE_URL}#${report.section}`)
    }
  }

  for (const migration of migrations) {
    if (migration.note && applied.has(migration.section)) {
      consola.warn(`${migration.note}\n  ${GUIDE_URL}#${migration.section}`)
    }
  }

  consola.info(`${files.length} files scanned, ${changed} ${values.dry ? 'would change' : 'changed'}, ${reported} to check by hand${failed.length ? `, ${failed.length} skipped` : ''}.`)
  // A skipped file isn't migrated: an agent running this mustn't read it as done
  if (failed.length) process.exitCode = 1
}

/** Removes the backups. A failure here changes nothing in the app, so it only warns. */
async function clean(backup: string) {
  await rm(backup, { recursive: true, force: true }).catch((error: Error) => consola.warn(`Could not remove the backups in ${backup}: ${error.message}`))
}

run(process.argv.slice(2)).catch((error) => {
  // A mistyped option is the user's, not a crash: no stack
  consola.error(String(error.code).startsWith('ERR_PARSE_ARGS') ? error.message : error)
  process.exit(1)
})

/** The files git ignores, none outside a repository or without git. */
function gitIgnored(cwd: string, files: string[]): Set<string> {
  if (!files.length) return new Set()
  // The repository root as a path from `cwd` (`../../`), so sibling paths such as `../shared` are listed too and keep the spelling of `cwd`
  // Relative `GIT_DIR` and the like name paths from `cwd`: made absolute, they keep their meaning from the root
  const env = { ...process.env }
  for (const name of ['GIT_DIR', 'GIT_WORK_TREE', 'GIT_COMMON_DIR', 'GIT_INDEX_FILE', 'GIT_OBJECT_DIRECTORY']) {
    if (env[name]) env[name] = resolve(cwd, env[name])
  }
  const inside = spawnSync('git', ['rev-parse', '--is-inside-work-tree', '--show-cdup'], { cwd, env, encoding: 'utf8' })
  // Without git, `stdout` is null
  if (inside.status !== 0 || !inside.stdout) return new Set()
  const [worktree, cdup = ''] = inside.stdout.split('\n')
  if (worktree?.trim() !== 'true') return new Set()
  const root = resolve(cwd, cdup.trim())
  // Untracked files and folders the ignore rules match, relative to the root: submodules aren't entered
  const result = spawnSync('git', ['ls-files', '-z', '--others', '--ignored', '--exclude-standard', '--directory'], { cwd: root, env, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 })
  if (result.status !== 0) throw new Error(`git could not list the files it ignores: ${result.stderr.trim() || `exit code ${result.status}`}. Nothing was changed.`)
  const entries = result.stdout.split('\0').filter(Boolean)
  const exact = new Set(entries.filter(entry => !entry.endsWith('/')).map(entry => resolve(root, entry)))
  const folders = entries.filter(entry => entry.endsWith('/')).map(entry => `${resolve(root, entry)}/`)
  return new Set(files.filter(filename => exact.has(filename) || folders.some(folder => filename.startsWith(folder))))
}
