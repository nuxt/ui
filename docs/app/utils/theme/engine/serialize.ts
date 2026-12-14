/**
 * The `app.config.ts` and `vite.config.ts` halves of the export. The CSS half,
 * `generateCSS`, lives in the package, where the dev theme editor writes it too.
 */
import type { ThemeDoc } from './types'
import type { SerializeOptions } from '../../../../../src/utils/theme-editor/css'
import { generateCSS as generatePackageCSS } from '../../../../../src/utils/theme-editor/css'
import {
  THEME_DEFAULTS,
  styleComponents,
  mergeUi
} from './types'
import json5 from 'json5'
import { themeIcons } from '../icons'
import { presets } from './presets'

export type { SerializeOptions }
export { isThemeName } from '../../../../../src/utils/theme-editor/css'

/** A palette one of the presets ships, with the preset's own shades. */
function isPresetPalette(key: string, shades: Record<string, string>): boolean {
  return presets.some(({ doc }) => {
    const own: Record<string, string> | undefined = doc.palettes?.[key]?.shades
    return !!own && Object.keys(own).length === Object.keys(shades).length
      && Object.entries(own).every(([shade, value]) => shades[shade] === value)
  })
}

/** The minimal `main.css`, a theme keeping the presets' palettes under their own names. */
export function generateCSS(doc: ThemeDoc, framework: string = 'nuxt', options: SerializeOptions = {}): string {
  return generatePackageCSS(doc, framework, { keepPalette: isPresetPalette, ...options })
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
