import type { Context, Report } from './ast'
import { createContext, reportIn } from './ast'
import type { Carry } from './config'
import type { Placed } from './carry'
import { place } from './carry'
import { carryKey, finishObjects, moduleOptions, propertyNode } from './config'
import optionalPeerDependencies from './migrations/optional-peer-dependencies'
import themeShape from './migrations/theme-shape'
import variantsEngine from './migrations/variants-engine'
import mergeClassesUtility from './migrations/mergeclasses-utility'
import themeContext from './migrations/theme-context'
import rootSlot from './migrations/root-slot'
import dataSlotAttributes from './migrations/data-slot-attributes'
import childSizes from './migrations/child-sizes'
import trackThickness from './migrations/track-thickness'
import fields from './migrations/fields'
import fixedProp from './migrations/fixed-prop'
import filterProp from './migrations/filter-prop'
import rotatingChevrons from './migrations/rotating-chevrons'
import tanstackTableV9 from './migrations/tanstack-table-v9'
import drawerBuiltOnRekaUi from './migrations/drawer-built-on-reka-ui'
import carouselBuiltOnRekaUi from './migrations/carousel-built-on-reka-ui'
import useScrollShadowComposable from './migrations/usescrollshadow-composable'
import proseAttributes from './migrations/prose-attributes'
import accentColor from './migrations/accent-color'
import motionVDependency from './migrations/motion-v-dependency'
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
  /** Moves object properties: runs after the others, on their output, so what it moves is migrated. */
  moves?: boolean
}

/** In the order of "Changes from v4" in the migration guide. */
export const migrations: Migration[] = [
  optionalPeerDependencies,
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
  accentColor,
  semanticTokens,
  headingFont,
  containerWidth,
  themeShape,
  variantsEngine,
  mergeClassesUtility,
  themeContext,
  rootSlot,
  dataSlotAttributes,
  childSizes,
  trackThickness,
  fields,
  fixedProp,
  filterProp,
  rotatingChevrons,
  motionVDependency,
  tanstackTableV9,
  startAndEndSides,
  drawerBuiltOnRekaUi,
  carouselBuiltOnRekaUi,
  useScrollShadowComposable,
  proseAttributes
]

export const GUIDE_URL = 'https://ui.nuxt.com/docs/getting-started/migration'

export interface MigrateOptions {
  /** The component prefix set in the module options. */
  prefix?: string
  /** Only run these sections of the guide, by heading anchor. */
  sections?: string[]
  /** Carried settings to leave in place, set by `migrateFiles`. */
  stay?: Map<string, string>
  /** A file of the app declares `--font-display`, set by `migrateFiles`. */
  fontDisplay?: boolean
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
  const selected = migrations.filter(migration => !options.sections?.length || options.sections.includes(migration.section))
  const changes = new Map<string, number>()
  const reports: Report[] = []
  const carry: Carry[] = []
  let output = code

  // Migrations that move properties run on the output of the in-place ones, so what they move is migrated
  for (const phase of [selected.filter(migration => !migration.moves), selected.filter(migration => migration.moves)]) {
    if (!phase.length) continue
    const ctx = createContext(output, filename, options.prefix ?? 'U')
    ctx.stay = options.stay
    ctx.fontDisplay = options.fontDisplay
    for (const migration of phase) migration.run(ctx)
    finishObjects(ctx)
    for (const [section, count] of ctx.changes) changes.set(section, (changes.get(section) ?? 0) + count)
    reports.push(...ctx.reports)
    for (const entry of ctx.carry) carry.push({ ...entry, at: reportIn(ctx.code, entry.section, entry.offset, '') })
    if (ctx.s.hasChanged()) output = ctx.s.toString()
  }

  return {
    code: output,
    changes: [...changes],
    reports: reports.sort((a, b) => a.line - b.line || a.column - b.column),
    carry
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
  options = {
    ...options,
    prefix: options.prefix ?? prefixOf(files),
    // Read across the app: a second run must not take the v5 `font-heading` for the v4 one
    fontDisplay: options.fontDisplay ?? files.some(({ code }) => /--font-display\s*:/.test(code))
  }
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

/** The component prefix the module options of the app set, `U` when none does. */
export function prefixOf(files: { filename: string, code: string }[]): string {
  for (const { filename, code } of files) {
    if (!/(?:^|[/\\])(?:nuxt|vite)\.config\.[cm]?[jt]s$/.test(filename) || !code.includes('prefix')) continue
    try {
      for (const { object } of moduleOptions(createContext(code, filename, 'U'))) {
        const prefix = propertyNode(object, 'prefix')?.value
        if (prefix?.type === 'StringLiteral') return prefix.value
      }
    } catch {
      // A config that doesn't parse is reported by its own run
    }
  }
  return 'U'
}
