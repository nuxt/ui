import { dirname, join, normalize, relative } from 'pathe'
import type { Context, Node, Report } from './ast'
import { createContext, declares, isObject, opaqueMembers, reportIn } from './ast'
import type { Carry } from './config'
import type { Placed } from './carry'
import { place } from './carry'
import { carryKey, exportedConfig, finishObjects, moduleOptions, opaqueModuleOptions, propertyNode } from './config'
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
import proseCalloutsAndCodeBlocks from './migrations/prose-callouts-and-code-blocks'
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
  proseAttributes,
  proseCalloutsAndCodeBlocks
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
  /** A file of the app declares `--font-heading`, set by `migrateFiles`. */
  fontHeading?: boolean
  /** Files of the app outside the ones to migrate, read by `migrateFiles` for the prefix and the fonts only. */
  context?: { filename: string, code: string }[]
}

export interface MigrateResult {
  code: string
  /** Changes applied, by section. */
  changes: [section: string, count: number][]
  /** Sections whose note applies, though the file changed nothing for them. */
  notes: string[]
  /** What's left to migrate by hand. */
  reports: Report[]
  /** Settings that move to another file, which `migrateFiles` writes there. */
  carry: Carry[]
}

/** Migrates one file. Only the ranges a migration changes are rewritten, the rest of the file stays as it is. */
export function migrate(code: string, filename: string, options: MigrateOptions = {}): MigrateResult {
  const selected = migrations.filter(migration => !options.sections?.length || options.sections.includes(migration.section))
  const changes = new Map<string, number>()
  const notes = new Set<string>()
  const reports: Report[] = []
  const carry: Carry[] = []
  let output = code

  // Migrations that move properties run on the output of the in-place ones, so what they move is migrated
  for (const phase of [selected.filter(migration => !migration.moves), selected.filter(migration => migration.moves)]) {
    if (!phase.length) continue
    const ctx = createContext(output, filename, options.prefix ?? 'U')
    ctx.stay = options.stay
    ctx.fontDisplay = options.fontDisplay
    ctx.fontHeading = options.fontHeading
    for (const migration of phase) migration.run(ctx)
    finishObjects(ctx)
    for (const [section, count] of ctx.changes) changes.set(section, (changes.get(section) ?? 0) + count)
    for (const section of ctx.notes) notes.add(section)
    reports.push(...ctx.reports)
    for (const entry of ctx.carry) carry.push({ ...entry, at: reportIn(ctx.code, entry.section, entry.offset, '') })
    if (ctx.s.hasChanged()) output = ctx.s.toString()
  }

  return {
    code: output,
    changes: [...changes],
    notes: [...notes],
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
  const app = [...files, ...options.context ?? []]
  options = {
    ...options,
    context: undefined,
    prefix: options.prefix ?? resolvedPrefix(app),
    // Read across the app: a second run must not take the v5 `font-heading` for the v4 one
    fontDisplay: options.fontDisplay ?? declaredIn(app, '--font-display'),
    fontHeading: options.fontHeading ?? declaredIn(app, '--font-heading')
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
        return { filename, original: code, code, changes: [], notes: [], reports: [], carry: [], error: error as Error }
      }
    })
    const unplaced = place(placed)
    if (!unplaced.length) break
    for (const { carry, message } of unplaced) {
      if (!stay.has(carry.filename)) stay.set(carry.filename, new Map())
      stay.get(carry.filename)!.set(carryKey(carry), message)
    }
  }
  return placed.map(({ filename, code, changes, notes, reports, error }) => ({
    filename,
    code,
    changes,
    notes,
    reports: reports.sort((a, b) => a.line - b.line || a.column - b.column),
    ...(error && { error })
  }))
}

/** The prefix of the module options, `U` when they set none. One that can't be read stops the run: only `prefix` can give it. */
function resolvedPrefix(files: { filename: string, code: string }[]): string {
  const prefix = prefixOf(files)
  if (prefix === null) throw new Error('The component `prefix` of the module options can\'t be read: pass it with `--prefix`')
  return prefix ?? 'U'
}

/** A stylesheet of the app declares this custom property. */
function declaredIn(files: { filename: string, code: string }[], property: string): boolean {
  return files.some(({ filename, code }) => {
    if (!code.includes(property)) return false
    try {
      return declares(createContext(code, filename, 'U'), property)
    } catch {
      return false
    }
  })
}

/**
 * The component prefix the module options of the app set: `undefined` when none does,
 * `null` when one does with a value that isn't a string literal, which only `--prefix` can give.
 * The app's root configs win, then the Nuxt layers they register: `extends` with a local path and `layers/*`.
 * Configs that disagree, or a local layer whose config isn't among the files, also give `null`.
 */
export function prefixOf(files: { filename: string, code: string }[]): string | null | undefined {
  const configs = files.filter(({ filename }) => CONFIG.test(filename)).map(file => ({ ...file, filename: normalize(file.filename) }))
  if (!configs.length) return undefined
  // The app's own config is the one nearest the root: `examples/demo/nuxt.config.ts` or a test's `vite.config.ts` is another app
  const top = Math.min(...configs.map(({ filename }) => filename.split('/').length))
  const root = configs.filter(({ filename }) => filename.split('/').length === top)
  const own = agreed(root.map(prefixIn))
  if (own !== undefined) return own
  const dirs = new Set<string>()
  for (const { filename, code } of root) {
    if (!/nuxt\.config\.[cm]?[jt]s$/.test(filename)) continue
    const dir = dirname(filename)
    for (const config of configs) {
      if (/^layers\/[^/]+\/nuxt\.config\.[cm]?[jt]s$/.test(relative(dir, config.filename))) dirs.add(dirname(config.filename))
    }
    try {
      for (const path of localExtends(createContext(code, filename, 'U'))) dirs.add(join(dir, path))
    } catch {
      // Already read by `prefixIn`: it can't be parsed
    }
  }
  const layers = [...dirs].map(dir => configs.find(({ filename }) => dirname(filename) === dir && /nuxt\.config\.[cm]?[jt]s$/.test(filename)))
  // A layer outside the files may set it
  if (layers.some(layer => !layer)) return null
  return agreed(layers.map(layer => prefixIn(layer!)))
}

const CONFIG = /(?:^|[/\\])(?:nuxt|vite)\.config\.[cm]?[jt]s$/

/** One prefix for all: `null` when one can't be read or two differ. */
function agreed(prefixes: (string | null | undefined)[]): string | null | undefined {
  if (prefixes.includes(null)) return null
  const set = new Set(prefixes.filter(prefix => prefix !== undefined))
  return set.size > 1 ? null : set.values().next().value
}

/** The prefix one config sets. */
function prefixIn({ filename, code }: { filename: string, code: string }): string | null | undefined {
  try {
    const ctx = createContext(code, filename, 'U')
    // Inline options of `modules: [['@nuxt/ui', { ... }]]` win over the `ui` key
    const inline = inlineOptions(ctx)
    // Options held in a variable (`ui: shared`, `['@nuxt/ui', options]`) can set it too
    if (inline.some(options => !isObject(options)) || opaqueModuleOptions(ctx)) return null
    const objects = [...inline, ...moduleOptions(ctx).map(({ object }) => object)]
    for (const object of objects) {
      const property = propertyNode(object, 'prefix')
      // A spread or a computed key can set it from elsewhere
      if (!property?.value && opaqueMembers(object).length) return null
      if (!property?.value) continue
      // A spread after the key can set another one
      const later = object.properties.slice(object.properties.indexOf(property) + 1)
      if (later.some((member: Node) => member.type === 'SpreadElement')) return null
      return property.value.type === 'StringLiteral' ? property.value.value : null
    }
  } catch {
    // A config that doesn't parse may set it: the run stops until `--prefix`
    return null
  }
  return undefined
}

/** The local paths in the `extends` of `nuxt.config`, `'./base'` or `['./base', { ... }]`: packages and remote sources set their own. */
function localExtends(ctx: Context): string[] {
  const config = exportedConfig(ctx, 'defineNuxtConfig')
  const value = config && propertyNode(config, 'extends')?.value
  const entries = value?.type === 'ArrayExpression' ? value.elements : [value]
  return entries.map((entry: Node | null) => entry?.type === 'ArrayExpression' ? entry.elements[0] : entry)
    .filter((entry: Node | null) => entry?.type === 'StringLiteral' && /^\.\.?(?:\/|$)/.test(entry.value))
    .map((entry: Node) => entry.value.replace(/\/+$/, ''))
}

/** The options of `['@nuxt/ui', { ... }]` in the `modules` of `nuxt.config`, object literals or not. */
function inlineOptions(ctx: Context): Node[] {
  const config = exportedConfig(ctx, 'defineNuxtConfig')
  const modules = config && propertyNode(config, 'modules')?.value
  if (modules?.type !== 'ArrayExpression') return []
  return modules.elements.filter((element: Node | null) => element?.type === 'ArrayExpression'
    && element.elements[0]?.type === 'StringLiteral' && element.elements[0].value === '@nuxt/ui'
    && element.elements[1]).map((element: Node) => element.elements[1])
}
