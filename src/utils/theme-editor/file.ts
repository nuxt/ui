import { existsSync, readFileSync } from 'node:fs'
import { basename, dirname, join, relative } from 'pathe'
import tailwindColors from 'tailwindcss/colors'
import type { ColorAlias, ThemeDoc } from './types'
import { DEFAULT_COLORS } from './types'
import { generateCSS } from './css'

/**
 * The file the theme editor owns, `theme.css` next to the stylesheet that
 * imports `@nuxt/ui`. It starts with its theme document, so the editor reads
 * back exactly what it wrote, and writes it only while the rest of the file is
 * what that document gives: a file changed by hand is read, never written over.
 */
export const THEME_FILE = 'theme.css'

const COMMENT = /\/\*[\s\S]*?\*\//g
const UI_IMPORT = /^[ \t]*@import\s+["']@nuxt\/ui["'][^;\n]*;[^\n]*$/m
const THEME_IMPORT = new RegExp(`@import\\s+["']\\./${THEME_FILE.replace('.', '\\.')}["']`)
const HEADER = /^\/\*\n {2}Nuxt UI theme[\s\S]*?\n {2}(\{.*\})\n\*\/\n/
const ROOT_PLUGIN = /@plugin\s+["']@nuxt\/ui\/colors["']\s*\{([^}]*)\}/g

// The names a font family takes in CSS, quoted, so nothing in it can end the declaration
const FONT_NAME = /^[\w -]{1,50}$/

/** The aliases the editor sets, in the order it lists them. */
export const EDITOR_ALIASES = Object.keys(DEFAULT_COLORS) as ColorAlias[]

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
  colors?: Partial<Record<ColorAlias, string | null>>
  radius?: number | null
  font?: { sans?: string | null, heading?: string | null, mono?: string | null }
}

/**
 * Applies a patch to a document, or throws on a value the editor doesn't write.
 */
export function applyPatch(doc: ThemeDoc, patch: ThemeEditorPatch): ThemeDoc {
  const next: ThemeDoc = structuredClone(doc)
  for (const [alias, value] of Object.entries(patch.colors ?? {})) {
    if (!EDITOR_ALIASES.includes(alias as ColorAlias)) {
      throw new TypeError(`\`${alias}\` isn't a color the editor sets.`)
    }
    if (value === null || value === undefined) {
      if (next.colors) Reflect.deleteProperty(next.colors, alias)
      continue
    }
    const palette = EDITOR_PALETTES.find(palette => palette.name === value)
    // `neutral` takes a gray, the other colors any palette but the alias's own name
    if (!palette || (alias === 'neutral' && !palette.gray)) {
      throw new TypeError(`\`${alias}: ${value}\` isn't a palette the editor sets.`)
    }
    if (value === DEFAULT_COLORS[alias as ColorAlias]) {
      if (next.colors) Reflect.deleteProperty(next.colors, alias)
    } else {
      next.colors = { ...next.colors, [alias]: value }
    }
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

  for (const [key, value] of Object.entries(patch.font ?? {})) {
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
  if (next.font && !Object.keys(next.font).length) {
    delete next.font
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
  const css = generateCSS(doc, 'nuxt', { imports: false }).replace(/^\n+/, '')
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
  return { doc, editable: generateThemeFile(doc) === css }
}

/** Whether a stylesheet imports `@nuxt/ui`, the one `theme.css` goes next to. */
export function importsNuxtUI(css: string): boolean {
  return UI_IMPORT.test(css.replace(COMMENT, match => match.replace(/[^\n]/g, ' ')))
}

/** Whether a stylesheet imports `./theme.css`. */
export function importsThemeFile(css: string): boolean {
  return THEME_IMPORT.test(css.replace(COMMENT, ''))
}

/** The stylesheet with `@import "./theme.css";` on the line after its `@nuxt/ui` import. */
export function linkThemeFile(css: string): string {
  if (importsThemeFile(css)) {
    return css
  }
  const source = css.replace(COMMENT, match => match.replace(/[^\n]/g, ' '))
  const match = source.match(UI_IMPORT)
  if (!match) {
    throw new Error('Found no `@import "@nuxt/ui";` to add the theme after.')
  }
  const at = match.index! + match[0].length
  return `${css.slice(0, at)}\n@import "./${THEME_FILE}";${css.slice(at)}`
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

/**
 * What the app's stylesheet, and the ones it imports with a relative path,
 * sets that the editor sets too, so the panel can say a change may not show.
 * `theme.css` itself is left out.
 */
export function findConflicts(main: string, root: string, seen = new Set<string>()): ThemeConflict[] {
  if (seen.has(main) || basename(main) === THEME_FILE || !existsSync(main)) {
    return []
  }
  seen.add(main)
  // Comments blanked out, keeping their lines so positions still match
  const source = readFileSync(main, 'utf8').replace(COMMENT, match => match.replace(/[^\n]/g, ' '))
  const at = (index: number) => `${relative(root, main)}:${source.slice(0, index).split('\n').length}`
  const conflicts: ThemeConflict[] = []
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
  for (const match of source.matchAll(/(--ui-radius|--font-sans|--font-heading|--font-mono)\s*:/g)) {
    conflicts.push({ key: VARIABLES[match[1]!]!, at: at(match.index!) })
  }
  for (const [, specifier] of source.matchAll(/@import\s+["'](\.{1,2}\/[^"']+\.css)["']/g)) {
    conflicts.push(...findConflicts(join(dirname(main), specifier!), root, seen))
  }
  return conflicts
}
