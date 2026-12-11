/**
 * The theme's wire format: `generateCSS`/`generateConfig` emit the minimal
 * `main.css` + `app.config.ts` pair for a doc, `main.ts` with Vue, plus
 * `generateViteConfig` for a Vue icon set. `explicit` writes the headline
 * settings (`primary`, `neutral`, the body font) even at their defaults, for
 * a pane that shows the theme rather than a diff to paste. `name` writes the
 * CSS as a theme for `data-theme="<name>"`, to add after the page's own.
 */
export interface SerializeOptions {
  explicit?: boolean
  name?: string
}

/** A theme name the colors plugin takes: lowercase words joined by dashes, and not a color mode. */
export function isThemeName(name: string): boolean {
  return /^[a-z][a-z\d]*(?:-[a-z\d]+)*$/.test(name) && name !== 'light' && name !== 'dark'
}
import type { ThemeDoc } from './types'
import {
  DEFAULT_COLORS,
  THEME_DEFAULTS,
  LIBRARY_TOKEN_DEFAULTS,
  TOKEN_SHADE_TARGETS,
  tokenShadeDefaults,
  styleComponents,
  styleTokens,
  withOverlayBorders,
  mergeUi
} from './types'
import { buildExtras, EXTRAS_TABLES } from './extras'
import json5 from 'json5'
import { themeIcons } from '../icons'
import { presets } from './presets'

/* ======================================================== emit (export) == */

/** A palette one of the presets ships, with the preset's own shades. */
function isPresetPalette(key: string, shades: Record<string, string>): boolean {
  return presets.some(({ doc }) => {
    const own: Record<string, string> | undefined = doc.palettes?.[key]?.shades
    return !!own && Object.keys(own).length === Object.keys(shades).length
      && Object.entries(own).every(([shade, value]) => shades[shade] === value)
  })
}

/** Generate the minimal `main.css`, the doc only holds overrides, so everything present is emitted. */
export function generateCSS(doc: ThemeDoc, framework: string = 'nuxt', { explicit = false, name }: SerializeOptions = {}): string {
  // A theme is added to a page that already has its own colors, so it holds
  // every setting the page could have changed: a color, the radius or a font
  // left out would show the page's.
  const theme = name ? `[data-theme='${name}']` : undefined
  if (theme) {
    explicit = true
  }

  const lines = theme
    ? ['/*', `  @import "./${name}.css"; in your main.css,`, `  then add data-theme="${name}" to any element.`, '*/']
    : ['@import "tailwindcss";', '@import "@nuxt/ui";']

  // Palettes are global. A preset's own ones have unique names and fixed
  // shades, so two themes share them as they are. Any other palette, a color
  // picked by hand (`custom-primary`) or one a link brought in, could hold
  // other shades under a name the page uses, so it takes the theme's name:
  // `forest-primary`, or `forest-<palette>`, one name each.
  const renames = new Map<string, string>()
  if (theme) {
    const owned = Object.entries(doc.palettes || {})
    const kept = new Set(owned.filter(([key, { shades }]) => isPresetPalette(key, shades)).map(([key]) => key))
    const taken = new Set(kept)
    for (const [key] of owned) {
      if (kept.has(key)) continue
      // `custom-primary` in a theme named `custom` would keep its name and
      // overwrite the page's shades
      const short = `${name}-${key.replace(/^custom-/, '')}`
      const base = short === key ? `${name}-${key}` : short
      let next = base
      for (let i = 2; taken.has(next); i++) next = `${base}-${i}`
      taken.add(next)
      renames.set(key, next)
    }
  }
  const palette = (value: string) => renames.get(value) ?? value
  // Token values that read a renamed palette read the new name
  const renamed = Object.keys(doc.palettes || {}).filter(key => palette(key) !== key)
  const repoint = (tokens: Record<string, string>) => {
    if (!renamed.length) return tokens
    const re = new RegExp(`(?<![\\w-])--color-(${renamed.map(key => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})-(\\d+)(?![\\w-])`, 'g')
    return Object.fromEntries(Object.entries(tokens).map(([key, value]) => [key, String(value).replace(re, (_, key: string, shade: string) => `--color-${palette(key)}-${shade}`)]))
  }

  // Semantic token shades behind the style choices.
  const style = styleTokens(doc.style || {})
  // The control scale, the page sizes, the states, the roles and the charts,
  // only what differs from the library
  const extras = buildExtras(doc, EXTRAS_TABLES, px => `--spacing(${px / 4})`)
  // Style expansion, chart series and explicit token overrides merge, explicit
  // last like the page's own style tags, and so a round-tripped doc collapses
  // instead of printing every variable twice.
  const light: Record<string, string> = repoint(withOverlayBorders({ ...style.light, ...extras.light, ...doc.tokens?.light }))
  const dark: Record<string, string> = repoint(withOverlayBorders({ ...style.dark, ...extras.dark, ...doc.tokens?.dark }))

  // An alias pinned to other shades of its own palette goes on its plugin line,
  // `primary: neutral 900 200`, instead of a variable
  const aliasShades: Record<string, string> = {}
  for (const alias of Object.keys(DEFAULT_COLORS)) {
    const token = `--ui-${alias}`
    const shadeOf = (value?: string) => value === 'black' || value === 'white' ? value : value?.match(new RegExp(`^var\\(--ui-color-${alias}-(\\d+)\\)$`))?.[1]
    const lightShade = shadeOf(light[token])
    const darkShade = shadeOf(dark[token])
    if ((!lightShade && !darkShade) || (light[token] && !lightShade) || (dark[token] && !darkShade)) continue
    // A mode left unset keeps the alias's default shade
    const defaults = tokenShadeDefaults(token)
    const shades = [lightShade ?? String(defaults.light), darkShade ?? String(defaults.dark)]
    aliasShades[alias] = shades.join(' ')
    Reflect.deleteProperty(light, token)
    Reflect.deleteProperty(dark, token)
  }

  // Only the aliases that differ from the defaults, plus `primary` and `neutral`
  // when `explicit`, the two a theme is read by
  const colorEntries = Object.entries(doc.colors || {}).filter(([key, value]) => value !== DEFAULT_COLORS[key as keyof typeof DEFAULT_COLORS])
  const changed = Object.fromEntries(colorEntries)
  const colorAliases = Object.fromEntries(Object.entries({ ...DEFAULT_COLORS, ...changed })
    .filter(([key]) => theme || key in changed || key in aliasShades || (explicit && (key === 'primary' || key === 'neutral')))
    .map(([key, value]) => [key, aliasShades[key] ? `${palette(value)} ${aliasShades[key]}` : palette(value)]))

  // Before the plugin that reads them: Tailwind CSS collects `@theme` first
  // anyway, but a reader goes top to bottom
  const colorLines: string[] = []
  for (const [key, { shades }] of Object.entries(doc.palettes || {})) {
    for (const [shade, color] of Object.entries(shades)) {
      colorLines.push(`  --color-${palette(key)}-${shade}: ${color};`)
    }
  }
  if (theme && colorLines.length) {
    lines.push('', '@theme static {', ...colorLines, '}')
  }

  if (theme) {
    lines.push('', '@plugin "@nuxt/ui/colors" {', `  name: ${name};`, ...Object.entries(colorAliases).map(([key, value]) => `  ${key}: ${value};`), '}')
  } else if (Object.keys(colorAliases).length) {
    lines.push('', '@plugin "@nuxt/ui/colors" {', ...Object.entries(colorAliases).map(([key, value]) => `  ${key}: ${value};`), '}')
  }

  // Nuxt resolves the `--font-*` variables below through @nuxt/fonts and
  // self-hosts the faces, so an import there would load each one twice. The
  // Vite plugin ships no fonts integration, so that export fetches them from
  // Google. The families are not the doc's verbatim: `--font-sans` is only
  // named when it differs from the default or the export is explicit, while
  // the heading and mono stacks are emitted whatever they are, so the default
  // face still needs importing when it is one of those.
  if (framework === 'vue') {
    const sans = doc.font?.sans ?? THEME_DEFAULTS.font
    const families = [...new Set([
      explicit || sans !== THEME_DEFAULTS.font ? sans : undefined,
      doc.font?.heading,
      doc.font?.mono
    ].filter((name): name is string => !!name))]
    const imports = families.map(family => `@import url("https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@300;400;500;600;700;800&display=swap");`)
    // An `@import` after any other rule is dropped, so a theme file puts them
    // right after its header comment, above its `@theme` and `@plugin`
    if (theme && imports.length) {
      lines.splice(4, 0, '', ...imports)
    } else {
      lines.push(...imports)
    }
  }

  const themeLines: string[] = []
  if (explicit || (doc.font?.sans && doc.font.sans !== THEME_DEFAULTS.font)) {
    themeLines.push(`  --font-sans: '${doc.font?.sans ?? THEME_DEFAULTS.font}', sans-serif;`)
  }
  // In a theme the heading falls back to the theme's body font, not the page's heading
  if (doc.font?.heading) themeLines.push(`  --font-heading: '${doc.font.heading}', var(--font-sans);`)
  else if (theme) themeLines.push('  --font-heading: var(--font-sans);')
  if (doc.font?.mono) themeLines.push(`  --font-mono: '${doc.font.mono}', monospace;`)
  // Tailwind CSS's stack, so the theme's code doesn't take the page's mono font
  else if (theme) themeLines.push(`  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;`)
  if (themeLines.length && !theme) {
    lines.push('', '@theme {', ...themeLines, '}')
  }

  if (colorLines.length && !theme) {
    lines.push('', '@theme static {', ...colorLines, '}')
  }

  // `rem` reads the root, so the text size can only change for the whole page
  const htmlLines = !theme && doc.fontSize !== undefined && doc.fontSize !== THEME_DEFAULTS.fontSize ? [`  font-size: ${doc.fontSize}px;`] : []

  // Case, tracking and leading are inherited properties with no Nuxt UI
  // variable. These element rules ride `@layer base`: unlayered CSS outranks
  // every layer, so a bare rule here would beat the utilities too and
  // `<body class="tracking-tight">` could not override the tracking. In base
  // they still beat preflight (same layer, later source order) while
  // utilities keep winning.
  // A theme states the defaults too, or it would inherit the page's
  const bodyLines: string[] = []
  if (theme) {
    // The element takes its fonts again, like `body` does. `@layer base`, so
    // a utility like `font-mono` on it still wins.
    bodyLines.push('  font-family: var(--font-sans);', '  font-weight: var(--ui-font-weight-body, normal);')
  }
  if (doc.font?.uppercase) bodyLines.push('  text-transform: uppercase;')
  else if (theme) bodyLines.push('  text-transform: none;')
  if (doc.font?.italic) bodyLines.push('  font-style: italic;')
  else if (theme) bodyLines.push('  font-style: normal;')
  if (doc.font?.letterSpacing !== undefined) bodyLines.push(`  letter-spacing: ${doc.font.letterSpacing}em;`)
  else if (theme) bodyLines.push('  letter-spacing: normal;')
  if (doc.font?.lineHeight !== undefined) bodyLines.push(`  line-height: ${doc.font.lineHeight};`)
  else if (theme) bodyLines.push('  line-height: 1.5;')

  const rootLines: string[] = theme ? [...themeLines] : []
  // `initial` drops a weight the page set, so the library's own steps apply
  if (doc.font?.weights?.body !== undefined) rootLines.push(`  --ui-font-weight-body: ${doc.font.weights.body};`)
  else if (theme) rootLines.push('  --ui-font-weight-body: initial;')
  if (doc.font?.weights?.heading !== undefined) rootLines.push(`  --ui-font-weight-heading: ${doc.font.weights.heading};`)
  else if (theme) rootLines.push('  --ui-font-weight-heading: initial;')
  if (doc.radius !== undefined && (theme || doc.radius !== THEME_DEFAULTS.radius)) rootLines.push(`  --ui-radius: ${doc.radius}rem;`)
  else if (theme) rootLines.push(`  --ui-radius: ${THEME_DEFAULTS.radius}rem;`)
  rootLines.push(...Object.entries(extras.root).map(([key, value]) => `  ${key}: ${value};`))
  const smLines = Object.entries(extras.sm).map(([key, value]) => `    ${key}: ${value};`)
  if (smLines.length) {
    rootLines.push(...(rootLines.length ? [''] : []), '  @variant sm {', ...smLines, '  }')
  }
  // `:root, .light` matches `<html class="dark">` too and lands after the
  // library's dark rule, so a light-only override would win in dark mode. A theme's
  // `[data-theme]` rule outranks the library's dark one the same way. Restate
  // the library's dark value so the dark rule wins it back, or `initial` for a
  // token the library leaves unset, like a color's text.
  for (const [key, value] of Object.entries(light)) {
    if (key in dark) continue
    const fallback = LIBRARY_TOKEN_DEFAULTS.dark[key] ?? (TOKEN_SHADE_TARGETS.some(target => target.token === key && target.follows) ? 'initial' : undefined)
    if (fallback && fallback !== value) {
      dark[key] = fallback
    }
  }

  const declarations = (tokens: Record<string, string>) => Object.entries(tokens).map(([key, val]) => `  ${key}: ${val};`)
  const join = (blocks: string[][]) => blocks.filter(block => block.length).flatMap((block, i) => i ? ['', ...block] : block)
  const indent = (block: string[]) => block.map(line => line ? `  ${line}` : line)
  const darkLines = declarations(dark)

  if (theme) {
    // The element's own styles ride `@layer base`, so a utility on it still
    // wins. The variables stay unlayered like the page's, so an override like
    // a gray alias's role beats the roles the plugin writes. Their dark
    // shades follow the app's `dark` variant.
    lines.push('', '@layer base {', `  ${theme} {`, ...indent(bodyLines), '  }', '}')
    const variables = join([rootLines, declarations(light), darkLines.length ? ['  @variant dark {', ...indent(darkLines), '  }'] : []])
    if (variables.length) {
      lines.push('', `${theme} {`, ...variables, '}')
    }
  } else {
    // The element rules ride `@layer base` so utilities keep winning. The
    // variables stay unlayered, after the plugin's own rules, so an override
    // like a gray alias's role still beats the roles the plugin writes.
    const elements = join([
      htmlLines.length ? ['html {', ...htmlLines, '}'] : [],
      bodyLines.length ? ['body {', ...bodyLines, '}'] : []
    ])
    if (elements.length) {
      lines.push('', '@layer base {', ...indent(elements), '}')
    }
    if (rootLines.length) {
      lines.push('', ':root {', ...rootLines, '}')
    }
    // `.light` too, so a light part of a dark page takes them back
    if (Object.keys(light).length) {
      lines.push('', ':root, .light {', ...declarations(light), '}')
    }
    if (darkLines.length) {
      lines.push('', '.dark {', ...darkLines, '}')
    }
  }

  return lines.join('\n')
}

/** Serialize to JS object-literal source, like the docs' code panes do. */
function toObjectSource(value: Record<string, any>): string {
  return json5.stringify(value, { space: 2, quote: '\'' }).replace(/,([ \t\n]+[}\]])/g, '$1')
}

/** Indent every line of `source` after the first by `indent`. */
function indentTail(source: string, indent: string): string {
  return source.split('\n').map((line, i) => i === 0 ? line : indent + line).join('\n')
}

/** The icon set of a doc, `undefined` when the theme keeps the default one. */
function iconSet(doc: ThemeDoc): Record<string, string> | undefined {
  if (!doc.icons || doc.icons === THEME_DEFAULTS.icons || !Object.hasOwn(themeIcons, doc.icons)) {
    return undefined
  }
  return themeIcons[doc.icons as keyof typeof themeIcons]
}

/**
 * The `app.config.ts` side of the export, `main.ts` with Vue: the component
 * overrides under `ui`, in the shape of the theme. With Nuxt the icon set goes
 * here too, with Vue it goes to `generateViteConfig`, which bundles it.
 */
export function generateConfig(doc: ThemeDoc, framework: string = 'nuxt', _options: SerializeOptions = {}): string {
  // Explicit components merge INTO the style expansion (classes concatenate,
  // explicit last), a spread would drop one side wholesale.
  const ui: Record<string, any> = { ...mergeUi(doc.style ? styleComponents(doc.style) : undefined, doc.components) }

  // the whole entry file of the Vue installation guide, so a download runs as is
  if (framework === 'vue') {
    const options = Object.keys(ui).length ? `, ${toObjectSource({ ui })}` : ''
    return [
      'import \'./assets/css/main.css\'',
      '',
      'import { createApp } from \'vue\'',
      'import { createRouter, createWebHistory } from \'vue-router\'',
      'import ui from \'@nuxt/ui/vue-plugin\'',
      'import App from \'./App.vue\'',
      '',
      'const app = createApp(App)',
      '',
      'const router = createRouter({',
      '  routes: [],',
      '  history: createWebHistory()',
      '})',
      '',
      'app.use(router)',
      `app.use(ui${options})`,
      '',
      'app.mount(\'#app\')'
    ].join('\n')
  }

  // last, so the component overrides lead the file
  const icons = iconSet(doc)
  if (icons) {
    ui.icons = icons
  }

  return `export default defineAppConfig(${toObjectSource(Object.keys(ui).length ? { ui } : {})})`
}

/** The Vue icons, in the `icons` option of the `vite.config.ts` that bundles them. Empty with Nuxt or the default icons. */
export function generateViteConfig(doc: ThemeDoc, framework: string = 'nuxt'): string {
  const icons = iconSet(doc)
  if (framework !== 'vue' || !icons) {
    return ''
  }

  return [
    'import { defineConfig } from \'vite\'',
    'import vue from \'@vitejs/plugin-vue\'',
    'import ui from \'@nuxt/ui/vite\'',
    '',
    'export default defineConfig({',
    '  plugins: [',
    '    vue(),',
    `    ui(${indentTail(toObjectSource({ icons }), '    ')})`,
    '  ]',
    '})'
  ].join('\n')
}
