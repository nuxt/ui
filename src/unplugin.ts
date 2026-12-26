import { fileURLToPath, pathToFileURL } from 'node:url'

import { normalize } from 'pathe'
import type { UnpluginOptions } from 'unplugin'
import { createUnplugin } from 'unplugin'
import type { Options as AutoImportOptions } from 'unplugin-auto-import/types'
import type { Options as ComponentsOptions } from 'unplugin-vue-components/types'
import { defu } from 'defu'
import tailwind from '@tailwindcss/vite'
import type { ModuleOptions as NuxtIconModuleOptions, RuntimeOptions } from '@nuxt/icon'

import type * as ui from '#build/ui'

import { defaultOptions, getDefaultConfig } from './utils/defaults'
import type { ModuleOptions } from './module'
import type icons from './runtime/theme/icons'

import TemplatePlugin from './plugins/templates'
import PluginsPlugin from './plugins/plugins'
import AppConfigPlugin from './plugins/app-config'
import ComponentImportPlugin from './plugins/components'
import NuxtEnvironmentPlugin from './plugins/nuxt-environment'
import AutoImportPlugin from './plugins/auto-import'
import IconsPlugin from './plugins/icons'
import OptionalDepsPlugin from './plugins/optional-deps'
import ColorsPlugin from './plugins/colors'

import type { TVConfig, TVMergeConfig } from './runtime/types/tv'
import type { CustomThemes, ThemeDefaultVariants } from './runtime/types/theme'

type AppConfigUI = {
  icons?: Partial<typeof icons>
  tv?: TVMergeConfig
  defaultVariants?: ThemeDefaultVariants
  unstyled?: boolean
} & TVConfig<typeof ui & CustomThemes>

export interface NuxtUIOptions extends Omit<ModuleOptions, 'fonts' | 'colorMode' | 'eslint'> {
  /** Whether to generate declaration files for auto-imported components and composables, and `ui.d.ts` for the colors you add. */
  dts?: boolean
  /**
   * The icons components use, like `close` or `chevronDown`, bundled at build time. The rest
   * of the theme goes to the Vue plugin: `app.use(ui, { ui })`.
   * @see https://ui.nuxt.com/docs/getting-started/integrations/icons/vue#theme
   */
  icons?: AppConfigUI['icons']
  /**
   * Default props for the `Icon` component, plus build-time icon bundling through
   * `clientBundle`, which mirrors [`@nuxt/icon`'s option](https://github.com/nuxt/icon#client-bundle)
   * (`icons`, `scan`, `sizeLimitKb`). Bundling is enabled by default for Nuxt UI's own icons
   * (when their collection is installed); set `clientBundle: false` to opt out.
   * @see https://ui.nuxt.com/docs/getting-started/integrations/icons/vue#collections
   */
  icon?: Partial<Pick<RuntimeOptions, 'customize' | 'size' | 'mode'>> & {
    // `includeCustomCollections` is omitted: the Vue build has no custom-collections feature.
    clientBundle?: false | Omit<NonNullable<NuxtIconModuleOptions['clientBundle']>, 'includeCustomCollections'>
  }
  /**
   * Enable or disable `@vueuse/core` color-mode integration
   * @defaultValue `true`
   * @see https://ui.nuxt.com/docs/getting-started/installation/vue#colormode
   */
  colorMode?: boolean
  /**
   * Override options for `unplugin-auto-import`, or `false` to disable composable auto-imports
   * @see https://ui.nuxt.com/docs/getting-started/installation/vue#autoimport
   */
  autoImport?: false | Partial<AutoImportOptions>
  /**
   * Override options for `unplugin-vue-components`, or `false` to disable component auto-imports
   * @see https://ui.nuxt.com/docs/getting-started/installation/vue#components
   */
  components?: false | Partial<ComponentsOptions>
  /**
   * Router integration mode
   * - `true` (default): Use vue-router integration
   * - `false`: Disable routing, use anchor tags
   * - `'inertia'`: Use Inertia.js compatibility layer
   * @defaultValue `true`
   * @see https://ui.nuxt.com/docs/getting-started/installation/vue#router
   */
  router?: boolean | 'inertia'
  /**
   * Root directory where the `.nuxt-ui` directory (`#build/ui.css` and `#build/ui/*`) is created.
   * Useful for setups like `electron-vite` where `config.root` points to a sub-directory
   * (e.g. `src/renderer`).
   * @defaultValue `config.root`
   * @see https://ui.nuxt.com/docs/getting-started/installation/vue#root
   */
  root?: string
}

/** The options of the Vue plugin, `app.use(ui, options)`. */
export interface NuxtUIPluginOptions {
  /**
   * The theme of your app, the Vue equivalent of the `ui` key in Nuxt's `app.config.ts`.
   * The icons go to the `icons` option of the Vite plugin, which bundles them.
   * @see https://ui.nuxt.com/docs/getting-started/theme/components
   */
  ui?: Omit<AppConfigUI, 'icons'> & { icons?: never }
  /**
   * Custom navigation for links, with `router: false` in the Vite plugin.
   * @see https://ui.nuxt.com/docs/getting-started/installation/vue#router
   */
  router?: (event: MouseEvent, context: { href: string, external: boolean, target?: string | null }) => void
}

export const runtimeDir = normalize(fileURLToPath(new URL('./runtime', import.meta.url)))
// `resolvePathSync` needs a relative id and a file url: an absolute Windows path like `D:/...` is parsed as a `d:` url scheme
export const runtimeUrl = pathToFileURL(`${runtimeDir}/`).href

export const NuxtUIPlugin = createUnplugin<NuxtUIOptions | undefined>((_options = {}, meta) => {
  const options = defu(_options, { fonts: false }, defaultOptions) as NuxtUIOptions & typeof defaultOptions
  const isUno = options.css === 'unocss'
  if (isUno && meta.framework !== 'vite') {
    throw new Error('[@nuxt/ui] `css: \'unocss\'` only works with Vite, through `@nuxt/ui/vite`.')
  }
  if (isUno) {
    // UnoCSS reads the modules a build loads, so only the components in use reach the CSS
    options.componentDetection = false
    options.tailwindPrefix = undefined
  }

  // `clientBundle` is a build-time concern, so keep it out of the runtime app config.
  const { clientBundle, ...icon } = options.icon || {}
  // The rest of the `ui` config reaches the app through `app.use(ui, { ui })`.
  const appConfig = defu({ ui: { icons: options.icons }, colorMode: options.colorMode, icon }, { ui: getDefaultConfig(options.tailwindPrefix) })

  return [
    NuxtEnvironmentPlugin(options),
    OptionalDepsPlugin(runtimeDir),
    ComponentImportPlugin(options, meta),
    AutoImportPlugin(options, meta),
    // `@nuxt/ui/vite` adds the UnoCSS one
    ...isUno ? [] : [tailwind()],
    IconsPlugin(options, appConfig),
    PluginsPlugin(options),
    TemplatePlugin(options, appConfig, runtimeDir),
    ColorsPlugin(options),
    AppConfigPlugin(options, appConfig),
    <UnpluginOptions>{
      name: 'nuxt:ui:plugins-duplication-detection',
      vite: {
        configResolved(config) {
          const plugins = config.plugins || []

          if (options.autoImport !== false && plugins.filter(i => i.name === 'unplugin-auto-import').length > 1) {
            throw new Error('[Nuxt UI] Multiple instances of `unplugin-auto-import` detected. Nuxt UI includes `unplugin-auto-import` already, and you can configure it using `autoImport` option in Nuxt UI module options.')
          }
          if (options.components !== false && plugins.filter(i => i.name === 'unplugin-vue-components').length > 1) {
            throw new Error('[Nuxt UI] Multiple instances of `unplugin-vue-components` detected. Nuxt UI includes `unplugin-vue-components` already, and you can configure it using `components` option in Nuxt UI module options.')
          }
        }
      }
    }
  ].flat(1) as UnpluginOptions[]
})
