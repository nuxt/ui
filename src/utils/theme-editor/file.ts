import { existsSync, readFileSync } from 'node:fs'
import { basename, dirname, join, relative } from 'pathe'
import tailwindColors from 'tailwindcss/colors'
import type { ColorAlias, ShadeStop, ThemeDoc } from './types'
import { DEFAULT_COLORS, SHADE_LADDER, THEME_DEFAULTS, TOKEN_OPACITY_TARGETS, TOKEN_SHADE_TARGETS } from './types'
import { generateCSS } from './css'
import { CHART_COLORS, CHART_DEFAULTS, DENSITIES, LAYOUT_FIELDS, TINT_LEVELS, normalizeExtras } from './extras'

import { COMMENT, THEME_FILE, themeBlocks } from './stylesheet'

export { DEFAULT_COLORS, THEME_DEFAULTS } from './types'

/*
 * The file the theme editor owns, `theme.css` next to the stylesheet that
 * imports `@nuxt/ui`. It starts with its theme document, so the editor reads
 * back exactly what it wrote, and writes it only while the rest of the file is
 * what that document gives: a file changed by hand is read, never written over.
 */
const HEADER = /^\/\*\n {2}Nuxt UI theme[\s\S]*?\n {2}(\{.*\})\n\*\/\n/
const ROOT_PLUGIN = /@plugin\s+["']@nuxt\/ui\/colors["']\s*\{([^}]*)\}/g

// The names a font family takes in CSS, quoted, so nothing in it can end the declaration
const FONT_NAME = /^[\w -]{1,50}$/

/** The aliases the editor sets, in the order it lists them. */
export const EDITOR_ALIASES = Object.keys(DEFAULT_COLORS) as ColorAlias[]

const SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']

const GRAYS = ['slate', 'gray', 'zinc', 'neutral', 'stone', 'taupe', 'mauve', 'mist', 'olive']

/** Tailwind CSS's palettes, each with its `500` for a swatch. */
export const EDITOR_PALETTES = Object.entries(tailwindColors)
  .filter(([, shades]) => shades && typeof shades === 'object' && '500' in shades)
  .map(([name, shades]) => ({ name, swatch: (shades as Record<string, string>)['500']!, gray: GRAYS.includes(name) }))

/**
 * What the editor changes in one request: a color alias's palette, the radius in
 * `rem`, a font family. `null` goes back to the default.
 */
export interface ThemeEditorPatch {
  /** Back to an empty document: the app's own CSS applies again. */
  reset?: boolean
  colors?: Partial<Record<ColorAlias, string | null>>
  radius?: number | null
  font?: {
    sans?: string | null
    heading?: string | null
    mono?: string | null
    weights?: { body?: number | null, heading?: number | null }
    letterSpacing?: number | null
    lineHeight?: number | null
    uppercase?: boolean | null
    italic?: boolean | null
  }
  /** The root font size in px. */
  fontSize?: number | null
  /** `density`, `tint` by name, and the page and state sizes of `LAYOUT_FIELDS`. */
  layout?: Record<string, string | number | null>
  /** Chart series to an alias or a palette. */
  charts?: Record<string, string | null>
  /** A semantic token's shade per mode, tokens of `EDITOR_SCHEMA.shades`. */
  shades?: Record<string, { light?: ShadeStop | null, dark?: ShadeStop | null }>
  /** A fill or border's opacity per mode, in %. */
  opacities?: Record<string, { light?: number | null, dark?: number | null }>
}

const TYPE_RANGES = {
  fontSize: { min: 14, max: 18, step: 0.5, default: THEME_DEFAULTS.fontSize },
  weight: { min: 300, max: 800, step: 100, defaults: { body: 400, heading: 600 } },
  letterSpacing: { min: -0.05, max: 0.25, step: 0.005, default: 0 },
  lineHeight: { min: 1, max: 2, step: 0.05, default: 1.5 }
}

/** The surface tokens the panel offers a shade for, its text and its page. */
const PANEL_SHADES = TOKEN_SHADE_TARGETS.filter(target => target.group === 'background' || target.group === 'text')

/**
 * What the panel needs to draw its controls, sent with each status: the
 * ranges the patch accepts, so the two can't disagree.
 */
export const EDITOR_SCHEMA = {
  type: TYPE_RANGES,
  layout: Object.fromEntries(Object.entries(LAYOUT_FIELDS).map(([key, field]) => [key, { label: field.label, min: field.min, max: field.max, step: field.step, default: field.default, unit: field.unit }])),
  densities: DENSITIES,
  tints: ['subtle', 'default', 'vivid'],
  tintLevels: TINT_LEVELS,
  charts: { defaults: CHART_DEFAULTS, options: Object.keys(CHART_COLORS) },
  ladder: SHADE_LADDER,
  shades: PANEL_SHADES.map(({ token, label, group, defaults }) => ({ token, label, group, defaults })),
  opacities: TOKEN_OPACITY_TARGETS.map(({ token, label, group, defaults }) => ({ token, label, group, defaults }))
}

function inRange(key: string, value: unknown, { min, max, step }: { min: number, max: number, step: number }): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min - 1e-9 || value > max + 1e-9) {
    throw new TypeError(`\`${key}: ${value}\` isn't a value the editor sets, from ${min} to ${max}.`)
  }
  // On the step, without the float noise of the sum
  return Number((Math.round((value - min) / step) * step + min).toFixed(4))
}

/** Sets or, with `null`, drops a key, and drops the object once it's empty. */
function assign<T extends object>(target: T | undefined, key: string, value: unknown): T | undefined {
  const next = { ...target } as Record<string, unknown>
  if (value === null || value === undefined) {
    Reflect.deleteProperty(next, key)
  } else {
    next[key] = value
  }
  return Object.keys(next).length ? next as T : undefined
}

function setDoc<K extends keyof ThemeDoc>(doc: ThemeDoc, key: K, value: ThemeDoc[K] | undefined) {
  if (value === undefined) {
    Reflect.deleteProperty(doc, key)
  } else {
    doc[key] = value
  }
}

/**
 * Applies a patch to a document, or throws on a value the editor doesn't write.
 */
export function applyPatch(doc: ThemeDoc, patch: ThemeEditorPatch, palettes = EDITOR_PALETTES): ThemeDoc {
  const next: ThemeDoc = patch.reset ? { version: 1 } : structuredClone(doc)
  for (const [alias, value] of Object.entries(patch.colors ?? {})) {
    if (!EDITOR_ALIASES.includes(alias as ColorAlias)) {
      throw new TypeError(`\`${alias}\` isn't a color the editor sets.`)
    }
    if (value === null || value === undefined) {
      if (next.colors) Reflect.deleteProperty(next.colors, alias)
      continue
    }
    const palette = palettes.find(palette => palette.name === value)
    // `neutral` takes a gray, the other colors any palette but the alias's own name
    if (!palette || (alias === 'neutral' && !palette.gray)) {
      throw new TypeError(`\`${alias}: ${value}\` isn't a palette the editor sets.`)
    }
    // Kept at its default too: the app's own CSS may set another
    next.colors = { ...next.colors, [alias]: value }
  }
  if (next.colors && !Object.keys(next.colors).length) {
    delete next.colors
  }

  if ('radius' in patch) {
    if (patch.radius === null || patch.radius === undefined) {
      delete next.radius
    } else if (typeof patch.radius === 'number' && patch.radius >= 0 && patch.radius <= 2) {
      next.radius = Math.round(patch.radius * 1000) / 1000
    } else {
      throw new TypeError(`\`radius: ${patch.radius}\` isn't a radius the editor sets, from 0 to 2rem.`)
    }
  }

  const { weights, letterSpacing, lineHeight, uppercase, italic, ...stacks } = patch.font ?? {}
  for (const [key, value] of Object.entries(stacks)) {
    if (!['sans', 'heading', 'mono'].includes(key)) {
      throw new TypeError(`\`font.${key}\` isn't a font the editor sets.`)
    }
    if (value === null || value === undefined || value.trim() === '') {
      if (next.font) Reflect.deleteProperty(next.font, key)
    } else if (FONT_NAME.test(value.trim())) {
      next.font = { ...next.font, [key]: value.trim() }
    } else {
      throw new TypeError(`\`${value}\` isn't a font family the editor writes: letters, digits, spaces and dashes.`)
    }
  }
  if (patch.font) {
    let font = next.font
    if (weights) {
      let own = font?.weights
      for (const [key, value] of Object.entries(weights)) {
        if (key !== 'body' && key !== 'heading') {
          throw new TypeError(`\`font.weights.${key}\` isn't a weight the editor sets.`)
        }
        own = assign(own, key, value === null || value === undefined ? null : inRange(`font.weights.${key}`, value, TYPE_RANGES.weight))
      }
      font = assign(font, 'weights', own)
    }
    if (letterSpacing !== undefined) {
      font = assign(font, 'letterSpacing', letterSpacing === null ? null : inRange('font.letterSpacing', letterSpacing, TYPE_RANGES.letterSpacing))
    }
    if (lineHeight !== undefined) {
      font = assign(font, 'lineHeight', lineHeight === null ? null : inRange('font.lineHeight', lineHeight, TYPE_RANGES.lineHeight))
    }
    for (const [key, value] of [['uppercase', uppercase], ['italic', italic]] as const) {
      if (value !== undefined && value !== null && typeof value !== 'boolean') {
        throw new TypeError(`\`font.${key}\` is true or false.`)
      }
      if (value !== undefined) {
        font = assign(font, key, value || null)
      }
    }
    next.font = font
  }
  if (next.font && !Object.keys(next.font).length) {
    delete next.font
  }

  if ('fontSize' in patch) {
    setDoc(next, 'fontSize', patch.fontSize === null || patch.fontSize === undefined ? undefined : inRange('fontSize', patch.fontSize, TYPE_RANGES.fontSize))
  }

  if (patch.layout) {
    let layout: Record<string, unknown> | undefined = next.layout ? { ...next.layout } : undefined
    for (const [key, value] of Object.entries(patch.layout)) {
      if (key === 'density') {
        if (value !== null && !DENSITIES.includes(value as typeof DENSITIES[number])) {
          throw new TypeError(`\`density: ${value}\` isn't a density the editor sets.`)
        }
        layout = assign(layout, key, value === 'default' ? null : value)
      } else if (key === 'tint') {
        if (value !== null && value !== 'default' && value !== 'subtle' && value !== 'vivid') {
          throw new TypeError(`\`tint: ${value}\` isn't a tint the editor sets.`)
        }
        layout = assign(layout, key, value === 'subtle' || value === 'vivid' ? { ...TINT_LEVELS[value] } : null)
      } else if (key in LAYOUT_FIELDS) {
        layout = assign(layout, key, value === null ? null : inRange(key, value, LAYOUT_FIELDS[key as keyof typeof LAYOUT_FIELDS]))
      } else {
        throw new TypeError(`\`layout.${key}\` isn't a size the editor sets.`)
      }
    }
    // Checked again by the builder, which drops the library's own values
    setDoc(next, 'layout', normalizeExtras({ layout }).layout)
  }

  if (patch.charts) {
    let charts: Record<string, string> | undefined = next.charts ? { ...next.charts } : undefined
    for (const [series, value] of Object.entries(patch.charts)) {
      if (!(series in CHART_DEFAULTS) || (value !== null && !(value in CHART_COLORS))) {
        throw new TypeError(`\`charts.${series}: ${value}\` isn't a chart color the editor sets.`)
      }
      charts = assign(charts, series, value)
    }
    setDoc(next, 'charts', normalizeExtras({ charts }).charts)
  }

  if (patch.shades || patch.opacities) {
    let style = next.style ? { ...next.style } : undefined
    let shades = style?.tokenShades
    for (const [token, modes] of Object.entries(patch.shades ?? {})) {
      const target = PANEL_SHADES.find(target => target.token === token)
      if (!target) {
        throw new TypeError(`\`${token}\` isn't a token the editor sets a shade of.`)
      }
      let own = shades?.[token]
      for (const [mode, value] of Object.entries(modes ?? {})) {
        if ((mode !== 'light' && mode !== 'dark') || (value !== null && !SHADE_LADDER.includes(value as ShadeStop))) {
          throw new TypeError(`\`${token}.${mode}: ${value}\` isn't a shade the editor sets.`)
        }
        own = assign(own, mode, value === target.defaults[mode] ? null : value)
      }
      shades = assign(shades, token, own)
    }
    let opacities = style?.tokenOpacities
    for (const [token, modes] of Object.entries(patch.opacities ?? {})) {
      const target = TOKEN_OPACITY_TARGETS.find(target => target.token === token)
      if (!target) {
        throw new TypeError(`\`${token}\` isn't a token the editor sets an opacity of.`)
      }
      let own = opacities?.[token]
      for (const [mode, value] of Object.entries(modes ?? {})) {
        if (mode !== 'light' && mode !== 'dark') {
          throw new TypeError(`\`${token}.${mode}\` isn't a color mode.`)
        }
        const percent = value === null ? null : inRange(`${token}.${mode}`, value, { min: 0, max: 100, step: 1 })
        own = assign(own, mode, percent === target.defaults[mode] ? null : percent)
      }
      opacities = assign(opacities, token, own)
    }
    style = assign(style, 'tokenShades', shades)
    style = assign(style, 'tokenOpacities', opacities)
    setDoc(next, 'style', style)
  }
  return next
}

/** The whole file for a document: the header that carries it, then its CSS. */
export function generateThemeFile(doc: ThemeDoc): string {
  const { version: _, ...stored } = doc
  const header = [
    '/*',
    '  Nuxt UI theme, written by the theme editor in dev.',
    '  Change it there: the editor stops writing to this file once it is edited by hand.',
    // `\/` in JSON is `/`, so a `*/` in a value can't end the comment
    `  ${JSON.stringify(stored).replace(/\*\//g, '*\\/')}`,
    '*/'
  ].join('\n')
  // The Vue export fetches its fonts with `@import url(...)`, which only works at
  // the top of a stylesheet, and `theme.css` comes after Tailwind CSS: the fonts are
  // left to `@nuxt/fonts` in Nuxt, and to the app in Vue
  const css = generateCSS(doc, 'nuxt', { imports: false, keepDefaults: true }).replace(/^\n+/, '')
  return `${header}\n${css ? `\n${css}\n` : ''}`
}

export interface ThemeFileState {
  /** The document the file carries, an empty one when there's no file. */
  doc: ThemeDoc
  /** Whether the editor may write the file: it's absent, or exactly what its document gives. */
  editable: boolean
}

/** Reads a theme file back into its document. */
export function readThemeFile(css: string | undefined): ThemeFileState {
  if (css === undefined) {
    return { doc: { version: 1 }, editable: true }
  }
  // A checkout on Windows can turn the line endings
  css = css.replace(/\r\n/g, '\n')
  const json = css.match(HEADER)?.[1]
  if (!json) {
    return { doc: { version: 1 }, editable: false }
  }
  let doc: ThemeDoc
  try {
    const parsed = JSON.parse(json)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { doc: { version: 1 }, editable: false }
    }
    doc = { ...parsed, version: 1 }
  } catch {
    return { doc: { version: 1 }, editable: false }
  }
  // A header edited into a document the serializer can't read is read-only too
  try {
    return { doc, editable: generateThemeFile(doc) === css }
  } catch {
    return { doc: { version: 1 }, editable: false }
  }
}

export interface ThemeConflict {
  /** What the editor sets that the stylesheet sets too: an alias, `radius`, or `font.sans`. */
  key: string
  /** Where, as `path:line` from the root. */
  at: string
}

const VARIABLES: Record<string, string> = {
  '--ui-radius': 'radius',
  '--font-sans': 'font.sans',
  '--font-heading': 'font.heading',
  '--font-mono': 'font.mono'
}

/** The app's stylesheet, then the ones it imports with a relative path, `theme.css` left out. */
function readStylesheets(main: string, root: string, importing = new Set<string>()): Array<{ source: string, at: (index: number) => string }> {
  // A file imported twice applies twice, only an import cycle stops
  if (importing.has(main) || basename(main) === THEME_FILE || !existsSync(main)) {
    return []
  }
  importing.add(main)
  // Comments blanked out, keeping their lines so positions still match
  const source = readFileSync(main, 'utf8').replace(COMMENT, match => match.replace(/[^\n]/g, ' '))
  const at = (index: number) => `${relative(root, main)}:${source.slice(0, index).split('\n').length}`
  // In the order the CSS applies: `@import`s come first, then the rest of the file
  const stylesheets = [
    ...[...source.matchAll(/@import\s+["'](\.{1,2}\/[^"']+\.css)["']/g)].flatMap(([, specifier]) => readStylesheets(join(dirname(main), specifier!), root, importing)),
    { source, at }
  ]
  importing.delete(main)
  return stylesheets
}

/**
 * What the app's stylesheets set that the editor sets too, so the panel can say
 * a change may not show.
 */
export function findConflicts(main: string, root: string): ThemeConflict[] {
  const conflicts: ThemeConflict[] = []
  for (const { source, at } of readStylesheets(main, root)) {
    for (const match of source.matchAll(ROOT_PLUGIN)) {
      const block = match[1]!
      // A theme's block sets its element, not the page
      if (/(?:^|[;{\s])name\s*:/.test(block)) {
        continue
      }
      for (const option of block.matchAll(/(?:^|;)\s*([\w-]+)\s*:/g)) {
        if (EDITOR_ALIASES.includes(option[1] as ColorAlias)) {
          conflicts.push({ key: option[1]!, at: at(match.index! + match[0].indexOf(block) + option.index! + option[0].indexOf(option[1]!)) })
        }
      }
    }
    for (const match of source.matchAll(/(?<![\w-])(--font-sans|--font-heading|--font-mono|--ui-[a-z]+)\s*:/g)) {
      // `--ui-primary` set directly wins over the palette the editor picks
      const key = VARIABLES[match[1]!] ?? EDITOR_ALIASES.find(alias => match[1] === `--ui-${alias}`)
      if (key) {
        conflicts.push({ key, at: at(match.index!) })
      }
    }
  }
  // A file imported twice reports its lines once
  return conflicts.filter((conflict, index) => conflicts.findIndex(other => other.key === conflict.key && other.at === conflict.at) === index)
}

/**
 * The palettes the app's theme keeps: `--color-indigo-*: initial` or `--color-*: initial`
 * remove them, and the colors plugin can't read a palette that isn't there.
 * Tailwind CSS's `neutral` stays, the plugin reads it from the package.
 */
export function findPalettes(main: string, root: string): typeof EDITOR_PALETTES {
  // Per palette, in the order the CSS applies: the shades declared since it was last removed,
  // whether a wildcard removed it (then it needs a whole ramp again) and the single shades removed
  const declared = new Map<string, Set<string>>()
  const missing = new Map<string, Set<string>>()
  const wiped = new Set<string>()
  let all = false
  for (const { source } of readStylesheets(main, root)) {
    for (const block of themeBlocks(source)) {
      // `--color-\*` is `--color-*` escaped, and `--*: initial` removes the whole theme
      const unescaped = block.replace(/\\\*/g, '*')
      for (const [, name, shade, value] of unescaped.matchAll(/(?<![\w-])--(?:color-(?:([a-z]+)-(\*|\d+)|\*)|\*)\s*:\s*([^;}]*)/g)) {
        const initial = /^initial\b/.test(value!.trim())
        if (!name) {
          if (initial) {
            all = true
            declared.clear()
            missing.clear()
            wiped.clear()
          }
        } else if (shade === '*') {
          if (initial) {
            wiped.add(name)
            declared.delete(name)
            missing.delete(name)
          }
        } else if (initial) {
          declared.get(name)?.delete(shade!)
          // A shade the colors plugin doesn't read, `--color-sky-1000`, takes nothing away
          if (SHADES.includes(shade!)) {
            missing.set(name, (missing.get(name) ?? new Set()).add(shade!))
          }
        } else {
          declared.set(name, (declared.get(name) ?? new Set()).add(shade!))
          missing.get(name)?.delete(shade!)
        }
      }
    }
  }
  const complete = (name: string) => SHADES.every(shade => declared.get(name)?.has(shade))
  return EDITOR_PALETTES.filter(({ name }) => name === 'neutral' || complete(name) || (!all && !wiped.has(name) && !missing.get(name)?.size))
}
