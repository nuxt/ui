#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises'
import { defineCommand, runMain } from 'citty'
import { consola } from 'consola'
import { relative, resolve } from 'pathe'
import { glob } from 'tinyglobby'
import { GUIDE_URL, migrate, migrations } from './index'

const IGNORE = ['**/node_modules/**', '**/dist/**', '**/.output/**', '**/.nuxt/**', '**/.data/**', '**/coverage/**']

const main = defineCommand({
  meta: {
    name: 'nuxt-ui-codemod',
    description: 'Migrate an app from Nuxt UI v4 to v5'
  },
  args: {
    paths: {
      type: 'positional',
      description: 'Files or globs to migrate',
      default: '.',
      required: false
    },
    dry: {
      type: 'boolean',
      description: 'Print what would change without writing files'
    },
    section: {
      type: 'string',
      description: `Only run these sections of the migration guide, comma separated: ${migrations.map(migration => migration.section).join(', ')}`
    },
    prefix: {
      type: 'string',
      description: 'The component prefix set in the module options',
      default: 'U'
    }
  },
  async run({ args }) {
    const cwd = process.cwd()
    const patterns = [args.paths, ...args._.slice(1)].map(path => /[*{}]/.test(path) || /\.\w+$/.test(path) ? path : `${path.replace(/\/$/, '')}/**/*.{vue,js,ts,mjs,mts,cjs,cts,css,scss}`)
    const files = await glob(patterns, { cwd, ignore: IGNORE, absolute: true })
    const sections = args.section?.split(',').map(section => section.trim()).filter(Boolean)

    const unknown = sections?.filter(section => !migrations.some(migration => migration.section === section))
    if (unknown?.length) {
      consola.error(`Unknown section: ${unknown.join(', ')}`)
      process.exit(1)
    }

    let changed = 0
    let reported = 0
    for (const file of files) {
      const code = await readFile(file, 'utf8')
      const result = migrate(code, file, { prefix: args.prefix, sections })
      const name = relative(cwd, resolve(file))

      if (result.code !== code) {
        changed++
        consola.success(`${name} ${result.changes.map(([section, count]) => `(${section}: ${count})`).join(' ')}`)
        if (!args.dry) {
          await writeFile(file, result.code)
        }
      }

      for (const report of result.reports) {
        reported++
        consola.warn(`${name}:${report.lineStart}:${report.columnStart} ${report.message}\n${report.snippet}\n${GUIDE_URL}#${report.pluginName}\n`)
      }
    }

    consola.info(`${files.length} files scanned, ${changed} ${args.dry ? 'would change' : 'changed'}, ${reported} to check by hand.`)
  }
})

runMain(main)
