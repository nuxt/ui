import { readFileSync } from 'node:fs'
import { presetWind4 } from 'unocss/preset-wind4'
import type { PresetWind4Options } from 'unocss/preset-wind4'
import { symbols } from 'unocss'
import type { CSSObject, Preset, Rule, Variant } from 'unocss'
import type { ColorsOptions } from './colors'
import colorsPlugin from './colors'
import { colorName, colors as aliases } from '../theme/color'

export interface PresetNuxtUIOptions {
  /**
   * The palettes of the color aliases, the UnoCSS equivalent of
   * `@plugin "@nuxt/ui/colors" { primary: indigo; }`. A list adds named themes.
   * @example { primary: 'indigo', neutral: 'zinc' }
   */
  colors?: ColorsOptions | ColorsOptions[]
  /**
   * Writes the variable of every palette shade, like `--color-sky-500`, not only the ones
   * your code and stylesheets name. The `theme(static)` of Tailwind CSS, for colors picked at runtime.
   * @defaultValue false
   */
  static?: boolean
  /** The options of `presetWind4`, which this preset brings. The utilities of Nuxt UI share its `tw-` variables. */
  wind4?: Omit<PresetWind4Options, 'variablePrefix'>
}

const read = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8')

type Tokens = Record<string, Record<string, string>>

// The namespaces of `tokens.css`, the longest first: `--ring-offset-color-bg` isn't a `ring` one
const NAMESPACES = ['ring-offset-color', 'background-color', 'outline-color', 'divide-color', 'border-color', 'ring-color', 'text-color', 'stroke', 'radius', 'color', 'fill']

/** The tokens behind the semantic utilities, by namespace, from the file Tailwind CSS reads. */
export function parseTokens(css: string): Tokens {
  const tokens: Tokens = {}
  // Without line starts to rely on: the published stylesheets are minified
  for (const [, namespace, name, value] of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(new RegExp(`(?<=[{;\\s])--(${NAMESPACES.join('|')})-([\\w-]+):([^;}]+)`, 'g'))) {
    (tokens[namespace!] ??= {})[name!] = value!.trim()
  }
  return tokens
}

/** Drops the `@layer base { }` wrappers: UnoCSS writes the layer of a preflight itself. */
export function unwrapLayer(css: string): string {
  let result = ''
  let rest = css
  for (let start = rest.search(/@layer base\s*\{/); start !== -1; start = rest.search(/@layer base\s*\{/)) {
    const open = rest.indexOf('{', start)
    let depth = 1
    let end = open + 1
    while (depth && end < rest.length) {
      depth += rest[end] === '{' ? 1 : rest[end] === '}' ? -1 : 0
      end++
    }
    result += rest.slice(0, start) + rest.slice(open + 1, end - 1)
    rest = rest.slice(end)
  }
  return result + rest
}

/** What Tailwind CSS resolves at build time in our stylesheets: imports, functions and the `sm` variant. */
export function resolveFunctions(css: string, sm = '40rem'): string {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/@import[^;]+;/g, '')
    .replace(/@variant sm\b/g, `@media (width >= ${sm})`)
    .replace(/--spacing\(([\d.]+)\)/g, 'calc(var(--spacing) * $1)')
    .replace(/--theme\(--text-(\w+),([^()]+)\)/g, 'var(--text-$1-fontSize,$2)')
    .replace(/--theme\((--[\w-]+),([^()]+)\)/g, 'var($1,$2)')
}

/** The theme color a palette shade reads, from UnoCSS's nested theme. */
function readColor(theme: any, path: string): unknown {
  return path.split('.').reduce((value, key) => value?.[key], { colors: theme.colors } as any)
}

/** Runs the Tailwind CSS plugin, so both engines share its checks and its output. */
function getColorsCSS(blocks: ColorsOptions[], theme: any): string {
  const rules: string[] = []
  const flat = Object.fromEntries(Object.entries(theme.colors).flatMap(([name, shades]) => typeof shades === 'object' ? Object.entries(shades as object).map(([shade, value]) => [`${name}-${shade}`, value]) : [[name, shades]]))
  for (const options of blocks) {
    (colorsPlugin(options) as any).handler({
      addBase: (base: Record<string, Record<string, string>>) => {
        for (const [selector, declarations] of Object.entries(base)) {
          rules.push(`${selector} { ${Object.entries(declarations).map(([name, value]) => `${name}: ${value};`).join(' ')} }`)
        }
      },
      theme: (path: string) => path === 'colors' ? flat : readColor(theme, path)
    })
  }
  return rules.join('\n')
}

// Brackets hold no nested ones past two levels in the themes
const BRACKETS = String.raw`\[((?:[^[\]]|\[[^[\]]*\])+)\]`
const NTH = new RegExp(`^(not-)?(nth(?:-last)?)-${BRACKETS}:`)
const DESCENDANTS = new RegExp(`^\\*\\*:${BRACKETS}:`)
const ATTRIBUTE = /^\[(\[(?:"[^"]*"|[^"[\]])*\])\]:/
// `not-has-disabled`, `not-has-data-[state=checked]`, `not-group-data-disabled`
const NOT_HAS = new RegExp(`^not-has-(?:(disabled|focus-visible|checked)|(aria|data)-(?:${BRACKETS}|([\\w-]+))):`)
const NOT_GROUP_DATA = /^not-group-data-([\w-]+):/

const GROUP = /^(group|peer)-(hover|focus|focus-visible|focus-within|active)(?:\/([\w-]+))?:/
const HOVER = '@media (hover: hover)'
// Nested conditions, the way UnoCSS chains them
const join = (parent: string | undefined, condition: string) => parent ? `${parent} $$ ${condition}` : condition

const spaces = (value: string) => value.replace(/_/g, ' ')

// Tailwind CSS sorts its rules by variant, so `disabled:` wins over `hover:` whatever they set.
// UnoCSS sorts them by utility: a layer per combination of variants gives the same winner.
// In the order of Tailwind CSS, where an arbitrary variant comes last.
const VARIANT_ORDER = ['*', '**', 'not', 'group', 'peer', 'first-letter', 'first-line', 'marker', 'selection', 'file', 'placeholder', 'backdrop', 'details-content', 'before', 'after', 'first', 'last', 'only', 'odd', 'even', 'first-of-type', 'last-of-type', 'only-of-type', 'visited', 'target', 'open', 'default', 'checked', 'indeterminate', 'placeholder-shown', 'autofill', 'optional', 'required', 'valid', 'invalid', 'user-valid', 'user-invalid', 'in-range', 'out-of-range', 'read-only', 'empty', 'focus-within', 'hover', 'focus', 'focus-visible', 'active', 'enabled', 'disabled', 'inert', 'in', 'has', 'aria', 'data', 'nth', 'nth-last', 'nth-of-type', 'nth-last-of-type', 'supports', 'motion-safe', 'motion-reduce', 'contrast-more', 'contrast-less', 'max', 'min', '@max', '@min', 'portrait', 'landscape', 'ltr', 'rtl', 'dark', 'starting', 'print', 'forced-colors', 'inverted-colors', 'pointer-none', 'pointer-coarse', 'pointer-fine', 'any-pointer-none', 'any-pointer-coarse', 'any-pointer-fine', 'noscript', 'light']
const LAYER = 'nuxt-ui-'

/** Splits `hover:[&:focus]:flex` on the colons outside brackets. */
function splitVariants(name: string): string[] {
  const parts = ['']
  let depth = 0
  for (const char of name) {
    depth += '[('.includes(char) ? 1 : '])'.includes(char) ? -1 : 0
    if (char === ':' && !depth) {
      parts.push('')
    } else {
      parts[parts.length - 1] += char
    }
  }
  return parts
}

/** A key that sorts like the variant does in Tailwind CSS: its rank, then its value. */
function getVariantKey(variant: string, theme: any): string {
  const [, at = '', side = 'min', size] = variant.match(/^(@)?(?:(min|max)-)?([^/]+)/) ?? []
  const width = (at ? theme.container : theme.breakpoint)?.[size!] ?? size?.match(/^\[(.+)\]$/)?.[1]
  // Sizes go from the smallest up, and from the largest down for `max-*`
  if (width && (at || side === 'max' || !variant.startsWith('['))) {
    const pixels = Number.parseFloat(width) * (width.endsWith('em') ? 16 : 1)
    return `${VARIANT_ORDER.indexOf(`${at}${side}`) + 100}${String(Math.round(side === 'max' ? 1e5 - pixels : pixels)).padStart(6, '0')}`
  }

  let name = variant.startsWith('[') ? '' : variant.replace(/[/[(].*$/, '').replace(/-$/, '')
  while (name && !VARIANT_ORDER.includes(name)) {
    name = name.slice(0, Math.max(name.lastIndexOf('-'), 0))
  }
  const value = variant.slice(name.length).replace(/^-/, '')
  const rank = name ? VARIANT_ORDER.indexOf(name) + 100 : 999
  // `group-hover` before `group-data-*`, and an arbitrary value after a named one
  return `${rank}${/^(?:not|group|peer|in|has)$/.test(name) && !value.startsWith('[') ? getVariantKey(value, theme) : `${value.startsWith('[') ? 1 : 0}${value.replace(/[^\w=-]/g, '_')}`}`
}

// Syntax of Tailwind CSS that `presetWind4` doesn't read yet
const variants: Variant[] = [
  {
    name: 'nuxt-ui-order',
    order: -100,
    match: (matcher, { rawSelector, theme }) => {
      // The whole class, or what follows its prefix
      const names = matcher === rawSelector || rawSelector.endsWith(`:${matcher}`) ? splitVariants(matcher).slice(0, -1) : []
      return names.length ? { matcher, layer: `${LAYER}${names.map(name => getVariantKey(name, theme)).sort().reverse().join('.')}` } : undefined
    }
  },
  // Zero specificity, like the `@custom-variant` of `tailwind.css`
  ...['light', 'dark'].map((mode): Variant => ({
    name: `nuxt-ui-${mode}`,
    match: matcher => matcher.startsWith(`${mode}:`)
      ? { matcher: matcher.slice(mode.length + 1), selector: s => `${s}:where(.${mode}, .${mode} *)` }
      : undefined
  })),
  // Touch devices keep `:hover` on after a tap, so it only applies where a pointer hovers
  {
    name: 'nuxt-ui-hover',
    multiPass: true,
    match: matcher => matcher.startsWith('hover:')
      ? { matcher: matcher.slice(6), handle: (input, next) => next({ ...input, parent: join(input.parent, HOVER), selector: `${input.selector}:hover` }) }
      : undefined
  },
  // Zero specificity on the group, like Tailwind CSS
  {
    name: 'nuxt-ui-group',
    multiPass: true,
    match: (matcher) => {
      const match = matcher.match(GROUP)
      if (match) {
        const [all, type, state, name] = match
        const selector = `:where(.${type}${name ? `\\/${name}` : ''}):${state}`
        return { matcher: matcher.slice(all.length), handle: (input, next) => next({ ...input, parent: state === 'hover' ? join(input.parent, HOVER) : input.parent, selector: `${input.selector}:is(${selector} ${type === 'peer' ? '~ *' : '*'})` }) }
      }
    }
  },
  // `presetWind4` negates the value of a nested function, not the whole `calc()`
  {
    name: 'nuxt-ui-negative-calc',
    match: (matcher) => {
      const match = matcher.match(/^-((?:m[trblxyse]?|inset(?:-[xyse])?|top|right|bottom|left|translate-[xy])-)\[(calc\(.+\))\](!?)$/)
      return match ? { matcher: `${match[1]}[calc(${match[2]}*-1)]${match[3]}` } : undefined
    }
  },
  // An opacity as a fraction, `bg-primary/[0.5]`. After a text size it's a line height
  {
    name: 'nuxt-ui-opacity',
    match: (matcher) => {
      const match = matcher.match(/^((?:bg|text|border|ring|inset-ring|outline|stroke|fill|from|via|to|divide|shadow|decoration|caret|accent)-(?!(?:xs|sm|base|lg|xl)\/)[a-z][\w-]*)\/\[(\d+(?:\.\d+)?|\.\d+)(%?)\](!?)$/)
      return match ? { matcher: `${match[1]}/${match[3] ? match[2] : +(Number(match[2]) * 100).toFixed(4)}${match[4]}` } : undefined
    }
  },
  // Generated content by default, which `presetWind4` leaves to `before:content-['']`
  {
    name: 'nuxt-ui-pseudo',
    match: (matcher) => {
      const match = matcher.match(/^(before|after):/)
      return match
        ? { matcher: matcher.slice(match[0].length), handle: (input, next) => next({ ...input, pseudo: `${input.pseudo}::${match[1]}`, entries: [...input.entries.filter(([name]) => name !== 'content'), ['content', 'var(--tw-content, "")']] }) }
        : undefined
    }
  },
  {
    name: 'nuxt-ui-direction',
    match: (matcher) => {
      const match = matcher.match(/^(rtl|ltr):/)
      return match ? { matcher: matcher.slice(4), selector: s => `${s}:where(:dir(${match[1]}), [dir="${match[1]}"], [dir="${match[1]}"] *)` } : undefined
    }
  },
  {
    name: 'nuxt-ui-nth',
    multiPass: true,
    match: (matcher) => {
      const match = matcher.match(NTH)
      if (match) {
        const selector = `:${match[2]}-child(${spaces(match[3]!)})`
        return { matcher: matcher.slice(match[0].length), selector: s => match[1] ? `${s}:not(${selector})` : `${s}${selector}` }
      }
    }
  },
  {
    name: 'nuxt-ui-descendants',
    match: (matcher) => {
      const match = matcher.match(DESCENDANTS)
      return match ? { matcher: matcher.slice(match[0].length), selector: s => `:is(${s} *)${match[1]}` } : undefined
    }
  },
  {
    name: 'nuxt-ui-attribute',
    match: (matcher) => {
      const match = matcher.match(ATTRIBUTE)
      return match ? { matcher: matcher.slice(match[0].length), selector: s => `${s}${match[1]}` } : undefined
    }
  },
  {
    name: 'nuxt-ui-not-has',
    multiPass: true,
    match: (matcher) => {
      const match = matcher.match(NOT_HAS)
      if (match) {
        const [all, pseudo, type, arbitrary, name] = match
        const inner = pseudo ? `:${pseudo}` : type === 'aria' ? `[aria-${arbitrary ?? `${name}="true"`}]` : `[data-${arbitrary ?? name}]`
        return { matcher: matcher.slice(all.length), selector: s => `${s}:not(:has(${inner}))` }
      }
    }
  },
  {
    name: 'nuxt-ui-not-group-data',
    match: (matcher) => {
      const match = matcher.match(NOT_GROUP_DATA)
      return match ? { matcher: matcher.slice(match[0].length), selector: s => `${s}:not(:is(:where(.group)[data-${match[1]}] *))` } : undefined
    }
  }
]

// A token, or a color the app adds, which can hold digits
const TOKEN = String.raw`[a-z][a-z\d-]*`
const SIDES = { t: ['top'], b: ['bottom'], l: ['left'], r: ['right'], s: ['inline-start'], e: ['inline-end'], x: ['inline'], y: ['block'], bs: ['block-start'], be: ['block-end'] }

const mix = (value: string, opacity?: string) => opacity ? `color-mix(in oklab, ${value} ${opacity}%, transparent)` : value

/** A rule per utility that reads a namespace of `tokens.css`, `text-muted` and `bg-soft` alike. */
function getTokenRules(tokens: Tokens): Rule[] {
  const utility = (name: string, namespace: string, declare: (value: string) => CSSObject): Rule => [
    new RegExp(`^${name}-(${TOKEN})(?:/(\\d+(?:\\.\\d+)?))?$`),
    ([, token, opacity]) => {
      const value = tokens[namespace]?.[token!]
      return value ? declare(mix(value, opacity)) : undefined
    }
  ]

  return [
    utility('text', 'text-color', color => ({ color })),
    utility('bg', 'background-color', color => ({ 'background-color': color })),
    utility('border', 'border-color', color => ({ 'border-color': color })),
    ...Object.entries(SIDES).map(([side, [property]]) => utility(`border-${side}`, 'border-color', color => ({ [`border-${property}-color`]: color }))),
    utility('ring', 'ring-color', color => ({ '--tw-ring-color': color })),
    utility('inset-ring', 'ring-color', color => ({ '--tw-inset-ring-color': color })),
    utility('ring-offset', 'ring-offset-color', color => ({ '--tw-ring-offset-color': color })),
    utility('outline', 'outline-color', color => ({ 'outline-color': color })),
    utility('stroke', 'stroke', stroke => ({ stroke })),
    utility('fill', 'fill', fill => ({ fill })),
    utility('bg-opaque', 'background-color', color => ({
      'background-color': 'var(--ui-layer-bg-default, var(--ui-bg-default))',
      'background-image': `linear-gradient(${color}, ${color})`
    })),
    ...['from', 'to'].map(stop => utility(stop, 'background-color', color => ({
      [`--tw-gradient-${stop}`]: color,
      '--tw-gradient-stops': 'var(--tw-gradient-via-stops, var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))'
    }))),
    utility('via', 'background-color', color => ({
      '--tw-gradient-via': color,
      '--tw-gradient-via-stops': 'var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position)',
      '--tw-gradient-stops': 'var(--tw-gradient-via-stops)'
    })),
    utility('divide', 'divide-color', color => ({ [symbols.selector]: (s: string) => `:where(${s} > :not(:last-child))`, 'border-color': color } as CSSObject))
  ]
}

const scrollShadow = (to: string) => `linear-gradient(to ${to}, transparent, #000 calc(var(--ui-scroll-shadow-size, 24px) * var(--ui-scroll-shadow-start)), #000 calc(100% - var(--ui-scroll-shadow-size, 24px) * var(--ui-scroll-shadow-end)), transparent)`

const utilities: Rule[] = [
  // The `@utility` blocks of `tailwind.css`
  [/^bg-overlay$/, (_, { symbols }) => [
    {
      'background-color': 'var(--ui-bg-overlay, var(--ui-bg-default))',
      '--ui-layer-bg-default': 'var(--ui-bg-overlay)',
      '--ui-layer-border-default': 'var(--ui-overlay-border-default)',
      '--ui-layer-border-strong': 'var(--ui-overlay-border-strong)'
    },
    {
      [symbols.selector]: (s: string) => `${s} > :not([data-slot$='-arrow'], :has(> [data-slot$='-arrow']))`,
      '--ui-layer-border-default': 'initial',
      '--ui-layer-border-strong': 'initial'
    }
  ] as CSSObject[]],
  [/^scroll-shadow-([xy])$/, ([, axis], { symbols }) => {
    const parent = '@supports (animation-timeline: scroll())'
    return [
      {
        [symbols.parent]: parent,
        'mask-image': scrollShadow(axis === 'x' ? 'right' : 'bottom'),
        'animation': 'scroll-shadow-start 1ms linear both, scroll-shadow-end 1ms linear both',
        'animation-timeline': `scroll(self ${axis === 'x' ? 'inline' : 'y'})`,
        'animation-range': '0% var(--ui-scroll-shadow-size, 24px), calc(100% - var(--ui-scroll-shadow-size, 24px)) 100%'
      },
      ...axis === 'x'
        ? [{
            [symbols.parent]: parent,
            [symbols.selector]: (s: string) => `${s}:where(:dir(rtl), [dir='rtl'], [dir='rtl'] *)`,
            'mask-image': scrollShadow('left')
          }]
        : []
    ] as CSSObject[]
  }],
  // Logical, where `presetWind4` writes left and right
  [/^divide-x(?:-(\d+)|-\[(\d[\w.]*)\])?$/, ([, width, arbitrary]) => ({
    [symbols.selector]: (s: string) => `:where(${s} > :not(:last-child))`,
    '--tw-divide-x-reverse': '0',
    'border-inline-style': 'var(--tw-border-style)',
    'border-inline-start-width': `calc(${arbitrary ?? `${width ?? 1}px`} * var(--tw-divide-x-reverse))`,
    'border-inline-end-width': `calc(${arbitrary ?? `${width ?? 1}px`} * calc(1 - var(--tw-divide-x-reverse)))`
  } as CSSObject)],
  // A palette shade read as a variable, `var(--color-violet-500)`, the name Tailwind CSS gives it.
  // The extractor drops the dashes, `presetWind4` reads them as a negative value
  [/^var-color-([a-z][\w-]*?)(?:-(\d+))?$/, ([, name, shade], { theme }: any) => {
    const color = theme.colors?.[name!]
    const value = shade ? color?.[shade] : color?.DEFAULT ?? color
    return typeof value === 'string' ? { [symbols.selector]: () => ':root, :host', [`--color-${name}${shade ? `-${shade}` : ''}`]: value } as CSSObject : undefined
  }, { layer: 'theme' }],
  // Several properties at once, which a class for one of them overrides
  ['sr-only', { 'position': 'absolute', 'width': '1px', 'height': '1px', 'padding': '0', 'margin': '-1px', 'overflow': 'hidden', 'clip-path': 'inset(50%)', 'white-space': 'nowrap', 'border-width': '0' }, { layer: 'composite' }],
  ['truncate', { 'overflow': 'hidden', 'text-overflow': 'ellipsis', 'white-space': 'nowrap' }, { layer: 'composite' }],
  ['content-none', { '--tw-content': 'none', 'content': 'none' }],
  // `font-heading` reads a font the app sets at runtime
  ['font-heading', { 'font-family': 'var(--font-heading, var(--ui-font-heading))' }],
  // Values `presetWind4` reads as another property, or not at all
  [/^font-\((--[\w-]*font-weight[\w-]*)(?:,--theme\(--font-weight-(\w+)\))?\)$/, ([, name, weight], { theme }: any) => ({
    'font-weight': weight ? `var(${name}, ${theme.fontWeight[weight]})` : `var(${name})`
  })],
  [/^text-\(length:(--[\w-]+)\)\/\((--[\w-]+)\)$/, ([, size, leading]) => ({ 'font-size': `var(${size})`, 'line-height': `var(${leading})` })],
  [/^outline-\(length:(--[\w-]+)\)$/, ([, width]) => ({ 'outline-style': 'var(--tw-outline-style)', 'outline-width': `var(${width})` })],
  [/^transition-\[([a-z,-]+)\]$/, ([, properties]) => ({
    'transition-property': properties,
    'transition-timing-function': 'var(--tw-ease, var(--default-transition-timingFunction))',
    'transition-duration': 'var(--tw-duration, var(--default-transition-duration))'
  })]
]

/** The names the `var-color-*` rule reads, for the colors Tailwind CSS has a variable for. */
function getPaletteNames(colors: Record<string, string | Record<string, unknown>>): string[] {
  return Object.entries(colors).flatMap(([name, color]) => typeof color === 'string'
    ? `var-color-${name}`
    : Object.keys(color).filter(shade => /^\d+$/.test(shade)).map(shade => `var-color-${name}-${shade}`))
}

/**
 * What `@import "tailwindcss"; @import "@nuxt/ui";` brings, for UnoCSS: Tailwind CSS's
 * utilities through `presetWind4`, and our tokens, utilities and base styles, read
 * from the same stylesheets.
 */
export function presetNuxtUI(options: PresetNuxtUIOptions = {}): Preset<any>[] {
  const tokens = parseTokens(read('./tokens.css'))
  const blocks = [options.colors ?? []].flat()

  // A name outside the built-in aliases adds a color, except in a named theme
  const added = blocks.filter(block => block.name === undefined).flatMap(block => Object.keys(block)).filter(name => colorName.test(name) && !(aliases as readonly string[]).includes(name))
  const colors: Record<string, Record<string, string>> = {}
  for (const [name, value] of Object.entries(tokens.color!)) {
    const [, alias, shade] = name.match(/^(.+)-(\d+)$/) ?? [undefined, name, 'DEFAULT']
    ;(colors[alias!] ??= {})[shade!] = value
  }
  for (const name of added) {
    colors[name] = Object.fromEntries(Object.entries(colors.primary!).map(([shade, value]) => [shade, value.replace('primary', name)]))
    tokens['text-color']![name] = tokens['text-color']!.primary!.replaceAll('primary', name)
  }

  // The first variant that matches wins, and the last rule
  return [{ name: '@nuxt/ui/variants', variants }, presetWind4({ ...options.wind4, variablePrefix: 'tw-' }) as Preset<any>, {
    name: '@nuxt/ui',
    theme: { colors, radius: tokens.radius },
    // A ratio, like Tailwind CSS: a fixed line height would reach children with another size
    extendTheme: (theme: any) => {
      for (const size of Object.values<any>(theme.text ?? {})) {
        if ([size?.fontSize, size?.lineHeight].every(value => typeof value === 'string' && value.endsWith('rem'))) {
          size.lineHeight = `calc(${Number.parseFloat(size.lineHeight)} / ${Number.parseFloat(size.fontSize)})`
        }
      }
    },
    extractors: [{ name: '@nuxt/ui/variables', extract: ({ code }) => Array.from(code.matchAll(/var\(--(color-[\w-]+)/g), ([, name]) => `var-${name}`) }],
    rules: [...getTokenRules(tokens), ...utilities],
    // On the root node, from the module's config: no source holds it
    safelist: ['isolate', ({ theme }: any) => options.static ? getPaletteNames(theme.colors) : []],
    // `presetWind4` writes `var(--a--b)` as `var(--avar(--b))` inside `calc()`
    postprocess: (util) => {
      for (const entry of util.entries) {
        if (typeof entry[1] === 'string') {
          entry[1] = entry[1].replace(/([\w-])var\((--[\w-]+)\)/g, '$1$2')
          // And `[anchor-name:--name]` as `var(--name)`, where the property takes the name
          if (entry[0] === 'anchor-name' || entry[0] === 'position-anchor') {
            entry[1] = entry[1].replace(/^var\((--[\w-]+)\)$/, '$1')
          }
        }
      }
    },
    preflights: [{
      // `presetWind4` only writes the variables its own rules read, not one `base.css`
      // reads or in an arbitrary value like `animate-[fade-in_200ms_var(--ease-out)]`
      layer: 'theme',
      getCSS: ({ theme }: any) => `:root, :host { --spacing: ${theme.spacing.DEFAULT}; ${['ease', 'radius', 'shadow'].flatMap(key => Object.entries(theme[key] ?? {}).filter(([name]) => name !== 'DEFAULT').map(([name, value]) => `--${key}-${name}: ${value};`)).join(' ')} }`
    }, {
      layer: 'base',
      getCSS: ({ theme }: any) => [
        ...['keyframes.css', 'accent.css', 'base.css'].map(file => unwrapLayer(resolveFunctions(read(`./${file}`), theme.breakpoint?.sm))),
        getColorsCSS(blocks, theme)
      ].join('\n')
    }]
  }]
}

export default presetNuxtUI
