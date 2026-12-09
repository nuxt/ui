/**
 * The theme document: its schema, the tables it expands into, and the
 * library defaults it is diffed against.
 *
 * A theme doc is sparse, so serializing it gives the minimal export. Every
 * axis maps to public API, the `defaultVariants` of each component or a
 * `--ui-*` token. The library has no tokens for shadows or border widths.
 */
import colors from 'tailwindcss/colors'
import type { ThemeLayout, ThemeCharts } from './extras'
import { normalizeExtras } from './extras'

/**
 * The stock preset, what an untouched theme already is. Lives with the
 * tables rather than the presets so entry-chunk code (the header trigger)
 * can name it without pulling the preset docs in.
 */
export const DEFAULT_PRESET_ID = 'default'

/* --------------------------------------------------------------- shades -- */

export const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

export type Shade = typeof SHADES[number]

export type ShadeStop = 'white' | Shade | 'black'

/** The stop closest to a value, where an off-ladder shade reference lands. */
export function nearestShade(value: number): Shade {
  return SHADES.reduce((best, stop) => Math.abs(stop - value) < Math.abs(best - value) ? stop : best)
}

/**
 * The shade sliders' travel: the ramp's stops plus literal white/black ends,
 * several stock defaults are literals the ramp can't express (--ui-bg-default is
 * `white`).
 */
export const SHADE_LADDER: readonly ShadeStop[] = ['white', ...SHADES, 'black']

export type ColorAlias = 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error' | 'neutral'

export interface ThemePalette {
  shades: Partial<Record<Shade, string>>
}

/**
 * A theme is a sparse document, only explicit overrides, everything absent
 * inherits Nuxt UI defaults, so serializing it *is* the minimal export.
 */
export interface ThemeDoc {
  version: 1
  /** L0, custom palettes, injected as `--color-{name}-{shade}` */
  palettes?: Record<string, ThemePalette>
  /** L1, alias → palette name (tailwind or a key of `palettes`) */
  colors?: Partial<Record<ColorAlias, string>>
  /** L2, semantic `--ui-*` token overrides per mode */
  tokens?: {
    light?: Record<string, string>
    dark?: Record<string, string>
  }
  radius?: number
  /** Root font size in px (`html { font-size }`), scales every rem-based metric */
  fontSize?: number
  font?: {
    /** `--font-sans`, the body font. */
    sans?: string
    /** `--font-heading`, the font of the headings and component titles. */
    heading?: string
    /** `--font-mono`, the code font. */
    mono?: string
    /**
     * `body` sets `--ui-font-weight-body`, the weight of the body text, and
     * `heading` sets `--ui-font-weight-heading`, which every title reads
     * before its own step.
     */
    weights?: { body?: number, heading?: number }
    uppercase?: boolean
    italic?: boolean
    /** Tracking in em. */
    letterSpacing?: number
    /** Unitless line height (browser/tailwind default is 1.5). */
    lineHeight?: number
  }
  icons?: string
  /** The control scale, the page sizes and the focus and disabled states. */
  layout?: ThemeLayout
  /** The palette or alias of each chart series. */
  charts?: ThemeCharts
  /** Default variants, semantic token shades and the opacities of the fills and borders. */
  style?: StyleOptions
  /** L4, per-component overrides merged into `app.config ui.<component>` */
  components?: Record<string, Record<string, unknown>>
}

export const DEFAULT_COLORS: Record<ColorAlias, string> = {
  primary: 'sky',
  secondary: 'violet',
  success: 'emerald',
  info: 'blue',
  warning: 'amber',
  error: 'red',
  neutral: 'gray'
}

/** Every color alias that isn't primary or neutral. */
export const SEMANTIC_ALIASES = ['secondary', 'success', 'info', 'warning', 'error'] as const

export const THEME_DEFAULTS = {
  radius: 0.25,
  fontSize: 16,
  font: 'Public Sans',
  icons: 'lucide'
} as const

/* ---------------------------------------------------------------- style -- */

export type DefaultVariant = 'default' | 'solid' | 'outline' | 'soft' | 'subtle' | 'ghost' | 'link' | 'none'
export type DefaultSize = 'default' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type DefaultColor = 'default' | 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error' | 'neutral'
export type VariantGroup = 'buttons' | 'panels' | 'inputs'

export interface StyleOptions {
  /**
   * Default variant/size/color. `size` and `color` are app-wide and export as
   * `ui.defaultVariants`. `variant` expands into per-component
   * `defaultVariants` where the component supports the value, and
   * `variants`/`colors` refine per group and win where set.
   */
  defaults?: { variant?: DefaultVariant, size?: DefaultSize, color?: DefaultColor, variants?: Partial<Record<VariantGroup, DefaultVariant>>, colors?: Partial<Record<VariantGroup, DefaultColor>> }
  /**
   * Semantic token → ramp shade, keys whitelisted in TOKEN_SHADE_TARGETS.
   * An absent mode stays inherited, presets hydrating one mode must not
   * leak a phantom override for the other into exports.
   */
  tokenShades?: Record<string, { light?: ShadeStop, dark?: ShadeStop }>
  /**
   * Semantic token → percent, keys whitelisted in TOKEN_OPACITY_TARGETS.
   * Sparse per mode like the shades.
   */
  tokenOpacities?: Record<string, { light?: number, dark?: number }>
}

/** The whole input family shares input's variant vocabulary (they extend it via defu). */
const FIELD_VARIANTS = ['outline', 'soft', 'subtle', 'ghost', 'none']
const FIELD_COMPONENTS = ['input', 'select', 'textarea', 'combobox', 'autocomplete', 'numberInput', 'inputTags', 'dateInput', 'timeInput', 'otpInput', 'passwordInput']

/** Which components support which default variant values. */
export const VARIANT_SUPPORT: Record<string, string[]> = {
  button: ['solid', 'outline', 'soft', 'subtle', 'ghost', 'link'],
  badge: ['solid', 'outline', 'soft', 'subtle'],
  alert: ['solid', 'outline', 'soft', 'subtle'],
  card: ['solid', 'outline', 'soft', 'subtle'],
  empty: ['solid', 'outline', 'soft', 'subtle'],
  // fields have no solid variant, an unsupported value would silently unstyle them
  ...Object.fromEntries(FIELD_COMPONENTS.map(component => [component, FIELD_VARIANTS]))
}

/** Components with a color prop, the panels group has no color axis. */
export const COLOR_SUPPORT = ['button', 'badge', ...FIELD_COMPONENTS]

/** Component groups behind the per-group default-variant selects. */
export const VARIANT_GROUPS: Record<VariantGroup, string[]> = {
  buttons: ['button', 'badge'],
  panels: ['card', 'alert', 'empty'],
  inputs: FIELD_COMPONENTS
}

/**
 * What a group's variant select offers: its lead component's whole
 * vocabulary, so a variant added to the library reaches the picker by
 * table, not by editing the panel.
 */
export const GROUP_VARIANTS: Record<VariantGroup, DefaultVariant[]> = Object.fromEntries(
  (Object.keys(VARIANT_GROUPS) as VariantGroup[]).map(group => [group, VARIANT_SUPPORT[VARIANT_GROUPS[group][0]!] as DefaultVariant[]])
) as Record<VariantGroup, DefaultVariant[]>

/** The library's own default variant per group; picking it clears the override. */
export const GROUP_STOCK_VARIANT: Record<VariantGroup, DefaultVariant> = {
  buttons: 'solid',
  panels: 'outline',
  inputs: 'outline'
}

/** Color scale a token slider walks, neutral, or any semantic alias's ramp. */
export type TokenRamp = 'neutral' | 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error'

/** `colors` sliders sit under their alias in the Colors panel, the rest in the Surfaces panel. */
export type TokenGroup = 'colors' | 'background' | 'text' | 'border'

export const SURFACE_GROUPS: Array<{ key: Exclude<TokenGroup, 'colors'>, label: string }> = [
  { key: 'background', label: 'Background' },
  { key: 'text', label: 'Text' },
  { key: 'border', label: 'Border' }
]

/**
 * Semantic tokens exposed as per-mode shade sliders. `defaults` are the
 * LIBRARY's real resting values, some are the literal ladder ends (light
 * --ui-bg-default is `white`, not a ramp stop); `ramp` names the scale the slider walks.
 * A token with `follows` takes the value of that token until a shade is
 * picked, so it has no shade default to diff against.
 */
export const TOKEN_SHADE_TARGETS: Array<{ token: string, label: string, ramp: TokenRamp, group: TokenGroup, defaults: { light: ShadeStop, dark: ShadeStop }, follows?: string }> = [
  { token: '--ui-primary', label: 'Primary', ramp: 'primary', group: 'colors', defaults: { light: 500, dark: 400 } },
  { token: '--ui-secondary', label: 'Secondary', ramp: 'secondary', group: 'colors', defaults: { light: 500, dark: 400 } },
  { token: '--ui-success', label: 'Success', ramp: 'success', group: 'colors', defaults: { light: 500, dark: 400 } },
  { token: '--ui-info', label: 'Info', ramp: 'info', group: 'colors', defaults: { light: 500, dark: 400 } },
  { token: '--ui-warning', label: 'Warning', ramp: 'warning', group: 'colors', defaults: { light: 500, dark: 400 } },
  { token: '--ui-error', label: 'Error', ramp: 'error', group: 'colors', defaults: { light: 500, dark: 400 } },
  { token: '--ui-bg-default', label: 'Default', ramp: 'neutral', group: 'background', defaults: { light: 'white', dark: 950 } },
  { token: '--ui-neutral', label: 'Neutral', ramp: 'neutral', group: 'colors', defaults: { light: 900, dark: 50 } },
  { token: '--ui-text-faint', label: 'Faint', ramp: 'neutral', group: 'text', defaults: { light: 400, dark: 500 } },
  { token: '--ui-text-muted', label: 'Muted', ramp: 'neutral', group: 'text', defaults: { light: 500, dark: 400 } },
  { token: '--ui-text-default', label: 'Default', ramp: 'neutral', group: 'text', defaults: { light: 700, dark: 200 } },
  { token: '--ui-text-strong', label: 'Strong', ramp: 'neutral', group: 'text', defaults: { light: 900, dark: 'white' } },
  { token: '--ui-text-contrast', label: 'Contrast', ramp: 'neutral', group: 'text', defaults: { light: 'white', dark: 900 } },
  // The text of each color, `--ui-<color>-text-default` and its muted step
  ...(['primary', ...SEMANTIC_ALIASES] as const).flatMap(alias => [
    { token: `--ui-${alias}-text-default`, label: 'Text', ramp: alias, group: 'colors' as const, defaults: { light: 500, dark: 400 } as const, follows: `--ui-${alias}` },
    // unset, it is the text at 75%, so the slider starts on the text shade
    { token: `--ui-${alias}-text-muted`, label: 'Muted text', ramp: alias, group: 'colors' as const, defaults: { light: 500, dark: 400 } as const, follows: `--ui-${alias}-text-default` },
    // the text on its solid, dark text on a light solid like amber
    { token: `--ui-${alias}-text-contrast`, label: 'Contrast text', ramp: alias, group: 'colors' as const, defaults: { light: 'white', dark: 900 } as const, follows: '--ui-text-contrast' }
  ])
]

/**
 * How much of shade 400 of `neutral` each fill and border takes, per-mode
 * percent sliders. The tokens are that shade at an opacity, so they sit one
 * step above whatever surface they land on. `defaults` are the library's,
 * like the shades. `overlay` is the same border as an opaque color on the
 * floating layers, for their ring and their arrow: the library mixes it at
 * the same opacity, so it follows the slider. A `lift` token is opaque, the
 * page with that much of shade 400 mixed on it: the surface of the floating
 * layers, which the library leaves on the page in light mode (0) and lifts in dark.
 */
export const TOKEN_OPACITY_TARGETS: Array<{ token: string, label: string, group: TokenGroup, defaults: { light: number, dark: number }, overlay?: string, lift?: boolean }> = [
  { token: '--ui-bg-overlay', label: 'Overlay', group: 'background', defaults: { light: 0, dark: 10 }, lift: true },
  { token: '--ui-bg-soft', label: 'Soft', group: 'background', defaults: { light: 12, dark: 10 } },
  { token: '--ui-bg-strong', label: 'Strong', group: 'background', defaults: { light: 19, dark: 14 } },
  { token: '--ui-border-default', label: 'Default', group: 'border', defaults: { light: 25, dark: 15 }, overlay: '--ui-overlay-border-default' },
  { token: '--ui-border-strong', label: 'Strong', group: 'border', defaults: { light: 45, dark: 23 }, overlay: '--ui-overlay-border-strong' }
]

/**
 * The tokens the studio used to pin to a shade: the four that are opacities
 * now, and the fills of the floating layers the library no longer has. A
 * stored theme or an older link still carries the reference it wrote, which
 * no slider can show, so sanitizeCSSVariables drops it. Any other value
 * stays, an override of its own. The overlay borders take a shade like any
 * token.
 */
export const RETIRED_SHADE_TOKENS = new Set([
  '--ui-bg-soft',
  '--ui-bg-strong',
  '--ui-border-default',
  '--ui-border-strong',
  '--ui-overlay-bg-soft',
  '--ui-overlay-bg-strong'
])

/** What the old studio wrote for these tokens: a palette reference, or a white or black mix like Mono's borders. */
export const RETIRED_SHADE_VALUE = /^(?:var\(--(?:ui-color|color-custom)-|color-mix\(in oklab, (?:white|black) \d+(?:\.\d+)?%, transparent\)$)/i

/** Whether a token value is one the old studio wrote for a retired token. */
export function isRetiredShade(token: string, value: unknown): boolean {
  return RETIRED_SHADE_TOKENS.has(token) && typeof value === 'string' && RETIRED_SHADE_VALUE.test(value)
}

/**
 * An opacity as the token takes it, shade 400 of `neutral` over transparent,
 * or undefined for junk. With `overlay`, the same opacity as the library
 * mixes it on the surface of the floating layers.
 */
export function opacityRef(value: unknown, overlay = false): string | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined
  const shade = `var(--ui-color-neutral-400) ${Math.min(100, Math.max(0, value))}%`
  return overlay ? `color-mix(in srgb, var(--ui-bg-overlay), ${shade})` : `color-mix(in oklab, ${shade}, transparent)`
}

export const OPACITY_RE = /^color-mix\(in oklab, var\(--ui-color-neutral-400\) (100|\d{1,2}(?:\.\d+)?)%, transparent\)$/
export const OVERLAY_OPACITY_RE = /^color-mix\(in srgb, var\(--ui-bg-overlay\), var\(--ui-color-neutral-400\) (100|\d{1,2}(?:\.\d+)?)%\)$/

/** Parse the color an opacity slider emits back to its percent, or the one it emits for `overlay`. */
export function parseOpacityRef(value?: unknown, overlay = false): number | undefined {
  const match = typeof value === 'string' ? value.match(overlay ? OVERLAY_OPACITY_RE : OPACITY_RE) : null
  return match ? Number(match[1]) : undefined
}

/** A `lift` as the token takes it, shade 400 mixed on the page, opaque like base.css writes it. No lift unsets it so the backdrop and borders keep their recipes. */
export function liftRef(value: unknown): string | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined
  if (value <= 0) return 'initial'
  return `color-mix(in srgb, var(--ui-bg-default), var(--ui-color-neutral-400) ${Math.min(100, Math.max(0, value))}%)`
}

const LIFT_RE = /^color-mix\(in srgb, var\(--ui-bg-default\), var\(--ui-color-neutral-400\) (100|\d{1,2}(?:\.\d+)?)%\)$/

/** The value an opacity target emits for a percent, translucent or lifted. */
export function targetRef(target: { lift?: boolean }, value: unknown): string | undefined {
  return target.lift ? liftRef(value) : opacityRef(value)
}

/** Parse what `targetRef` emits back to its percent. */
export function parseTargetRef(target: { lift?: boolean }, value: unknown): number | undefined {
  if (!target.lift) return parseOpacityRef(value)
  if (value === 'initial') return 0
  const match = typeof value === 'string' ? value.match(LIFT_RE) : null
  return match ? Number(match[1]) : undefined
}

/** Whether a value is the lift a slider emits for its token, the one srgb mix sanitizeCSSVariables lets through. */
export function isLiftRef(token: string, value: unknown): boolean {
  const target = TOKEN_OPACITY_TARGETS.find(target => target.lift && target.token === token)
  return !!target && parseTargetRef(target, value) !== undefined
}

/** The border each overlay border is derived from. */
export const OVERLAY_BORDER_TOKENS: Record<string, string> = Object.fromEntries(TOKEN_OPACITY_TARGETS.filter(target => target.overlay).map(target => [target.overlay!, target.token]))

const BORDER_OVERLAY_TOKENS: Record<string, string> = Object.fromEntries(Object.entries(OVERLAY_BORDER_TOKENS).map(([overlay, border]) => [border, overlay]))

/** Whether a value is an overlay border in the form `withOverlayBorders` derives. */
export function isDerivedOverlayBorder(token: string, value: unknown): boolean {
  return token in OVERLAY_BORDER_TOKENS && parseOpacityRef(value, true) !== undefined
}

/**
 * The variables with each overlay border mixed from its border at the same
 * opacity, next to it. The studio never stores a derived one: it is written
 * from the final border wherever CSS is, the page, the first paint and the
 * export, so they can't disagree. An overlay border of its own, a shade or a
 * literal, stays.
 */
export function withOverlayBorders(vars: Record<string, string>): Record<string, string> {
  const result: Record<string, string> = {}
  for (const [token, value] of Object.entries(vars)) {
    if (isDerivedOverlayBorder(token, value)) continue
    result[token] = value
    const overlay = BORDER_OVERLAY_TOKENS[token]
    const own = overlay !== undefined && vars[overlay] !== undefined && !isDerivedOverlayBorder(overlay, vars[overlay])
    const opacity = overlay && !own ? parseOpacityRef(value) : undefined
    if (opacity !== undefined) result[overlay!] = opacityRef(opacity, true)!
  }
  return result
}

/**
 * A ramp shade reference, or the literal for white/black. Only the 11 standard
 * stops have a `--ui-color-*` indirection, so an in-between stop (what older
 * themes could pin a token to) snaps onto the ladder rather than emitting a
 * variable nothing defines.
 */
function shadeRef(ramp: string, stop: ShadeStop | number): string {
  if (stop === 'white' || stop === 'black') return stop
  return `var(--ui-color-${ramp}-${nearestShade(stop)})`
}

/** The `ui.<component>` override shape the studio and presets both speak. */
interface ComponentFragment {
  slots?: Record<string, string>
  variants?: Record<string, Record<string, Record<string, string>>>
  defaultVariants?: Record<string, string>
}

type Fragments = Record<string, ComponentFragment>

/**
 * The overrides the studio works with, `slots`, `variants` and
 * `defaultVariants`. An AI answer, a stored theme or an old link can still
 * carry `compoundVariants`: dropped where they come in, so the preview and the
 * export stay in that shape.
 */
export function withoutCompoundVariants<T extends Record<string, any> | undefined>(ui: T): T {
  if (!ui) return ui
  return Object.fromEntries(Object.entries(ui).map(([component, override]) => {
    if (!override || typeof override !== 'object' || Array.isArray(override)) return [component, override]
    const { compoundVariants: _, ...rest } = override as Record<string, any>
    return [component, rest]
  })) as T
}

/**
 * Semantic token shades and opacities, the only CSS variables a style still
 * emits. An opacity on the library's own value is left out, so it never
 * reaches an export.
 */
export function styleTokens(style: StyleOptions): { light: Record<string, string>, dark: Record<string, string> } {
  const light: Record<string, string> = {}
  const dark: Record<string, string> = {}

  for (const [token, shade] of Object.entries(style.tokenShades || {})) {
    const target = TOKEN_SHADE_TARGETS.find(target => target.token === token)
    if (target) {
      if (shade.light !== undefined) light[token] = shadeRef(target.ramp, shade.light)
      if (shade.dark !== undefined) dark[token] = shadeRef(target.ramp, shade.dark)
    }
  }

  for (const [token, opacity] of Object.entries(style.tokenOpacities || {})) {
    const target = TOKEN_OPACITY_TARGETS.find(target => target.token === token)
    if (!target) continue
    for (const [mode, vars] of [['light', light], ['dark', dark]] as const) {
      const value = targetRef(target, opacity[mode])
      if (!value || value === targetRef(target, target.defaults[mode])) continue
      vars[token] = value
    }
  }

  return { light, dark }
}

/**
 * The shades and opacities of a style the tables still list. A stored theme
 * or an older link can carry a shade for a token the studio no longer picks,
 * `--ui-bg-soft` before it was an opacity, which nothing emits: dropped, so
 * it can't keep the style dirty or ride into the next save.
 */
export function knownTokens(style: StyleOptions): Pick<StyleOptions, 'tokenShades' | 'tokenOpacities'> {
  const tokenShades = Object.fromEntries(Object.entries(style.tokenShades ?? {})
    .filter(([token, modes]) => modes && typeof modes === 'object' && TOKEN_SHADE_TARGETS.some(target => target.token === token)))
  const tokenOpacities = Object.fromEntries(Object.entries(style.tokenOpacities ?? {})
    .filter(([token, modes]) => modes && typeof modes === 'object' && TOKEN_OPACITY_TARGETS.some(target => target.token === token))
    .map(([token, modes]) => [token, Object.fromEntries((['light', 'dark'] as const).filter(mode => opacityRef(modes[mode]) !== undefined).map(mode => [mode, modes[mode]!]))])
    .filter(([, modes]) => Object.keys(modes as object).length))
  return {
    ...(Object.keys(tokenShades).length ? { tokenShades } : {}),
    ...(Object.keys(tokenOpacities).length ? { tokenOpacities } : {})
  }
}

/** Expand default variant/size/color choices into `ui.<component>` overrides. */
export function styleComponents(style: StyleOptions): Fragments {
  // App-wide defaults, only where the component supports the chosen value.
  const defaults: Fragments = {}
  const variant = style.defaults?.variant
  if (variant && variant !== 'default') {
    for (const [component, supported] of Object.entries(VARIANT_SUPPORT)) {
      if (supported.includes(variant)) {
        defaults[component] = { defaultVariants: { variant } }
      }
    }
  }
  // group refinements replace the app-wide value for the components they cover
  for (const [group, components] of Object.entries(VARIANT_GROUPS)) {
    const groupVariant = style.defaults?.variants?.[group as VariantGroup]
    if (groupVariant && groupVariant !== 'default') {
      for (const component of components) {
        if (VARIANT_SUPPORT[component]?.includes(groupVariant)) {
          defaults[component] = {
            ...defaults[component],
            defaultVariants: { ...defaults[component]?.defaultVariants, variant: groupVariant }
          }
        }
      }
    }
  }

  // Per-group default colors, only on components with a color axis.
  for (const [group, components] of Object.entries(VARIANT_GROUPS)) {
    const groupColor = style.defaults?.colors?.[group as VariantGroup]
    if (groupColor && groupColor !== 'default') {
      for (const component of components) {
        if (COLOR_SUPPORT.includes(component)) {
          defaults[component] = {
            ...defaults[component],
            defaultVariants: { ...(defaults[component] as any)?.defaultVariants, color: groupColor }
          }
        }
      }
    }
  }

  // Size and color go app-wide, through `ui.defaultVariants`: the library
  // gives them to every component whose own default is `md` or `primary`.
  const size = style.defaults?.size
  const color = style.defaults?.color
  const global = {
    ...(size && size !== 'default' && size !== 'md' ? { size } : {}),
    ...(color && color !== 'default' && color !== 'primary' ? { color } : {})
  }
  if (Object.keys(global).length) {
    ;(defaults as Record<string, any>).defaultVariants = global
  }

  return defaults
}

/**
 * Merge two `ui.<component>` override fragments so both take effect: slot
 * and variant class strings concatenate (extra last, winning the merge). A
 * spread would silently drop whichever side loses.
 */
export function mergeComponentOverrides(
  base: Record<string, any> | undefined,
  extra: Record<string, any> | undefined
): Record<string, any> | undefined {
  if (!base || !Object.keys(base).length) return extra
  if (!extra || !Object.keys(extra).length) return base

  const result: Record<string, any> = {}
  for (const key of new Set([...Object.keys(base), ...Object.keys(extra)])) {
    const a = base[key]
    const b = extra[key]
    if (a === undefined) {
      result[key] = b
    } else if (b === undefined) {
      result[key] = a
    } else if (key === 'defaultVariants') {
      // variant NAMES, not class strings, later value replaces per key
      result[key] = { ...a, ...b }
    } else if (typeof a === 'string' && typeof b === 'string') {
      result[key] = `${a} ${b}`
    } else if (typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
      result[key] = mergeComponentOverrides(a, b)
    } else {
      result[key] = b
    }
  }
  return result
}

/** Merge two whole `ui` records component-wise. */
export function mergeUi(
  base: Record<string, any> | undefined,
  extra: Record<string, any> | undefined
): Record<string, any> {
  const result: Record<string, any> = {}
  for (const key of new Set([...Object.keys(base || {}), ...Object.keys(extra || {})])) {
    // the app-wide `defaultVariants` holds variant names, later value wins per key
    const merged = key === 'defaultVariants'
      ? { ...base?.[key], ...extra?.[key] }
      : mergeComponentOverrides(base?.[key], extra?.[key])
    if (merged && Object.keys(merged).length) result[key] = merged
  }
  return result
}

/**
 * Nothing set that changes rendering: every defaults leaf absent or the
 * stock `'default'` sentinel the pickers store, and no shade pinned. The
 * containers themselves don't count, a bag holding only sentinels is stock.
 */
export function isDefaultStyle(style: StyleOptions = {}): boolean {
  const set = (value?: string) => !!value && value !== 'default'
  const defaults = style.defaults ?? {}
  return !set(defaults.variant) && !set(defaults.size) && !set(defaults.color)
    && !Object.values(defaults.variants ?? {}).some(set)
    && !Object.values(defaults.colors ?? {}).some(set)
    && !Object.values(style.tokenShades ?? {}).some(modes => modes && Object.keys(modes).length)
    && !Object.values(style.tokenOpacities ?? {}).some(modes => modes && Object.keys(modes).length)
}

/* ------------------------------------------------------ library defaults -- */

/**
 * The semantic token defaults as @nuxt/ui ships them (src/runtime/css/base.css),
 * written out from TOKEN_SHADE_TARGETS and TOKEN_OPACITY_TARGETS so the values
 * live in one table each. Exports diff against THESE, not the docs site's
 * diverging baseline, an exported theme must reproduce the preview on a stock
 * library install.
 */
export const LIBRARY_TOKEN_DEFAULTS: Record<'light' | 'dark', Record<string, string>> = Object.fromEntries((['light', 'dark'] as const).map(mode => [mode, {
  ...Object.fromEntries(TOKEN_SHADE_TARGETS.filter(target => !target.follows).map(target => [target.token, shadeRef(target.ramp, target.defaults[mode])])),
  // A lift of 0 is the library leaving the token unset, on the page
  ...Object.fromEntries(TOKEN_OPACITY_TARGETS.flatMap(target => [
    ...(target.lift && !target.defaults[mode] ? [] : [[target.token, targetRef(target, target.defaults[mode])!]]),
    ...(target.overlay ? [[target.overlay, opacityRef(target.defaults[mode], true)!]] : [])
  ]))
}])) as Record<'light' | 'dark', Record<string, string>>

/** The shade a token rests on per mode, for what restates a library default. */
export function tokenShadeDefaults(token: string): { light: ShadeStop, dark: ShadeStop } {
  return TOKEN_SHADE_TARGETS.find(target => target.token === token)!.defaults
}

// Standard stops ride the `--ui-color-<alias>-<shade>` indirection; midpoints
// have none (the runtime colours plugin only generates the 11 standard stops)
// so they emit against `--color-custom-<alias>-<stop>` instead. One
// alternation parses both forms with the ramp in the same capture position.
const UI_COLOR_RE = /^var\(--(?:ui-color|color-custom)-([a-z]+)-(\d{2,3})\)$/

/**
 * Parse a shade reference the studio emits (either form) to `{ alias, shade }`.
 * Callers apply their own ownership check, a foreign-ramp ref is parsed but
 * not adopted.
 */
export function parseUiColorRef(value?: string): { alias: string, shade: number } | undefined {
  const match = value?.match(UI_COLOR_RE)
  return match ? { alias: match[1]!, shade: Number(match[2]) } : undefined
}

export function resolveAlias(doc: ThemeDoc, alias: ColorAlias): string {
  return doc.colors?.[alias] || DEFAULT_COLORS[alias]
}

/** Color of a palette shade: custom palette first, then its base, then tailwind. */
export function resolveShade(doc: ThemeDoc, palette: string, shade: Shade): string | undefined {
  const custom = doc.palettes?.[palette]
  if (custom) {
    return custom.shades[shade]
  }
  const tailwind = (colors as Record<string, unknown>)[palette]
  if (tailwind && typeof tailwind === 'object') {
    return (tailwind as Record<string, string>)[shade]
  }
  return undefined
}

/* -------------------------------------------------------------- defaults -- */

/** A document with no overrides means "stock Nuxt UI". */
export function isDefaultTheme(doc: ThemeDoc): boolean {
  return !doc.palettes && !doc.colors && !doc.tokens
    && doc.radius === undefined && doc.fontSize === undefined
    && !doc.font?.sans && !doc.font?.heading && !doc.font?.mono && !doc.font?.weights
    && !doc.font?.uppercase && !doc.font?.italic
    && doc.font?.letterSpacing === undefined && doc.font?.lineHeight === undefined
    && !doc.icons && !doc.components
    && !Object.keys(normalizeExtras(doc)).length
    && isDefaultStyle(doc.style)
}

/**
 * A doc as `applyThemeSettings` input. Lives here rather than beside the
 * exporters: it is on the hot apply path, and serialize.ts pulls json5, which
 * only the export half needs.
 */
export function docToSettings(doc: ThemeDoc): Record<string, any> {
  const settings: Record<string, any> = {}

  for (const [alias, palette] of Object.entries(doc.colors || {})) {
    settings[alias] = palette
  }

  if (doc.radius !== undefined) settings.radius = doc.radius
  if (doc.fontSize !== undefined) settings.fontSize = doc.fontSize
  if (doc.font?.sans) settings.fontSans = doc.font.sans
  if (doc.font?.heading) settings.fontHeading = doc.font.heading
  if (doc.font?.mono) settings.fontMono = doc.font.mono
  if (doc.font?.weights) settings.fontWeights = doc.font.weights
  if (doc.font?.uppercase || doc.font?.italic || doc.font?.letterSpacing !== undefined || doc.font?.lineHeight !== undefined) {
    settings.fontBody = { uppercase: doc.font.uppercase, italic: doc.font.italic, letterSpacing: doc.font.letterSpacing, lineHeight: doc.font.lineHeight }
  }
  if (doc.icons) settings.icons = doc.icons
  if (doc.layout) settings.layout = doc.layout
  if (doc.charts) settings.charts = doc.charts

  if (doc.palettes) {
    settings.customColors = Object.fromEntries(
      Object.entries(doc.palettes).map(([name, palette]) => [name, palette.shades])
    )
  }

  // Token overrides plus the style treatment's color variables.
  const style = doc.style ? styleTokens(doc.style) : { light: {}, dark: {} }
  const light = { ...style.light, ...doc.tokens?.light }
  const dark = { ...style.dark, ...doc.tokens?.dark }
  if (Object.keys(light).length || Object.keys(dark).length) {
    settings.cssVariables = {
      ...(Object.keys(light).length ? { light } : {}),
      ...(Object.keys(dark).length ? { dark } : {})
    }
  }

  // Only explicit components ride the settings channel, the style expansion
  // goes through the dedicated style-ui channel (applyDoc).
  if (doc.components && Object.keys(doc.components).length) {
    settings.ui = doc.components
  }

  return settings
}
