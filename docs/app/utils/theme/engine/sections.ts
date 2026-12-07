import type { ThemeDoc, ShadeStop, StyleOptions } from './types'
import { DEFAULT_COLORS, THEME_DEFAULTS, SEMANTIC_ALIASES, VARIANT_GROUPS, VARIANT_SUPPORT, styleTokens, knownTokens, TOKEN_SHADE_TARGETS, TOKEN_OPACITY_TARGETS, parseUiColorRef, parseTargetRef } from './types'
import type { ThemeLayout } from './extras'
import { normalizeExtras } from './extras'
import { FONT_WEIGHT_DEFAULTS } from '../studio'

/**
 * The studio's setting sections, each owning a slice of the ThemeDoc.
 * `pickSection` extracts a section's normalized state ("absent" and
 * "explicitly stock" compare equal); `mergeSection` splices one doc's slice
 * into another, which is all a per-section reset is. The baseline is the
 * ACTIVE PRESET's doc: dirty means "touched after applying the preset", not
 * "differs from stock".
 */
/** Every colour alias owns its own slice, so one changed alias stays one. */
export type ColorSection = 'primary' | 'neutral' | typeof SEMANTIC_ALIASES[number]

/** The slices that own semantic tokens: each alias, plus the neutral surface tokens. */
type TokenSection = ColorSection | 'surfaces'

export type SectionKey
  = | TokenSection
    | 'font' | 'type' | 'weights'
    | 'icons' | 'radius' | 'controls' | 'page' | 'states' | 'tint' | 'charts'
    | 'size' | 'buttons' | 'panels' | 'inputs'

/** Which font fields the `font` and `type` sections each own. */
const FONT_STACKS = ['sans', 'heading', 'mono'] as const
const TYPE_FIELDS = ['uppercase', 'italic', 'letterSpacing', 'lineHeight'] as const

/** Which layout fields the `controls`, `page` and `states` sections each own. */
const LAYOUT_SECTIONS = {
  controls: ['density', 'scale', 'textStep'],
  page: ['gutter', 'containerWidth', 'headerHeight'],
  states: ['focusWidth', 'disabledOpacity'],
  tint: ['tint']
} as const satisfies Record<'controls' | 'page' | 'states' | 'tint', readonly (keyof ThemeLayout)[]>

type LayoutSection = keyof typeof LAYOUT_SECTIONS

function ownedLayout(doc: ThemeDoc, section: LayoutSection) {
  const layout = normalizeExtras(doc).layout ?? {}
  return Object.fromEntries(LAYOUT_SECTIONS[section].map(field => [field, layout[field] ?? null]))
}

/**
 * Only the sections that back a multi-section panel. Every other section owns
 * a toolbar control and carries its own `sectionDirty`.
 */
export const SECTION_GROUPS: Record<'colors' | 'defaults', SectionKey[]> = {
  colors: ['primary', 'neutral', ...SEMANTIC_ALIASES, 'charts'],
  defaults: ['size', 'buttons', 'panels', 'inputs']
}

/** Every section, for whole-document comparisons against the baseline. */
export const ALL_SECTION_KEYS: SectionKey[] = [...SECTION_GROUPS.colors, ...SECTION_GROUPS.defaults, 'surfaces', 'font', 'type', 'weights', 'icons', 'radius', 'controls', 'page', 'states', 'tint']

/** Which section a semantic token (or token shade) belongs to. */
function tokenSection(token: string): TokenSection {
  if (token === '--ui-primary' || token.startsWith('--ui-primary-') || token.startsWith('--ui-color-primary')) return 'primary'
  // the alias itself or one of its roles, `--ui-success-text-default`
  const semantic = SEMANTIC_ALIASES.find(alias => token === `--ui-${alias}` || token.startsWith(`--ui-${alias}-`))
  if (semantic) return semantic
  if (['--ui-bg-', '--ui-text-', '--ui-border-', '--ui-overlay-'].some(prefix => token.startsWith(prefix))) return 'surfaces'
  return 'neutral'
}

/**
 * applyDoc promotes ramp-shaped token overrides into style.tokenShades, so a
 * live doc and its preset express the SAME choice in different slots, both
 * sides compare canonicalized: promotable tokens count as shades.
 */
export function promotedShades(doc: ThemeDoc): Record<string, { light?: ShadeStop, dark?: ShadeStop }> {
  const promoted: Record<string, { light?: ShadeStop, dark?: ShadeStop }> = {}
  const parse = (value: string | undefined, ramp: string) => {
    const ref = parseUiColorRef(value)
    return ref?.alias === ramp ? ref.shade as ShadeStop : undefined
  }
  for (const target of TOKEN_SHADE_TARGETS) {
    if (doc.style?.tokenShades?.[target.token]) continue
    const light = parse(doc.tokens?.light?.[target.token], target.ramp)
    const dark = parse(doc.tokens?.dark?.[target.token], target.ramp)
    if (light !== undefined || dark !== undefined) {
      promoted[target.token] = { ...(light !== undefined ? { light } : {}), ...(dark !== undefined ? { dark } : {}) }
    }
  }
  return promoted
}

/** The same promotion for the opacities, a token override of shade 400 at 20% counts as the slider at 20. */
export function promotedOpacities(doc: ThemeDoc): Record<string, { light?: number, dark?: number }> {
  const promoted: Record<string, { light?: number, dark?: number }> = {}
  for (const target of TOKEN_OPACITY_TARGETS) {
    // Per mode, and a raw token override counts even next to a slider value:
    // docToSettings applies the token over the style, so the control shows it
    const light = parseTargetRef(target, doc.tokens?.light?.[target.token])
    const dark = parseTargetRef(target, doc.tokens?.dark?.[target.token])
    if (light !== undefined || dark !== undefined) {
      promoted[target.token] = { ...(light !== undefined ? { light } : {}), ...(dark !== undefined ? { dark } : {}) }
    }
  }
  return promoted
}

function ownedTokens(doc: ThemeDoc, section: TokenSection) {
  // tokens the doc's own style treatment emits are DERIVED, a live doc
  // carries them merged into tokens, a preset doc never does. From the
  // opacities as the sliders show them: a promoted border derives its
  // overlay border too. Only the derived value: another one on the same
  // token is an override of its own
  const derived = styleTokens({ ...doc.style, tokenOpacities: canonicalTokenOpacities(doc) })
  const promoted = promotedShades(doc)
  const promotedOpacity = promotedOpacities(doc)
  const pickMode = (mode: 'light' | 'dark') =>
    Object.fromEntries(Object.entries(doc.tokens?.[mode] ?? {})
      .filter(([token, value]) => derived[mode][token] !== value
        && promoted[token]?.[mode] === undefined
        && promotedOpacity[token]?.[mode] === undefined
        && tokenSection(token) === section))
  return { light: pickMode('light'), dark: pickMode('dark') }
}

function ownedTokenShades(doc: ThemeDoc, section: TokenSection) {
  return Object.fromEntries(Object.entries(canonicalTokenShades(doc)).filter(([token]) => tokenSection(token) === section))
}

function alias(doc: ThemeDoc, name: keyof typeof DEFAULT_COLORS): string {
  return doc.colors?.[name] ?? DEFAULT_COLORS[name]
}

/** The custom ramp an alias references, if the doc carries one. */
function aliasPalette(doc: ThemeDoc, name: keyof typeof DEFAULT_COLORS) {
  return doc.palettes?.[alias(doc, name)]
}

type VariantGroupKey = 'buttons' | 'panels' | 'inputs'

/** The pickers store the stock choice as `'default'`; for a fingerprint that is the same as nothing chosen. */
const chosen = (value?: string | null) => (value && value !== 'default' ? value : null)

function groupPick(doc: ThemeDoc, group: VariantGroupKey) {
  const defaults = doc.style?.defaults
  return {
    // effective variant: the group's own choice, else the app-wide fallback
    variant: chosen(defaults?.variants?.[group]) ?? chosen(defaults?.variant),
    color: chosen(defaults?.colors?.[group])
  }
}

export function pickSection(doc: ThemeDoc, key: SectionKey): unknown {
  const style: StyleOptions = doc.style ?? {}
  switch (key) {
    case 'primary':
    case 'neutral':
    case 'secondary':
    case 'success':
    case 'info':
    case 'warning':
    case 'error':
      return {
        color: alias(doc, key),
        palette: aliasPalette(doc, key) ?? null,
        tokens: ownedTokens(doc, key),
        shades: ownedTokenShades(doc, key)
      }
    case 'surfaces':
      return { tokens: ownedTokens(doc, key), shades: ownedTokenShades(doc, key), opacities: canonicalTokenOpacities(doc) }
    // Explicit stock values count as absent throughout: setFontPrefs strips
    // them on apply while a preset doc may spell them out, and a raw
    // comparison would read dirty forever, jamming the toolbar reset.
    case 'font': {
      const font = doc.font ?? {}
      return {
        sans: font.sans && font.sans !== THEME_DEFAULTS.font ? font.sans : null,
        heading: font.heading ?? null,
        mono: font.mono ?? null
      }
    }
    case 'weights': {
      const weights = doc.font?.weights ?? {}
      return {
        body: weights.body !== undefined && weights.body !== FONT_WEIGHT_DEFAULTS.body ? weights.body : null,
        heading: weights.heading ?? null
      }
    }
    case 'type': {
      const font = doc.font ?? {}
      return {
        // size lives in the Treatment section, so the type slice owns it
        size: doc.fontSize ?? THEME_DEFAULTS.fontSize,
        uppercase: !!font.uppercase,
        italic: !!font.italic,
        letterSpacing: font.letterSpacing ?? 0,
        lineHeight: font.lineHeight ?? 1.5
      }
    }
    case 'icons':
      return doc.icons ?? THEME_DEFAULTS.icons
    case 'radius':
      return doc.radius ?? THEME_DEFAULTS.radius
    case 'controls':
    case 'page':
    case 'states':
    case 'tint':
      return ownedLayout(doc, key)
    case 'charts':
      return normalizeExtras(doc).charts ?? {}
    case 'size':
      return { size: chosen(style.defaults?.size), color: chosen(style.defaults?.color) }
    case 'buttons':
    case 'panels':
    case 'inputs':
      return groupPick(doc, key)
  }
}

/** Stable stringify (sorted keys, undefined entries dropped) so values compare structurally. */
export function stableStringify(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(',')}]`
  if (value && typeof value === 'object') {
    return `{${Object.entries(value as Record<string, unknown>)
      .filter(([, entry]) => entry !== undefined)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, entry]) => `${JSON.stringify(key)}:${stableStringify(entry)}`)
      .join(',')}}`
  }
  return JSON.stringify(value) ?? 'null'
}

export function sectionFingerprint(doc: ThemeDoc, key: SectionKey): string {
  return stableStringify(pickSection(doc, key))
}

/**
 * A doc's effective per-token shade choices: explicit style.tokenShades plus
 * ramp-shaped token overrides. Per-row shade resets restore THESE. A shade
 * for a token the table no longer lists is dropped (knownTokens).
 */
export function canonicalTokenShades(doc: ThemeDoc): Record<string, { light?: ShadeStop, dark?: ShadeStop }> {
  return { ...promotedShades(doc), ...knownTokens(doc.style ?? {}).tokenShades }
}

/** The same for the opacities: explicit style.tokenOpacities plus the token overrides a slider can show. */
export function canonicalTokenOpacities(doc: ThemeDoc): Record<string, { light?: number, dark?: number }> {
  const promoted = promotedOpacities(doc)
  const explicit = knownTokens(doc.style ?? {}).tokenOpacities ?? {}
  // Merged per mode, the raw token wins where both name one, like it does when applied
  return Object.fromEntries([...new Set([...Object.keys(promoted), ...Object.keys(explicit)])]
    .map(token => [token, { ...explicit[token], ...promoted[token] }]))
}

/* --------------------------------------------------------------- merge -- */

function setOrDelete<T extends object, K extends keyof T>(target: T, key: K, value: T[K] | undefined) {
  if (value === undefined) Reflect.deleteProperty(target, key)
  else target[key] = value
}

function pruneEmpty(doc: ThemeDoc) {
  for (const key of ['colors', 'palettes'] as const) {
    if (doc[key] && !Object.keys(doc[key]!).length) Reflect.deleteProperty(doc, key)
  }
  if (doc.tokens) {
    for (const mode of ['light', 'dark'] as const) {
      if (doc.tokens[mode] && !Object.keys(doc.tokens[mode]!).length) Reflect.deleteProperty(doc.tokens, mode)
    }
    if (!Object.keys(doc.tokens).length) delete doc.tokens
  }
  if (doc.style?.defaults) {
    for (const key of ['variants', 'colors'] as const) {
      if (doc.style.defaults[key] && !Object.keys(doc.style.defaults[key]!).length) Reflect.deleteProperty(doc.style.defaults, key)
    }
    if (!Object.keys(doc.style.defaults).length) delete doc.style.defaults
  }
  if (doc.style?.tokenShades && !Object.keys(doc.style.tokenShades).length) delete doc.style.tokenShades
  if (doc.style?.tokenOpacities && !Object.keys(doc.style.tokenOpacities).length) delete doc.style.tokenOpacities
  // last: the prunes above can empty it
  if (doc.style && !Object.keys(doc.style).length) delete doc.style
}

/** Replace the listed font fields with the base doc's, dropping `font` when nothing is left. */
function mergeFontFields(doc: ThemeDoc, base: ThemeDoc, fields: readonly (keyof NonNullable<ThemeDoc['font']>)[]) {
  const font = { ...doc.font } as Record<string, unknown>
  for (const field of fields) {
    const value = base.font?.[field]
    if (value === undefined) Reflect.deleteProperty(font, field)
    else font[field] = structuredClone(value)
  }
  setOrDelete(doc, 'font', Object.keys(font).length ? font as ThemeDoc['font'] : undefined)
}

/** Replace one alias's color + referenced palette with the base doc's. */
function mergeAlias(doc: ThemeDoc, base: ThemeDoc, name: keyof typeof DEFAULT_COLORS) {
  const currentPaletteName = alias(doc, name)

  doc.colors ??= {}
  setOrDelete(doc.colors, name, base.colors?.[name])

  // The ramp this alias just left goes only if no other alias still rides it.
  const stillReferenced = (Object.keys(DEFAULT_COLORS) as Array<keyof typeof DEFAULT_COLORS>)
    .some(other => alias(doc, other) === currentPaletteName)
  if (doc.palettes && !stillReferenced) Reflect.deleteProperty(doc.palettes, currentPaletteName)

  const basePalette = aliasPalette(base, name)
  if (basePalette) {
    doc.palettes ??= {}
    doc.palettes[alias(base, name)] = structuredClone(basePalette)
  }
}

/** Swap a token section's tokens, token shades and opacities for the base doc's. */
function mergeColorExtras(doc: ThemeDoc, base: ThemeDoc, section: TokenSection) {
  for (const mode of ['light', 'dark'] as const) {
    const kept = Object.entries(doc.tokens?.[mode] ?? {}).filter(([token]) => tokenSection(token) !== section)
    const added = Object.entries(base.tokens?.[mode] ?? {}).filter(([token]) => tokenSection(token) === section)
    const merged = Object.fromEntries([...kept, ...added])
    if (Object.keys(merged).length) {
      doc.tokens ??= {}
      doc.tokens[mode] = merged
    } else if (doc.tokens) {
      Reflect.deleteProperty(doc.tokens, mode)
    }
  }
  const keptShades = Object.entries(doc.style?.tokenShades ?? {}).filter(([token]) => tokenSection(token) !== section)
  const addedShades = Object.entries(base.style?.tokenShades ?? {}).filter(([token]) => tokenSection(token) === section)
  const mergedShades = Object.fromEntries([...keptShades, ...addedShades])
  if (Object.keys(mergedShades).length) {
    doc.style ??= {}
    doc.style.tokenShades = mergedShades as StyleOptions['tokenShades']
  } else if (doc.style) {
    delete doc.style.tokenShades
  }
  const keptOpacities = Object.entries(doc.style?.tokenOpacities ?? {}).filter(([token]) => tokenSection(token) !== section)
  const addedOpacities = Object.entries(base.style?.tokenOpacities ?? {}).filter(([token]) => tokenSection(token) === section)
  const mergedOpacities = Object.fromEntries([...keptOpacities, ...addedOpacities])
  if (Object.keys(mergedOpacities).length) {
    doc.style ??= {}
    doc.style.tokenOpacities = mergedOpacities as StyleOptions['tokenOpacities']
  } else if (doc.style) {
    delete doc.style.tokenOpacities
  }
}

/** Replace a section's layout fields with the base doc's, dropping `layout` when nothing is left. */
function mergeLayout(doc: ThemeDoc, base: ThemeDoc, section: LayoutSection) {
  const layout: Record<string, unknown> = { ...normalizeExtras(doc).layout }
  const baseLayout = normalizeExtras(base).layout
  for (const field of LAYOUT_SECTIONS[section]) {
    const value = baseLayout?.[field]
    if (value === undefined) Reflect.deleteProperty(layout, field)
    else layout[field] = structuredClone(value)
  }
  setOrDelete(doc, 'layout', normalizeExtras({ layout }).layout)
}

/**
 * A new doc with `key`'s slice taken from `base` and everything else from
 * `current`, apply it and the section is reset to the baseline.
 */
export function mergeSection(current: ThemeDoc, base: ThemeDoc, key: SectionKey): ThemeDoc {
  const doc = structuredClone(current)
  doc.style = doc.style ? structuredClone(doc.style) : undefined
  const baseStyle: StyleOptions = base.style ?? {}

  switch (key) {
    case 'primary':
    case 'neutral':
    case 'secondary':
    case 'success':
    case 'info':
    case 'warning':
    case 'error':
      mergeAlias(doc, base, key)
      mergeColorExtras(doc, base, key)
      break
    case 'surfaces':
      mergeColorExtras(doc, base, key)
      break
    case 'font':
      mergeFontFields(doc, base, FONT_STACKS)
      break
    case 'weights':
      mergeFontFields(doc, base, ['weights'])
      break
    case 'type':
      mergeFontFields(doc, base, TYPE_FIELDS)
      setOrDelete(doc, 'fontSize', base.fontSize)
      break
    case 'icons':
      setOrDelete(doc, 'icons', base.icons)
      break
    case 'radius':
      setOrDelete(doc, 'radius', base.radius)
      break
    case 'controls':
    case 'page':
    case 'states':
    case 'tint':
      mergeLayout(doc, base, key)
      break
    case 'charts':
      setOrDelete(doc, 'charts', normalizeExtras(base).charts)
      break
    case 'size':
      if (doc.style?.defaults || baseStyle.defaults?.size !== undefined || baseStyle.defaults?.color !== undefined) {
        doc.style ??= {}
        doc.style.defaults = { ...doc.style.defaults }
        setOrDelete(doc.style.defaults, 'size', baseStyle.defaults?.size)
        setOrDelete(doc.style.defaults, 'color', baseStyle.defaults?.color)
      }
      break
    case 'buttons':
    case 'panels':
    case 'inputs':
      if (doc.style?.defaults || baseStyle.defaults) {
        doc.style ??= {}
        const defaults = doc.style.defaults = { ...doc.style.defaults }
        defaults.variants = { ...defaults.variants }
        defaults.colors = { ...defaults.colors }
        // An app-wide variant reaches this group through the fallback the
        // fingerprint reads, so it explodes into the other groups (where
        // they support it) before this one is set, or it would come back.
        const appWide = chosen(defaults.variant)
        if (appWide) {
          for (const group of Object.keys(VARIANT_GROUPS) as VariantGroupKey[]) {
            if (group === key || chosen(defaults.variants[group])) continue
            if (VARIANT_GROUPS[group].some(component => VARIANT_SUPPORT[component]?.includes(appWide))) {
              defaults.variants[group] = appWide as typeof defaults.variant
            }
          }
          delete defaults.variant
        }
        // chosen() answers null for the fingerprint's sake, setOrDelete wants undefined
        setOrDelete(defaults.variants, key, (chosen(baseStyle.defaults?.variants?.[key]) ?? chosen(baseStyle.defaults?.variant) ?? undefined) as typeof defaults.variant)
        setOrDelete(defaults.colors, key, baseStyle.defaults?.colors?.[key])
      }
      break
  }

  if (doc.style === undefined) delete doc.style
  pruneEmpty(doc)
  return doc
}
