import { dirname, join, normalize, relative } from 'pathe'
import type { Context, Node, Report } from './ast'
import { createContext, declares, followEdits, isObject, opaqueMembers, reportIn } from './ast'
import type { Carry } from './config'
import type { Placed } from './carry'
import { place } from './carry'
import { carryKey, exportedConfig, finishObjects, moduleOptions, opaqueModuleOptions, propertyNode, registersModule } from './config'
import optionalPeerDependencies from './migrations/optional-peer-dependencies'
import stylesheetPaths from './migrations/stylesheet-paths'
import vuePluginUiOption from './migrations/vue-plugin-ui-option'
import themeColorsOption from './migrations/themecolors-option'
import uiColorsOption from './migrations/uicolors-option'
import themeTransitionsOption from './migrations/themetransitions-option'
import themeDefaultVariantsOption from './migrations/themedefaultvariants-option'
import themeUnstyledOption from './migrations/themeunstyled-option'
import themePrefixOption from './migrations/themeprefix-option'
import inertiaOption from './migrations/inertia-option'
import experimentalComponentDetectionOption from './migrations/experimentalcomponentdetection-option'
import mdcAndProseOptions from './migrations/mdc-and-prose-options'
import eslintOption from './migrations/eslint-option'
import appComponent from './migrations/app-component'
import renamedComponents from './migrations/renamed-components'
import mergedAndRemovedComponents from './migrations/merged-and-removed-components'
import accentColor from './migrations/accent-color'
import semanticTokens from './migrations/semantic-tokens'
import headingFont from './migrations/heading-font'
import containerWidth from './migrations/container-width'
import themeShape from './migrations/theme-shape'
import variantsEngine from './migrations/variants-engine'
import mergeClassesUtility from './migrations/mergeclasses-utility'
import themeContext from './migrations/theme-context'
import rootSlot from './migrations/root-slot'
import dataSlotAttributes from './migrations/data-slot-attributes'
import stateAttributes from './migrations/state-attributes'
import childSizes from './migrations/child-sizes'
import trackThickness from './migrations/track-thickness'
import fields from './migrations/fields'
import fixedProp from './migrations/fixed-prop'
import searchField from './migrations/search-field'
import filterProp from './migrations/filter-prop'
import rotatingChevrons from './migrations/rotating-chevrons'
import motionVDependency from './migrations/motion-v-dependency'
import tanstackTableV9 from './migrations/tanstack-table-v9'
import startAndEndSides from './migrations/start-and-end-sides'
import popups from './migrations/popups'
import items from './migrations/items'
import accordion from './migrations/accordion'
import autocomplete from './migrations/autocomplete'
import calendarDateInputAndTimeInput from './migrations/calendar-dateinput-and-timeinput'
import carousel from './migrations/carousel'
import chatComponents from './migrations/chat-components'
import checkboxCheckboxGroupRadioGroupAndSwitch from './migrations/checkbox-checkboxgroup-radiogroup-and-switch'
import collapsible from './migrations/collapsible'
import colorpicker from './migrations/colorpicker'
import combobox from './migrations/combobox'
import command from './migrations/command'
import dialog from './migrations/dialog'
import drawer from './migrations/drawer'
import editorMenus from './migrations/editor-menus'
import error from './migrations/error'
import field from './migrations/field'
import fileinput from './migrations/fileinput'
import inputAndTextarea from './migrations/input-and-textarea'
import listbox from './migrations/listbox'
import menu from './migrations/menu'
import navigationMenuAndNavigationAccordion from './migrations/navigationmenu-and-navigationaccordion'
import numberinput from './migrations/numberinput'
import otpInputAndPasswordInput from './migrations/otpinput-and-passwordinput'
import pagetoc from './migrations/pagetoc'
import pagination from './migrations/pagination'
import popover from './migrations/popover'
import buttongroup from './migrations/buttongroup'
import progressAndMeterGroup from './migrations/progress-and-metergroup'
import rating from './migrations/rating'
import resizable from './migrations/resizable'
import select from './migrations/select'
import slider from './migrations/slider'
import table from './migrations/table'
import stepper from './migrations/stepper'
import tabs from './migrations/tabs'
import timeline from './migrations/timeline'
import toggleAndToggleGroup from './migrations/toggle-and-togglegroup'
import proseComponents from './migrations/prose-components'
import removedDependencies from './migrations/removed-dependencies'
import toast from './migrations/toast'
import tooltip from './migrations/tooltip'
import tree from './migrations/tree'
import useScrollShadowComposable from './migrations/usescrollshadow-composable'
import defineShortcutsComposable from './migrations/defineshortcuts-composable'
import kbdKeys from './migrations/kbd-keys'
import extractShortcutsUtility from './migrations/extractshortcuts-utility'
import usePortalComposable from './migrations/useportal-composable'
import useFilterComposable from './migrations/usefilter-composable'
import itemUtilities from './migrations/item-utilities'
import useResizableComposable from './migrations/useresizable-composable'
import dashboardComponents from './migrations/dashboard-components'
import contentSearch from './migrations/content-search'
import chatPalette from './migrations/chat-palette'
import pageGridsAndLists from './migrations/page-grids-and-lists'
import pageLinksAndAnchors from './migrations/page-links-and-anchors'
import pageLogos from './migrations/page-logos'
import proseAttributes from './migrations/prose-attributes'
import proseCalloutsAndCodeBlocks from './migrations/prose-callouts-and-code-blocks'
import proseRegistration from './migrations/prose-registration'
import contentOption from './migrations/content-option'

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
  removedDependencies,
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
  mdcAndProseOptions,
  contentOption,
  eslintOption,
  appComponent,
  renamedComponents,
  mergedAndRemovedComponents,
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
  stateAttributes,
  childSizes,
  trackThickness,
  fields,
  fixedProp,
  searchField,
  filterProp,
  rotatingChevrons,
  motionVDependency,
  tanstackTableV9,
  startAndEndSides,
  popups,
  items,
  accordion,
  autocomplete,
  calendarDateInputAndTimeInput,
  carousel,
  chatComponents,
  checkboxCheckboxGroupRadioGroupAndSwitch,
  collapsible,
  colorpicker,
  combobox,
  command,
  dialog,
  drawer,
  editorMenus,
  error,
  field,
  fileinput,
  inputAndTextarea,
  listbox,
  menu,
  navigationMenuAndNavigationAccordion,
  numberinput,
  otpInputAndPasswordInput,
  pagetoc,
  pagination,
  popover,
  buttongroup,
  progressAndMeterGroup,
  proseComponents,
  rating,
  resizable,
  select,
  slider,
  stepper,
  table,
  tabs,
  timeline,
  toast,
  toggleAndToggleGroup,
  tooltip,
  tree,
  useScrollShadowComposable,
  defineShortcutsComposable,
  kbdKeys,
  extractShortcutsUtility,
  usePortalComposable,
  useFilterComposable,
  itemUtilities,
  useResizableComposable,
  dashboardComponents,
  contentSearch,
  chatPalette,
  pageGridsAndLists,
  pageLinksAndAnchors,
  pageLogos,
  proseAttributes,
  proseCalloutsAndCodeBlocks,
  proseRegistration
]

export const GUIDE_URL = 'https://ui.nuxt.com/docs/getting-started/migration'

export interface MigrateOptions {
  /** The component prefix set in the module options. */
  prefix?: string
  /** Only run these sections of the guide, by heading anchor. */
  sections?: string[]
  /** Nothing gets written: the reports keep the lines of the files as they are. */
  dry?: boolean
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
    if (!options.dry) followEdits([...reports, ...carry.flatMap(entry => entry.at ?? [])], ctx.s)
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
    const unplaced = place(placed, options.dry)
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
 * Each root config gives its own, a Nuxt one falling back on the layers it registers (`extends` with a local path,
 * read through, and `layers/*`), then on `U` when it uses the module. Root configs that disagree, layers that do,
 * or a local layer whose config isn't among the files, also give `null`.
 */
export function prefixOf(files: { filename: string, code: string }[]): string | null | undefined {
  const configs = files.filter(({ filename }) => CONFIG.test(filename)).map(file => ({ ...file, filename: normalize(file.filename) }))
  if (!configs.length) return undefined
  // The app's own config is the one nearest the root: `examples/demo/nuxt.config.ts` or a test's `vite.config.ts` is another app
  const top = Math.min(...configs.map(({ filename }) => filename.split('/').length))
  const root = configs.filter(({ filename }) => filename.split('/').length === top)
  const seen = new Set<string>()
  // A root config on the default `U` disagrees with one that sets another
  const prefix = agreed(root.map(config => NUXT_CONFIG.test(config.filename) ? nuxtPrefix(config, configs, seen, true) : vitePrefix(config)), true)
  return prefix === DEFAULT ? undefined : prefix
}

const CONFIG = /(?:^|[/\\])(?:nuxt|vite)\.config\.[cm]?[jt]s$/
const NUXT_CONFIG = /(?:^|\/)nuxt\.config\.[cm]?[jt]s$/
/** The module's own `U`, set by no config. */
const DEFAULT = Symbol('default')
type Prefix = string | null | undefined | typeof DEFAULT

/**
 * The config registers the module, so it runs on the default when it sets no prefix. A registration
 * held in a variable may be there too: it counts, so a root config that sets another prefix stops the run.
 */
function registers({ filename, code }: { filename: string, code: string }): boolean {
  try {
    return registersModule(createContext(code, filename, 'U')) !== false
  } catch {
    return false
  }
}

/** The prefix a Vite config sets, the default when it uses the plugin without one. */
function vitePrefix(config: { filename: string, code: string }): Prefix {
  const own = prefixIn(config)
  return own === undefined && registers(config) ? DEFAULT : own
}

/** The prefix a Nuxt config ends up with: its own, else the one of the layers it registers. */
function nuxtPrefix(config: { filename: string, code: string }, configs: { filename: string, code: string }[], seen: Set<string>, root: boolean): Prefix {
  seen.add(config.filename)
  const own = prefixIn(config)
  if (own !== undefined) return own
  const dir = dirname(config.filename)
  const dirs = new Set<string>()
  // Nuxt registers the `layers/*` of the app only
  if (root) {
    for (const { filename } of configs) {
      if (/^layers\/[^/]+\/nuxt\.config\.[cm]?[jt]s$/.test(relative(dir, filename))) dirs.add(dirname(filename))
    }
  }
  const paths = localExtends(config)
  // A layer named by a variable may set it
  if (!paths) return null
  for (const path of paths) dirs.add(join(dir, path))
  const prefixes: Prefix[] = []
  for (const layerDir of dirs) {
    const layer = configs.find(({ filename }) => dirname(filename) === layerDir && NUXT_CONFIG.test(filename))
    // A layer outside the files may set it
    if (!layer) return null
    if (!seen.has(layer.filename)) prefixes.push(nuxtPrefix(layer, configs, seen, false))
  }
  const layered = agreed(prefixes, false)
  if (layered !== undefined) return layered
  return registers(config) ? DEFAULT : undefined
}

/**
 * One prefix for all: `null` when one can't be read or two differ. Among layers, one that leaves it to
 * the default doesn't override another's, so `strict` alone counts the default as a value.
 */
function agreed(prefixes: Prefix[], strict: boolean): Prefix {
  if (prefixes.includes(null)) return null
  const set = new Set(prefixes.filter(prefix => typeof prefix === 'string'))
  // The default is `U`: an explicit `U` agrees with it, another prefix doesn't
  if (strict && prefixes.includes(DEFAULT) && [...set].some(prefix => prefix !== 'U')) return null
  if (set.size > 1) return null
  if (set.size) return set.values().next().value
  return prefixes.includes(DEFAULT) ? DEFAULT : undefined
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
      // A spread, a computed key or another `prefix` after it can set another one
      const later = object.properties.slice(object.properties.indexOf(property) + 1)
      if (later.some((member: Node) => member.type === 'SpreadElement' || member.computed || (member.key?.name ?? member.key?.value) === 'prefix')) return null
      return property.value.type === 'StringLiteral' ? property.value.value : null
    }
  } catch {
    // A config that doesn't parse may set it: the run stops until `--prefix`
    return null
  }
  return undefined
}

/**
 * The local paths in the `extends` of `nuxt.config`, `'./base'` or `['./base', { ... }]`: packages and remote sources set their own.
 * `null` when an entry isn't a string literal, so the layer it names can't be read.
 */
function localExtends({ filename, code }: { filename: string, code: string }): string[] | null {
  let config: Node | undefined
  try {
    config = exportedConfig(createContext(code, filename, 'U'), 'defineNuxtConfig')
  } catch {
    // `prefixIn` already gave `null` for it
    return []
  }
  const value = config && propertyNode(config, 'extends')?.value
  if (!value) return []
  const entries = (value.type === 'ArrayExpression' ? value.elements : [value]).map((entry: Node | null) => entry?.type === 'ArrayExpression' ? entry.elements[0] : entry)
  if (entries.some((entry: Node | null) => entry && entry.type !== 'StringLiteral')) return null
  return entries.filter((entry: Node | null) => entry?.type === 'StringLiteral' && /^\.\.?(?:\/|$)/.test(entry.value))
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
