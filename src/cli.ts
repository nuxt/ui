#!/usr/bin/env node
import { readFile, stat, writeFile } from 'node:fs/promises'
import { parseArgs } from 'node:util'
import { consola } from 'consola'
import { relative, resolve } from 'pathe'
import { escapePath, glob, isDynamicPattern } from 'tinyglobby'
import { GUIDE_URL, migrate, migrations } from './codemod'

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

  for (const file of files) {
    const name = relative(cwd, resolve(file))
    try {
      const code = await readFile(file, 'utf8')
      const result = migrate(code, file, { prefix: values.prefix, sections })

      if (result.code !== code) {
        if (!values.dry) {
          await writeFile(file, result.code)
        }
        changed++
        for (const [section] of result.changes) applied.add(section)
        consola.success(`${name} ${result.changes.map(([section, count]) => `(${section}: ${count})`).join(' ')}`)
      }

      for (const report of result.reports) {
        reported++
        consola.warn(`${name}:${report.line}:${report.column} ${report.message}\n  ${report.snippet}\n  ${GUIDE_URL}#${report.section}`)
      }
    } catch (error) {
      failed.push(name)
      consola.error(`${name}: skipped, ${(error as Error).message}`)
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
