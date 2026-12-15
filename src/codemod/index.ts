import type { Context, Report } from './ast'
import { createContext } from './ast'
import containerWidth from './migrations/container-width'
import headingFont from './migrations/heading-font'
import semanticTokens from './migrations/semantic-tokens'
import startAndEndSides from './migrations/start-and-end-sides'

export type { Report }

/**
 * One section under "Changes from v4" in the migration guide.
 *
 * The guide is the source of truth: a migration rewrites what the section's
 * `diff` shows, and reports what the section says a find and replace can't apply.
 */
export interface Migration {
  /** The heading anchor in `docs/content/docs/1.getting-started/3.migration.md`, such as `start-and-end-sides`. */
  section: string
  /** Edits the file, reports the rest. */
  run: (ctx: Context) => void
  /** Printed once at the end when the migration changed something, for what no file can show. */
  note?: string
}

/** In the order of "Changes from v4" in the migration guide. */
export const migrations: Migration[] = [
  semanticTokens,
  headingFont,
  containerWidth,
  startAndEndSides
]

export const GUIDE_URL = 'https://ui.nuxt.com/docs/getting-started/migration'

export interface MigrateOptions {
  /** The component prefix set in the module options. */
  prefix?: string
  /** Only run these sections of the guide, by heading anchor. */
  sections?: string[]
}

export interface MigrateResult {
  code: string
  /** Changes applied, by section. */
  changes: [section: string, count: number][]
  /** What's left to migrate by hand. */
  reports: Report[]
}

/** Migrates one file. Only the ranges a migration changes are rewritten, the rest of the file stays as it is. */
export function migrate(code: string, filename: string, options: MigrateOptions = {}): MigrateResult {
  const ctx = createContext(code, filename, options.prefix ?? 'U')
  for (const migration of migrations) {
    if (!options.sections?.length || options.sections.includes(migration.section)) {
      migration.run(ctx)
    }
  }
  return {
    code: ctx.s.hasChanged() ? ctx.s.toString() : code,
    changes: [...ctx.changes],
    reports: ctx.reports.sort((a, b) => a.line - b.line || a.column - b.column)
  }
}
