import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { join, relative } from 'pathe'
import { defu } from 'defu'
import { createResolver, defineNuxtModule, addComponentsDir, addImports, addImportsDir, addPluginTemplate, addBuildPlugin, findPath, getLayerDirectories, hasNuxtModule, logger, resolvePath, tryResolveModule, directoryToURL } from '@nuxt/kit'
import { IconUsageScanner } from '@nuxt/icon/utils'
import { createUnplugin } from 'unplugin'
import type { HookResult, ModuleDependencies } from '@nuxt/schema'
import type { NuxtUIESLintOptions } from './utils/eslint'
import { addTemplates } from './templates'
import { publicComposables } from './imports'
import { defaultOptions, getDefaultConfig } from './utils/defaults'
import { getClientBundleIcons } from './utils/icons'
import { generateI18nPlugin, getLocaleKeys } from './utils/locales'
import { genTemporalInstall, getTemporalShim } from './utils/temporal'
import type { I18nLocale } from './utils/locales'
import { findTailwindPrefix } from './utils/tailwind'
import OptionalDepsPlugin from './plugins/optional-deps'
import { name, version } from '../package.json'

export type * from './runtime/types'

export interface ModuleOptions {
  /**
   * Prefix for components
   * @defaultValue `U`
   * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#prefix
   */
  prefix?: string

  /**
   * Enable or disable `@nuxt/fonts` module
   * @defaultValue `true`
   * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#fonts
   */
  fonts?: boolean

  /**
   * Enable or disable `@nuxtjs/color-mode` module
   * @defaultValue `true`
   * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#colormode
   */
  colorMode?: boolean

  /**
   * The prefix of your Tailwind CSS import, `@import "tailwindcss" prefix(tw)`,
   * so components prefix their classes the same way
   * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#tailwindprefix
   * @example 'tw'
   */
  tailwindPrefix?: string

  /**
   * Force the import of prose components even if `@nuxtjs/mdc` or `@nuxt/content` are not installed
   * Set to `false` to skip them even when one of these modules is installed
   * @defaultValue undefined
   * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#prose
   */
  prose?: boolean

  /**
   * Force the import of content & prose components (unless `prose` is `false`) even if `@nuxt/content` is not installed
   * @defaultValue false
   * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#content
   */
  content?: boolean

  /**
   * Add the `@nuxt/ui/eslint` config to the one `@nuxt/eslint` generates, with
   * your stylesheet as its entry point. On when `@nuxt/eslint` and
   * `eslint-plugin-better-tailwindcss` are both installed, `false` turns it off.
   * @defaultValue undefined
   * @see https://ui.nuxt.com/docs/getting-started/integrations/eslint/nuxt
   */
  eslint?: boolean | Partial<NuxtUIESLintOptions>

  /**
   * Only generate the theme CSS of the components your app uses, found by
   * scanning its source and Markdown content
   * - `true`: detect them
   * - `string[]`: detect them and always include these, for components resolved from a dynamic name
   * - `false`: generate the theme CSS of every component
   * @defaultValue true
   * @example ['Modal', 'DropdownMenu']
   * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#componentdetection
   */
  componentDetection?: boolean | string[]

  /**
   * Load a Temporal polyfill for the date components on runtimes without native Temporal, like Node.js
   * - `true`: the ISO and Gregorian calendars
   * - `'full'`: every calendar, for apps that use other calendars or a locale whose default one isn't Gregorian
   * - `false`: don't load one, the app provides `Temporal`
   * @defaultValue true
   * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#temporal
   */
  temporal?: boolean | 'full'

  /**
   * Additional packages to scan for components using Nuxt UI
   * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#scanpackages
   */
  scanPackages?: string[]
}

/**
 * Whether the nearest `eslint.config` in these directories, the one ESLint uses, already registers `eslint-plugin-better-tailwindcss`.
 */
async function hasOwnESLintSetup(dirs: string[]) {
  for (const dir of new Set(dirs)) {
    const path = await findPath(join(dir, 'eslint.config'), { extensions: ['.js', '.mjs', '.cjs', '.ts', '.mts', '.cts'] })
    if (path) {
      // An import of the plugin or one of its entries, left out when commented
      const code = (await readFile(path, 'utf-8')).replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '')
      return /["']eslint-plugin-better-tailwindcss(?:\/[^"']*)?["']/.test(code)
    }
  }
  return false
}

declare module '#app' {
  interface RuntimeNuxtHooks {
    'dashboard:search:toggle': () => HookResult
    'dashboard:sidebar:toggle': () => HookResult
    'dashboard:sidebar:collapse': (value: boolean) => HookResult
  }
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name,
    version,
    docs: 'https://ui.nuxt.com/docs/getting-started/installation/nuxt',
    configKey: 'ui',
    compatibility: {
      nuxt: '>=4.1.0'
    }
  },
  defaults: defaultOptions,
  async moduleDependencies(nuxt): Promise<ModuleDependencies> {
    const userUiOptions = nuxt.options.ui || {}
    // `@nuxt/icon`'s inline styles can load before the app's stylesheet. In the
    // `base` layer, they declare it first, below a layer Tailwind CSS is imported
    // into, which then beats the `@nuxt/ui/colors` output in the top-level `base`.
    // Nested in that layer, they leave the top-level `base` after it. A default,
    // so an explicit `icon.cssLayer` wins whichever module sets up first.
    const stylesheets = await Promise.all(nuxt.options.css.filter(entry => typeof entry === 'string').map(entry => resolvePath(entry)))
    const layer = (await findTailwindPrefix(stylesheets))?.layer
    return {
      '@nuxt/icon': {
        defaults: {
          cssLayer: layer ? `${layer}.base` : 'base'
        }
      },
      ...userUiOptions.fonts !== false && {
        '@nuxt/fonts': {
          defaults: {
            defaults: {
              weights: [400, 500, 600, 700]
            }
          }
        }
      },
      ...userUiOptions.colorMode !== false && {
        '@nuxtjs/color-mode': {
          defaults: {
            classSuffix: '',
            disableTransition: true
          }
        }
      },
      '@nuxtjs/mdc': {
        optional: true,
        defaults: {
          highlight: {
            theme: {
              light: 'material-theme-lighter',
              default: 'material-theme',
              dark: 'material-theme-palenight'
            }
          },
          ...userUiOptions.prose !== false && {
            components: {
              map: {
                'accordion': 'ProseAccordion',
                'accordion-item': 'ProseAccordionItem',
                'badge': 'ProseBadge',
                'callout': 'ProseCallout',
                'card': 'ProseCard',
                'card-group': 'ProseCardGroup',
                'caution': 'ProseCaution',
                'code-collapse': 'ProseCodeCollapse',
                'code-group': 'ProseCodeGroup',
                'code-icon': 'ProseCodeIcon',
                'code-preview': 'ProseCodePreview',
                'code-tree': 'ProseCodeTree',
                'collapsible': 'ProseCollapsible',
                'field': 'ProseField',
                'field-group': 'ProseFieldGroup',
                'icon': 'ProseIcon',
                'kbd': 'ProseKbd',
                'note': 'ProseNote',
                'prompt': 'ProsePrompt',
                'steps': 'ProseSteps',
                'tabs': 'ProseTabs',
                'tabs-item': 'ProseTabsItem',
                'tip': 'ProseTip',
                'warning': 'ProseWarning'
              }
            }
          }
        }
      }
    }
  },
  async setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)

    nuxt.options.ui = options

    nuxt.options.alias['#ui'] = resolve('./runtime')

    // Read the prefix off the app's `@import "tailwindcss" prefix(...)`, so it's set in one place
    const stylesheets = await Promise.all(nuxt.options.css.filter(entry => typeof entry === 'string').map(entry => resolvePath(entry)))
    const tailwind = await findTailwindPrefix(stylesheets)
    if (tailwind) {
      if (!options.tailwindPrefix) {
        options.tailwindPrefix = tailwind.prefix ?? undefined
      } else if (options.tailwindPrefix !== tailwind.prefix) {
        logger.warn(`Nuxt UI \`tailwindPrefix\` is \`${options.tailwindPrefix}\` but \`${relative(nuxt.options.rootDir, tailwind.path)}\` imports Tailwind CSS ${tailwind.prefix ? `with \`prefix(${tailwind.prefix})\`` : 'without a prefix'}: components will render classes Tailwind CSS doesn't generate`)
      }
    }

    nuxt.options.appConfig.ui = defu(nuxt.options.appConfig.ui || {}, getDefaultConfig(options.tailwindPrefix)) as typeof nuxt.options.appConfig.ui

    // Pre-bundle the icons Nuxt UI uses into `@nuxt/icon`'s client bundle so they're
    // embedded at build time instead of fetched at runtime. Its `clientBundle.scan`
    // skips `node_modules`, so it can't discover the icons baked into our components.
    //
    // `@nuxt/icon` drops any name it can't resolve (collection not installed, icon
    // missing) and falls back to runtime loading instead of failing the build
    // (nuxt/icon#504), so we add them all and let it sort out what's available.
    nuxt.hook('icon:clientBundleIcons', async (icons) => {
      for (const name of getClientBundleIcons(nuxt.options.appConfig.ui?.icons)) {
        icons.add(name)
      }

      // `app.config.ts` is only evaluated at runtime, so the icons it sets never reach
      // `nuxt.options.appConfig`. Read the icon names written in each layer's file instead,
      // matching custom collections too, as `clientBundle.scan` does.
      const scanner = new IconUsageScanner({
        additionalCollections: ((nuxt.options.icon || {}).customCollections ?? []).map(collection => collection.prefix)
      })
      for (const layer of getLayerDirectories(nuxt)) {
        const path = await findPath(join(layer.app, 'app.config'))
        if (path) {
          scanner.extractFromCode(await readFile(path, 'utf-8'), icons)
        }
      }
    })

    // Transpiling `reka-ui` serves its ~600 modules unbundled in dev, so only do it when the app or a layer resolves another copy
    const [uiRekaUi, ...layerRekaUis] = await Promise.all([
      tryResolveModule('reka-ui', import.meta.url),
      ...getLayerDirectories(nuxt).map(layer => tryResolveModule('reka-ui', directoryToURL(layer.root)))
    ])
    if (layerRekaUis.some(path => path && path !== uiRekaUi)) {
      nuxt.options.build.transpile.push('reka-ui')
    }

    // Isolate root node from portaled components
    nuxt.options.app.rootAttrs = nuxt.options.app.rootAttrs || {}
    nuxt.options.app.rootAttrs.class = [nuxt.options.app.rootAttrs.class, `${options.tailwindPrefix ? options.tailwindPrefix + ':' : ''}isolate`].filter(Boolean).join(' ')

    nuxt.hook('vite:extend', async ({ config }) => {
      const plugin = await import('@tailwindcss/vite').then(r => r.default)
      config.plugins ||= []
      config.plugins.push(plugin())
    })
    if (nuxt.options.builder !== '@nuxt/vite-builder') {
      nuxt.options.postcss.plugins['@tailwindcss/postcss'] = {}
    }

    addBuildPlugin(createUnplugin(() => OptionalDepsPlugin(resolve('./runtime'))))

    // Node has no `Temporal` yet, so the server always installs it. The client plugin is async, so Nuxt waits for
    // it before hydrating, and it only fetches the polyfill on browsers without a native `Temporal`.
    const temporalShim = getTemporalShim(options.temporal)
    const temporalPath = temporalShim && await tryResolveModule(temporalShim, import.meta.url)
    if (temporalPath) {
      addPluginTemplate({
        filename: 'ui-temporal.server.mjs',
        mode: 'server',
        getContents: () => `import { install } from ${JSON.stringify(temporalPath)}
import { defineNuxtPlugin } from '#app/nuxt'

install(false)

export default defineNuxtPlugin({ name: 'nuxt-ui:temporal', enforce: 'pre', setup() {} })
`
      })
      addPluginTemplate({
        filename: 'ui-temporal.client.mjs',
        mode: 'client',
        getContents: () => `import { defineNuxtPlugin } from '#app/nuxt'

export default defineNuxtPlugin({
  name: 'nuxt-ui:temporal',
  enforce: 'pre',
  async setup() {
${genTemporalInstall(temporalPath).replace(/^/gm, '    ')}
  }
})
`
      })
    }

    if (hasNuxtModule('@nuxtjs/i18n')) {
      addPluginTemplate({
        filename: 'ui-i18n.mjs',
        dependsOn: [],
        getContents: () => {
          // Resolved by `@nuxtjs/i18n`, including layers
          const { locales } = (nuxt.options.runtimeConfig.public.i18n || {}) as { locales?: I18nLocale[] }

          return generateI18nPlugin(Array.isArray(locales) ? locales : [], getLocaleKeys(resolve('./runtime/locale')), resolve('./runtime'))
        }
      })
    }

    if (options.prose !== false && (options.prose || options.content || hasNuxtModule('@nuxtjs/mdc') || hasNuxtModule('@nuxt/content'))) {
      addComponentsDir({
        path: resolve('./runtime/components/prose'),
        pathPrefix: false,
        prefix: 'Prose',
        // Skip the `index` barrel
        extensions: ['vue'],
        global: true
      })
    }

    if (options.content || hasNuxtModule('@nuxt/content')) {
      addComponentsDir({
        path: resolve('./runtime/components/content'),
        pathPrefix: false,
        prefix: options.prefix
      })
    }

    if (options.colorMode || hasNuxtModule('@nuxtjs/color-mode')) {
      addComponentsDir({
        path: resolve('./runtime/components/color-mode'),
        pathPrefix: false,
        prefix: options.prefix
      })
    } else {
      // Stub `useColorMode` composable used in `DashboardSearch` and `ContentSearch` components
      addImportsDir(resolve('./runtime/composables/color-mode'))
    }

    addComponentsDir({
      path: resolve('./runtime/components'),
      pathPrefix: false,
      prefix: options.prefix,
      ignore: ['color-mode/**', 'content/**', 'prose/**']
    })

    addImports(
      Object.entries(publicComposables).flatMap(([file, exports]) =>
        exports.map(name => ({ name, from: resolve(`./runtime/composables/${file}`) }))
      )
    )

    if (options.eslint !== false) {
      const eslintOptions = typeof options.eslint === 'object' ? options.eslint : {}
      const hasPlugin = hasNuxtModule('@nuxt/eslint') && !!await tryResolveModule('eslint-plugin-better-tailwindcss', directoryToURL(nuxt.options.rootDir))
      if (!hasPlugin) {
        if (options.eslint) {
          logger.warn('Nuxt UI `eslint` needs the `@nuxt/eslint` module and `eslint-plugin-better-tailwindcss`.')
        }
      } else if (await hasOwnESLintSetup([nuxt.options.rootDir, nuxt.options.workspaceDir])) {
        // The app registers the plugin itself: a second instance makes ESLint fail, so leave its config alone
        if (options.eslint) {
          logger.warn('Nuxt UI `eslint` is skipped: your `eslint.config` already registers `eslint-plugin-better-tailwindcss`, remove it to use this config.')
        }
      } else {
        // The stylesheet listed in `css` that imports Tailwind CSS, not the one it may delegate to
        let entryPoint = eslintOptions.entryPoint && await resolvePath(eslintOptions.entryPoint)
        for (const stylesheet of entryPoint ? [] : stylesheets) {
          if (await findTailwindPrefix([stylesheet])) {
            entryPoint = stylesheet
            break
          }
        }
        if (!entryPoint) {
          logger.warn('Nuxt UI `eslint` needs a stylesheet in `css` that imports Tailwind CSS.')
        } else {
          // Through the package export, `./eslint.mjs` next to `src/module.ts` doesn't exist when the module is stubbed
          const config = await tryResolveModule(`${name}/eslint`, import.meta.url) ?? resolve('./eslint.mjs')
          // Node ESM requires a file URL for Windows drive paths. The generator uses single-quoted imports.
          const from = pathToFileURL(config).href.replaceAll('\'', '%27')
          // Declared by `@nuxt/eslint`, called again on `builder:generateApp` so the order of the modules doesn't matter
          nuxt.hook('eslint:config:addons' as any, (addons: { name: string, getConfigs: () => unknown }[]) => {
            addons.push({
              name: 'nuxt-ui',
              getConfigs: () => ({
                imports: [{ from, name: 'default', as: 'nuxtUI' }],
                configs: [`...nuxtUI(${JSON.stringify({ ...eslintOptions, entryPoint })})`]
              })
            })
          })
        }
      }
    }

    addTemplates(options, nuxt, resolve)
  }
})
