import { findManualMigrations, transform } from 'vue-metamorph'
import type { ManualMigrationReport } from 'vue-metamorph'
import type { Migration, MigrationOptions } from './types'
import startEndSides from './transforms/start-end-sides'

export type { Migration, MigrationOptions }

/** In the order of "Changes from v4" in the migration guide. */
export const migrations: Migration[] = [
  startEndSides
]

export const GUIDE_URL = 'https://ui.nuxt.com/docs/getting-started/migration'

export interface MigrateResult {
  code: string
  /** Changes applied, by section. */
  changes: [section: string, count: number][]
  /** What's left to migrate by hand, by section. */
  reports: ManualMigrationReport[]
}

/**
 * Migrates one file: applies the codemods, then reports what's left on the result.
 * Pass `sections` to only run these sections of the guide, by heading anchor.
 */
export function migrate(code: string, filename: string, options: Partial<MigrationOptions> & { sections?: string[] } = {}): MigrateResult {
  const selected = options.sections?.length
    ? migrations.filter(migration => options.sections!.includes(migration.section))
    : migrations
  const opts = { prefix: options.prefix ?? 'U' }

  const codemods = selected.flatMap(migration => migration.codemod ? [migration.codemod] : [])
  const result = codemods.length ? transform(code, filename, codemods, opts) : { code, stats: [] }

  // vue-metamorph reprints every script it parses: keep a file as it is when nothing changed
  const changes = result.stats.filter(([, count]) => count > 0)
  const output = changes.length ? result.code : code

  // On the output, so a report only lists what the codemod left
  const manual = selected.flatMap(migration => migration.manual ? [migration.manual] : [])
  const reports = manual.length ? findManualMigrations(output, filename, manual, opts) : []

  return { code: output, changes, reports }
}
