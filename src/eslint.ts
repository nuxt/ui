import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'pathe'
import type { Linter } from 'eslint'
import betterTailwindcss from 'eslint-plugin-better-tailwindcss'
import { getDefaultSelectors } from 'eslint-plugin-better-tailwindcss/defaults'
import type { NuxtUIESLintOptions } from './utils/eslint'

export type { NuxtUIESLintOptions }

const DEFAULT_COLORS: Record<string, string> = {
  primary: 'sky',
  secondary: 'violet',
  success: 'emerald',
  info: 'blue',
  warning: 'amber',
  error: 'red',
  neutral: 'gray'
}

// Tailwind's palettes, except `neutral`: Nuxt UI's alias takes over `--color-neutral-*`
const GRAYS = ['slate', 'gray', 'zinc', 'stone', 'taupe', 'mauve', 'mist', 'olive']
const HUES = ['red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose']

const COLOR_UTILITY = '(?:bg|text|border(?:-[xytrblse]|-bs|-be)?|ring(?:-offset)?|outline|divide|fill|stroke|from|via|to|shadow|inset-shadow|inset-ring|decoration|accent|caret|placeholder)'
// These numeric utilities can overlap custom palette names and set non-color properties.
const NON_COLOR_NUMERIC_CLASS = '(?:bg-(?:linear|conic)|outline-offset|ring-offset|border-(?:[xytrblse]|bs|be|spacing(?:-[xy])?)|divide-[xy])-\\d{2,3}(?:/\\S+)?!?$'
// A class with its variants, `md:hover:bg-red-500/50`
const CLASS = (utility: string, color: string, start = '^') => `${start}(?:\\S*:)?!?-?(${utility})-(${color})(?:-\\d{2,3})?(?:\\/\\S+)?!?$`

type Shades = Record<number, string | string[]>

// The neutral shade each semantic token resolves to (`runtime/css/base.css`), in light mode and under `dark:`.
// A shade between two tokens suggests both, a shade no token is close to falls back to the full list.
const TEXT_SHADES: Record<'light' | 'dark', Shades> = {
  light: { 50: 'contrast', 100: 'contrast', 300: 'faint', 400: 'faint', 500: 'muted', 600: ['muted', 'default'], 700: 'default', 800: ['default', 'strong'], 900: 'strong', 950: 'strong' },
  dark: { 50: 'strong', 100: 'strong', 200: 'default', 300: ['default', 'muted'], 400: 'muted', 500: 'faint', 600: 'faint', 700: 'faint', 900: 'contrast', 950: 'contrast' }
}
const BG_SHADES: Record<'light' | 'dark', Shades> = {
  light: { 50: ['tint', 'soft'], 100: 'soft', 200: 'strong', 300: 'strong' },
  dark: { 600: 'strong', 700: 'strong', 800: 'soft', 900: 'default', 950: 'default' }
}
const BORDER_SHADES: Record<'light' | 'dark', Shades> = {
  light: { 50: 'default', 100: 'default', 200: 'default', 300: 'strong', 400: 'strong' },
  dark: { 600: 'strong', 700: 'strong', 800: 'default', 900: 'default', 950: 'default' }
}
const SHADE_TOKENS: [string, Record<'light' | 'dark', Shades>][] = [
  ['text', TEXT_SHADES],
  ['bg', BG_SHADES],
  ['border(?:-[xytrblse]|-bs|-be)?', BORDER_SHADES],
  ['divide', BORDER_SHADES],
  ['ring(?:-offset)?', BORDER_SHADES]
]

const GRAY_TOKENS: Record<string, string> = {
  text: '`text-default`, `text-muted`, `text-faint`, `text-strong` or `text-contrast`',
  bg: '`bg-default`, `bg-soft`, `bg-strong` or `bg-tint`',
  border: '`border-default` or `border-strong`',
  divide: '`divide-default` or `divide-strong`',
  ring: '`ring-default` or `ring-strong`'
}

const COMMENT = /\/\*[\s\S]*?\*\//g
// A relative `@import`, or a `@nuxt/ui/colors` block, in the order they're written. Not
// `@import url(...)`, which Tailwind CSS leaves as it is
const STATEMENT = /@import\s+["'](\.{1,2}\/[^"']+)["']|@plugin\s+["']@nuxt\/ui\/colors["']\s*\{([^}]*)\}/g
const OPTION = /([\w-]+)\s*:\s*([^;]+)/g
const SHADE = /^(?:\d+|black|white)$/

// The shades an alias uses in light then dark mode, `runtime/css/base.css`
type ModeShades = [light: string, dark: string]
const defaultShades = (alias: string): ModeShades => alias === 'neutral' ? ['900', '50'] : ['500', '400']

/**
 * The palette each alias points at, from `@plugin "@nuxt/ui/colors" { primary: indigo; }`, and the
 * shades it sets, the colors it adds included, in the entry and the stylesheets it imports with a relative path.
 */
function readColors(path: string, colors: Record<string, string> = { ...DEFAULT_COLORS }, shades: Record<string, ModeShades> = {}, importing = new Set<string>()): { colors: Record<string, string>, shades: Record<string, ModeShades> } {
  // Only a stylesheet that imports itself is skipped: Tailwind CSS inlines one
  // imported twice twice, so its last import decides
  if (importing.has(path)) {
    return { colors, shades }
  }
  let css: string
  try {
    css = readFileSync(path, 'utf8').replace(COMMENT, '')
  } catch {
    return { colors, shades }
  }
  importing.add(path)
  // Tailwind CSS inlines each import where it's written, so the last block to set an alias wins
  for (const [, specifier, block] of css.matchAll(STATEMENT)) {
    if (specifier) {
      readColors(resolve(dirname(path), specifier), colors, shades, importing)
      continue
    }
    const options = [...block!.matchAll(OPTION)]
    // A theme's block sets the colors of a part of the page, the lint follows the page's
    if (options.some(([, alias]) => alias === 'name')) {
      continue
    }
    for (const [, alias, value] of options) {
      // The palette is the first word, like the plugin reads it: shades alone keep the alias's palette
      const words = value!.replace(/["']/g, '').trim().split(/\s+/)
      if (words[0] && !SHADE.test(words[0])) {
        colors[alias!] = words.shift()!
      }
      if (words.length === 2) {
        shades[alias!] = words as ModeShades
      } else if (!(alias! in DEFAULT_COLORS)) {
        // An added color without shades takes the defaults again, a built-in one keeps what it had
        shades[alias!] = defaultShades(alias!)
      }
    }
  }
  importing.delete(path)
  return { colors, shades }
}

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Skips the numeric utilities a custom palette name can overlap, `outline-offset-50` for an `offset` palette
const SKIP_NON_COLOR = `^(?!(?:\\S*:)?!?-?${NON_COLOR_NUMERIC_CLASS})`

function paletteRestrictions(colors: Record<string, string>, shades: Record<string, ModeShades> = {}) {
  // `neutral` can point at a custom palette, its classes map to the semantic tokens like Tailwind's grays
  const neutral = colors.neutral && ![...GRAYS, ...HUES].includes(colors.neutral) && !Object.hasOwn(colors, colors.neutral) ? colors.neutral : undefined
  // The first alias wins when two point at the same palette, `primary` before the others
  const aliasOf = new Map<string, string>()
  const palettes = new Set(HUES)
  for (const [alias, palette] of Object.entries(colors)) {
    if (!aliasOf.has(palette)) {
      aliasOf.set(palette, alias)
    }
    // A palette of the app's own, `primary: brand`, not a gray nor another alias
    if (palette && palette !== neutral && !GRAYS.includes(palette) && !Object.hasOwn(colors, palette)) {
      palettes.add(palette)
    }
  }
  const restrict: { pattern: string, message: string }[] = []

  // Like the other custom palettes, it needs a shade and skips the numeric utilities its name can overlap
  const grays = [...GRAYS, ...neutral ? [`${escapeRegExp(neutral)}(?=-\\d{2,3})`] : []].join('|')
  const start = neutral ? SKIP_NON_COLOR : '^'
  // The token keeps the class's other variants and modifiers, `md:hover:text-gray-500/50` is `md:hover:text-muted/50`
  for (const [utility, modes] of SHADE_TOKENS) {
    for (const [shade, tokens] of Object.entries(modes.dark)) {
      restrict.push({
        pattern: `${start}((?:\\S*:)?)dark:((?:\\S*:)?)(!?)(${utility})-(?:${grays})-${shade}((?:\\/\\S+)?!?)$`,
        message: `"$0" uses a raw palette color. In dark mode it's ${[tokens].flat().map(token => `\`$1$2$3$4-${token}$5\``).join(' or ')}. When its light mode class maps to the same token, use the token for both, it follows the color mode.`
      })
    }
    for (const [shade, tokens] of Object.entries(modes.light)) {
      restrict.push({
        pattern: `${start}(?!(?:\\S*:)?dark:)((?:\\S*:)?)(!?)(${utility})-(?:${grays})-${shade}((?:\\/\\S+)?!?)$`,
        message: `"$0" uses a raw palette color. Use ${[tokens].flat().map(token => `\`$1$2$3-${token}$4\``).join(' or ')} instead.`
      })
    }
  }
  for (const [utility, tokens] of Object.entries(GRAY_TOKENS)) {
    restrict.push({
      pattern: CLASS(utility === 'border' ? 'border(?:-[xytrblse]|-bs|-be)?' : utility, grays, start),
      message: `"$0" uses a raw palette color. Use a semantic token instead: ${tokens}.`
    })
  }
  restrict.push({
    pattern: CLASS(COLOR_UTILITY, grays, start),
    message: '"$0" uses a raw palette color. Use a semantic token or the `neutral` color instead.'
  })

  for (const palette of palettes) {
    const alias = aliasOf.get(palette)
    const hue = escapeRegExp(palette)
    // A custom palette name can also name a utility, `bg-cover`, so only its classes with a shade are flagged
    const custom = !HUES.includes(palette)
    const begin = custom ? SKIP_NON_COLOR : '^'
    // The alias's own shade is the alias itself, `bg-indigo-500` is `bg-tertiary`, which follows the color mode
    if (alias) {
      const [light, dark] = shades[alias] ?? defaultShades(alias)
      // `black` and `white` aren't shades of the palette
      if (/^\d+$/.test(light) && /^\d+$/.test(dark)) {
        restrict.push({
          pattern: `${begin}((?:\\S*:)?)dark:((?:\\S*:)?)(!?-?)(${COLOR_UTILITY})-${hue}-${dark}((?:\\/\\S+)?!?)$`,
          message: `"$0" uses a raw palette color. In dark mode it's \`$1dark:$2$3$4-${alias}$5\`. When its light mode class is \`$4-${palette}-${light}\`, use \`$1$2$3$4-${alias}$5\` for both, it follows the color mode.`
        }, {
          pattern: `${begin}(?!(?:\\S*:)?dark:)((?:\\S*:)?!?-?)(${COLOR_UTILITY})-${hue}-${light}((?:\\/\\S+)?!?)$`,
          message: `"$0" uses a raw palette color. \`${alias}\` points at \`${palette}\`, use \`$1$2-${alias}$3\` instead, it's \`${palette}-${light}\` in light mode and \`${palette}-${dark}\` in dark mode.`
        })
      }
    }
    restrict.push({
      pattern: `${begin}((?:\\S*:)?!?-?)(${COLOR_UTILITY})-${hue}((?:-\\d{2,3})${custom ? '' : '?'}(?:\\/\\S+)?!?)$`,
      message: alias
        ? `"$0" uses a raw palette color. \`${alias}\` points at \`${palette}\`, use \`$1$2-${alias}$3\` instead.`
        : `"$0" uses a raw palette color. Point a color alias at \`${palette}\` in \`@nuxt/ui/colors\`, or add one like \`tertiary: ${palette}\`, and use it instead.`
    })
  }

  restrict.push({
    pattern: `^(?:\\S*:)?!?-?(${COLOR_UTILITY})-\\[(?:color:)?(?:#|rgba?\\(|hsla?\\(|oklch\\(|oklab\\().*$`,
    message: '"$0" hardcodes a color. Use a semantic token or a color alias instead.'
  })
  return restrict
}

// Only the inline axis: Tailwind's rule also maps `mt-*`, `top-*`, `w-*` and `size-*` to their block and inline names
const BLOCK_AXIS = [
  '(?:^|:)!?-?(?:min-|max-)?[wh]-',
  '(?:^|:)!?-?size-',
  '(?:^|:)!?-?(?:scroll-)?[mp][tb]-',
  '(?:^|:)!?-?(?:top|bottom)-',
  '(?:^|:)!?(?:border|rounded)-[tb](?:-|!?$)',
  // `left-1/2 -translate-x-1/2` centers: as `inset-s-1/2` it drifts off center in RTL
  '(?:^|:)!?-?(?:left|right)-1/2!?$'
]

// The `ui` of `app.config.ts`, of `app.use(ui, { ui })` and of the Vite plugin. Only the paths that hold classes,
// minus the `*Size` slots which hold a size prop for a nested component.
const APP_CONFIG_MATCHERS = [
  { type: 'objectValues', path: '^ui\\.(?:prose\\.)?[\\w-]+\\.slots(?!.*Size$).*$' },
  { type: 'objectValues', path: '^ui\\.(?:prose\\.)?[\\w-]+\\.variants(?!.*Size$).*$' },
  { type: 'objectValues', path: '^ui\\.(?:prose\\.)?[\\w-]+\\.compoundVariants\\[\\d+\\]\\.class.*$' }
]

// The `class` and `ui` keys every component and item takes, outside the templates: `items` with `{ class }`,
// `h(UButton, { ui: { base } })`, the table `meta` with `{ class: { tr } }` and its columns with `meta.class.th`.
// Only one level under each, so the app config, which nests its own `ui`, stays out. The module options
// that hold a string are left out too, for a Nuxt config built in a variable. The keys of a conditional
// `class: { 'text-muted': active }` are classes as well, minus the table's `th`, `td` and `tr`.
const CLASS_MATCHERS = [
  { type: 'objectValues', path: '^(?:.*[.\\]])?(?:class|class\\.[\\w-]+|ui\\.(?!(?:prefix|tailwindPrefix|componentDetection|scanPackages)(?:\\[|$))[\\w-]+)(?:\\[\\d+\\])*$' },
  { type: 'objectKeys', path: '^(?:.*[.\\]])?class(?:\\[\\d+\\])*(?:\\.(?!(?:th|td|tr)$)\\w+|\\["[^"]+"\\])$' }
]

const SELECTORS = [
  ...getDefaultSelectors(),
  { kind: 'variable', name: '^.*$', match: CLASS_MATCHERS },
  // `ref([...])`, `computed(() => [...])`, `h()`, minus the callees of the app config and the module options
  { kind: 'callee', name: '^(?!(?:defineAppConfig|defineNuxtConfig|use|ui)$).*$', match: [...CLASS_MATCHERS, { type: 'anonymousFunctionReturn', match: CLASS_MATCHERS }] },
  // `:items`, `:columns`, `:meta` and any other bound prop
  { kind: 'attribute', name: '^v-bind:(?!class$|ui$).*$', match: CLASS_MATCHERS },
  // `:ui` on any component, `:ui` on `<UTheme>`
  { kind: 'attribute', name: '^v-bind:ui$', match: [{ type: 'objectValues' }] },
  // `:variants` on `<UTheme>`, `{ button: { variant: { soft: { base } } } }`. The depth keeps
  // other `:variants` out, like motion's.
  { kind: 'attribute', name: '^v-bind:variants$', match: [{ type: 'objectValues', path: '^[\\w-]+\\.[\\w-]+\\.[\\w-]+\\.[\\w-]+$' }] },
  // `:props` on `<UTheme>`, `{ button: { ui: { base } } }`
  { kind: 'attribute', name: '^v-bind:props$', match: [{ type: 'objectValues', path: '^[\\w-]+\\.ui\\..*$' }] },
  { kind: 'callee', name: '^(?:defineAppConfig|use|ui)$', match: APP_CONFIG_MATCHERS }
]

/**
 * Lints the Tailwind CSS classes of an app that uses Nuxt UI, in templates,
 * `:ui` objects, `<UTheme>`, the `class` and `ui` of items and table columns and the `ui` of `app.config.ts`.
 *
 * ```ts
 * // eslint.config.mjs
 * import nuxtUI from '@nuxt/ui/eslint'
 *
 * export default [
 *   ...nuxtUI({ entryPoint: 'app/assets/css/main.css' })
 * ]
 * ```
 */
export default function nuxtUI(options: NuxtUIESLintOptions): Linter.Config[] {
  const entryPoint = resolve(options.entryPoint)
  // `colors` sets the palettes, the shades are still read from the stylesheet
  const read = readColors(entryPoint)
  const colors = options.colors ?? read.colors
  const rules = {
    'no-unknown-classes': 'off',
    'no-palette-colors': 'warn',
    'no-conflicting-classes': 'warn',
    'enforce-logical-properties': 'off',
    ...options.rules
  } satisfies NuxtUIESLintOptions['rules']

  return [{
    name: 'nuxt-ui/tailwindcss',
    files: options.files ?? ['**/*.vue', '**/*.{js,mjs,ts,mts,jsx,tsx}'],
    plugins: {
      'better-tailwindcss': betterTailwindcss as any
    },
    settings: {
      'better-tailwindcss': {
        entryPoint,
        selectors: SELECTORS
      }
    },
    rules: {
      'better-tailwindcss/no-unknown-classes': [rules['no-unknown-classes'], { ignore: options.ignore ?? [] }],
      'better-tailwindcss/no-restricted-classes': [rules['no-palette-colors'], { restrict: paletteRestrictions(colors, read.shades) }],
      'better-tailwindcss/no-conflicting-classes': rules['no-conflicting-classes'],
      'better-tailwindcss/enforce-logical-properties': [rules['enforce-logical-properties'], { ignore: BLOCK_AXIS }]
    }
  }]
}
