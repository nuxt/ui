import type { Context, Report } from './ast'
import { createContext } from './ast'
import type { Carry } from './config'
import type { Placed } from './carry'
import { place } from './carry'
import { carryKey, finishObjects } from './config'
import containerWidth from './migrations/container-width'
import eslintOption from './migrations/eslint-option'
import experimentalComponentDetectionOption from './migrations/experimentalcomponentdetection-option'
import headingFont from './migrations/heading-font'
import inertiaOption from './migrations/inertia-option'
import mdcOption from './migrations/mdc-option'
import semanticTokens from './migrations/semantic-tokens'
import startAndEndSides from './migrations/start-and-end-sides'
import stylesheetPaths from './migrations/stylesheet-paths'
import themeColorsOption from './migrations/themecolors-option'
import themeDefaultVariantsOption from './migrations/themedefaultvariants-option'
import themePrefixOption from './migrations/themeprefix-option'
import themeTransitionsOption from './migrations/themetransitions-option'
import themeUnstyledOption from './migrations/themeunstyled-option'
import uiColorsOption from './migrations/uicolors-option'
import vuePluginUiOption from './migrations/vue-plugin-ui-option'

export type { Carry, Report }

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
  stylesheetPaths,
  vuePluginUiOption,
  themeColorsOption,
  uiColorsOption,
  themeTransitionsOption,
  themeDefaultVariantsOption,
  themeUnstyledOption,
  themePrefixOption,
  inertiaOption,
  experimentalComponentDetectionOption,
  mdcOption,
  eslintOption,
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
  /** Carried settings to leave in place, set by `migrateFiles`. */
  stay?: Map<string, string>
}

export interface MigrateResult {
  code: string
  /** Changes applied, by section. */
  changes: [section: string, count: number][]
  /** What's left to migrate by hand. */
  reports: Report[]
  /** Settings that move to another file, which `migrateFiles` writes there. */
  carry: Carry[]
}

/** Migrates one file. Only the ranges a migration changes are rewritten, the rest of the file stays as it is. */
export function migrate(code: string, filename: string, options: MigrateOptions = {}): MigrateResult {
  const ctx = createContext(code, filename, options.prefix ?? 'U')
  ctx.stay = options.stay
  for (const migration of migrations) {
    if (!options.sections?.length || options.sections.includes(migration.section)) {
      migration.run(ctx)
    }
  }
  finishObjects(ctx)
  return {
    code: ctx.s.hasChanged() ? ctx.s.toString() : code,
    changes: [...ctx.changes],
    reports: ctx.reports.sort((a, b) => a.line - b.line || a.column - b.column),
    carry: ctx.carry
  }
}

export interface FileResult extends Omit<MigrateResult, 'carry'> {
  filename: string
  /** Set when the file can't be parsed: it's left as it is. */
  error?: Error
}

/**
 * Migrates the files of an app together, so settings can move between them:
 * `ui.colors` from `app.config.ts` to the stylesheet that imports `@nuxt/ui`,
 * `theme.defaultVariants` from `nuxt.config.ts` to `app.config.ts`.
 */
export function migrateFiles(files: { filename: string, code: string }[], options: MigrateOptions = {}): FileResult[] {
  // What no file takes stays where it was: the run starts over leaving it there
  const stay = new Map<string, Map<string, string>>()
  let placed: Placed[]
  // Each round leaves more settings in place, so it ends
  for (;;) {
    placed = files.map(({ filename, code }) => {
      try {
        return { filename, original: code, ...migrate(code, filename, { ...options, stay: stay.get(filename) }) }
      } catch (error) {
        return { filename, original: code, code, changes: [], reports: [], carry: [], error: error as Error }
      }
    })
    const unplaced = place(placed)
    if (!unplaced.length) break
    for (const { carry, message } of unplaced) {
      if (!stay.has(carry.filename)) stay.set(carry.filename, new Map())
      stay.get(carry.filename)!.set(carryKey(carry), message)
    }
  }
  return placed.map(({ filename, code, changes, reports, error }) => ({
    filename,
    code,
    changes,
    reports: reports.sort((a, b) => a.line - b.line || a.column - b.column),
    ...(error && { error })
  }))
}
