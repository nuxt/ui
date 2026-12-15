#!/usr/bin/env node
import { readFile, stat, writeFile } from 'node:fs/promises'
import { parseArgs } from 'node:util'
import { consola } from 'consola'
import { relative, resolve } from 'pathe'
import { escapePath, glob, isDynamicPattern } from 'tinyglobby'
import { GUIDE_URL, migrateFiles, migrations } from './codemod'

const IGNORE = ['**/node_modules/**', '**/dist/**', '**/coverage/**', '**/.git/**', '**/.output/**', '**/.nuxt/**', '**/.data/**', '**/.cache/**', '**/.vercel/**', '**/.netlify/**', '**/.wrangler/**', '**/.turbo/**', '**/.yarn/**']
const EXTENSIONS = '{vue,js,jsx,ts,tsx,mjs,mts,cjs,cts,css,scss,sass,less,styl,pcss,postcss}'

const HELP = `Usage: nuxt-ui migrate [paths...] [options]

Migrates an app from Nuxt UI v4 to v5: rewrites what the migration guide
allows, and lists the places to check by hand.

Options:
  --dry              List the files it would change without writing them
  --section <list>   Only run these sections of the guide, comma separated:
                     ${migrations.map(migration => migration.section).join(', ')}
  --prefix <prefix>  The component prefix set in the module options (default: U)
  -h, --help         Show this help

${GUIDE_URL}`

async function run(argv: string[]) {
  const { values, positionals } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      dry: { type: 'boolean' },
      section: { type: 'string' },
      prefix: { type: 'string', default: 'U' },
      help: { type: 'boolean', short: 'h' }
    }
  })

  const [command, ...paths] = positionals
  if (values.help || command !== 'migrate') {
    console.log(HELP)
    process.exit(values.help ? 0 : 1)
  }

  const sections = values.section?.split(',').map(section => section.trim()).filter(Boolean)
  const unknown = sections?.filter(section => !migrations.some(migration => migration.section === section))
  if (unknown?.length) {
    consola.error(`Unknown section: ${unknown.join(', ')}`)
    process.exit(1)
  }

  const cwd = process.cwd()
  const patterns = await Promise.all((paths.length ? paths : ['.']).map(async (path) => {
    // A path that exists is taken literally: `(auth)` and `[...slug].vue` aren't patterns
    const stats = await stat(resolve(cwd, path)).catch(() => undefined)
    if (!stats) {
      if (isDynamicPattern(path)) return path
      consola.error(`${path}: no such file or directory`)
      process.exit(1)
    }
    const literal = escapePath(path.replace(/\/$/, ''))
    return stats.isDirectory() ? `${literal}/**/*.${EXTENSIONS}` : literal
  }))
  // `dot`: `.vitepress` and `.storybook` hold components too
  const files = await glob(patterns, { cwd, ignore: IGNORE, absolute: true, dot: true })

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
  const results = migrateFiles(sources, { prefix: values.prefix, sections })

  // All or nothing: a setting moved out of one file must not be lost when writing the other fails
  if (!values.dry) {
    const written: number[] = []
    try {
      for (const [index, result] of results.entries()) {
        if (result.error || result.code === sources[index]!.code) continue
        await writeFile(result.filename, result.code)
        written.push(index)
      }
    } catch (error) {
      for (const index of written) await writeFile(sources[index]!.filename, sources[index]!.code).catch(() => {})
      throw new Error(`Nothing was migrated, writing failed: ${(error as Error).message}`, { cause: error })
    }
  }

  for (const [index, result] of results.entries()) {
    const name = relative(cwd, resolve(result.filename))
    if (result.error) {
      failed.push(name)
      consola.error(`${name}: skipped, ${result.error.message}`)
      continue
    }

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

run(process.argv.slice(2)).catch((error) => {
  // A mistyped option is the user's, not a crash: no stack
  consola.error(String(error.code).startsWith('ERR_PARSE_ARGS') ? error.message : error)
  process.exit(1)
})
