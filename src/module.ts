import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { join, relative } from 'pathe'
import { defu } from 'defu'
import { createResolver, defineNuxtModule, addComponentsDir, addImports, addPluginTemplate, addBuildPlugin, findPath, getLayerDirectories, hasNuxtModule, logger, resolvePath, tryResolveModule, directoryToURL } from '@nuxt/kit'
import { IconUsageScanner } from '@nuxt/icon/utils'
import { createUnplugin } from 'unplugin'
import type { ModuleDependencies } from '@nuxt/schema'
import type { NuxtUIESLintOptions } from './utils/eslint'
import { addTemplates } from './templates'
import { publicComposables } from './imports'
import { defaultOptions, getDefaultConfig } from './utils/defaults'
import { resolveExtraScanDirs } from './utils/components'
import { getClientBundleIcons } from './utils/icons'
import { generateI18nPlugin, getLocaleKeys } from './utils/locales'
import type { I18nLocale } from './utils/locales'
import { findTailwindPrefix } from './utils/tailwind'
import { createUnoPlugins, getServerSources } from './utils/unocss'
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
   * The engine that generates the CSS of your app and of Nuxt UI
   * - `tailwindcss`: import `tailwindcss` and `@nuxt/ui` in your stylesheet
   * - `unocss`: install `unocss` and drop both imports. Configure it in `uno.config.ts`
   *   with `presetNuxtUI` from `@nuxt/ui/unocss`
   * @defaultValue `tailwindcss`
   */
  css?: 'tailwindcss' | 'unocss'

  /**
   * The prefix of the classes of the components. With Tailwind CSS, the one of your
   * import, `@import "tailwindcss" prefix(tw)`
   * @see https://ui.nuxt.com/docs/getting-started/installation/nuxt#classprefix
   * @example 'tw'
   */
  classPrefix?: string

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
      }
    }
  },
  async setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)

    nuxt.options.ui = options

    const isUno = options.css === 'unocss'
    if (isUno && nuxt.options.builder !== '@nuxt/vite-builder') {
      throw new Error('[@nuxt/ui] `ui.css: \'unocss\'` only works with the Vite builder.')
    }
    if (isUno) {
      // UnoCSS reads the modules a build loads, so only the components in use reach the CSS
      options.componentDetection = false
    }

    nuxt.options.alias['#ui'] = resolve('./runtime')

    // Read the prefix off the app's `@import "tailwindcss" prefix(...)`, so it's set in one place
    const stylesheets = await Promise.all(nuxt.options.css.filter(entry => typeof entry === 'string').map(entry => resolvePath(entry)))
    const tailwind = await findTailwindPrefix(stylesheets)
    if (tailwind && isUno) {
      logger.warn(`Nuxt UI \`css\` is \`unocss\` but \`${relative(nuxt.options.rootDir, tailwind.path)}\` imports Tailwind CSS: remove the \`tailwindcss\` and \`@nuxt/ui\` imports, UnoCSS brings both.`)
    } else if (tailwind) {
      if (!options.classPrefix) {
        options.classPrefix = tailwind.prefix ?? undefined
      } else if (options.classPrefix !== tailwind.prefix) {
        logger.warn(`Nuxt UI \`classPrefix\` is \`${options.classPrefix}\` but \`${relative(nuxt.options.rootDir, tailwind.path)}\` imports Tailwind CSS ${tailwind.prefix ? `with \`prefix(${tailwind.prefix})\`` : 'without a prefix'}: components will render classes Tailwind CSS doesn't generate`)
      }
    }

    nuxt.options.appConfig.ui = defu(nuxt.options.appConfig.ui || {}, getDefaultConfig(options.classPrefix)) as typeof nuxt.options.appConfig.ui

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
    nuxt.options.app.rootAttrs.class = [nuxt.options.app.rootAttrs.class, `${options.classPrefix ? options.classPrefix + ':' : ''}isolate`].filter(Boolean).join(' ')

    if (isUno) {
      // UnoCSS writes its CSS once every module is known, too late for Nuxt to inline it
      nuxt.options.features.inlineStyles = false
      addPluginTemplate({
        filename: 'ui-unocss.mjs',
        // With the classes set in `nuxt.config.ts`, that no module of the app holds
        getContents: () => {
          const { rootAttrs, head } = nuxt.options.app
          const classes = [rootAttrs?.class, head?.htmlAttrs?.class, head?.bodyAttrs?.class].filter(value => typeof value === 'string')
          return `// @unocss-include ${classes.join(' ').replace(/\s+/g, ' ')}\nimport 'uno.css'\nexport default () => {}\n`
        }
      })
      nuxt.hook('vite:extend', async ({ config }) => {
        const layers = getLayerDirectories(nuxt)
        const dirs = layers.map(layer => layer.app)
        const runtimeDir = resolve('./runtime')
        const prefix = options.classPrefix
        config.plugins ||= []
        config.plugins.push(...await createUnoPlugins({
          runtimeDir,
          dirs,
          packages: () => resolveExtraScanDirs(nuxt.options.rootDir, options.scanPackages),
          content: layers.map(layer => `${layer.root}content`).filter(dir => existsSync(dir)),
          server: () => getServerSources(dirs, { runtimeDir, componentPrefix: options.prefix!, prefix }),
          prefix
        }))
      })
    } else {
      nuxt.hook('vite:extend', async ({ config }) => {
        const plugin = await import('@tailwindcss/vite').then(r => r.default)
        config.plugins ||= []
        config.plugins.push(plugin())
      })
      if (nuxt.options.builder !== '@nuxt/vite-builder') {
        nuxt.options.postcss.plugins['@tailwindcss/postcss'] = {}
      }
    }

    addBuildPlugin(createUnplugin(() => OptionalDepsPlugin(resolve('./runtime'))))

    // Loads `cn/config` before the first render when `app.config.ui.tv` sets `extend` or `override`
    addPluginTemplate({
      filename: 'ui-tv.mjs',
      getContents: () => `import { defineNuxtPlugin, useAppConfig } from '#imports'
import { loadConfigCompiler } from ${JSON.stringify(resolve('./runtime/utils/tv'))}

export default defineNuxtPlugin({
  name: 'nuxt-ui:tv',
  async setup() {
    const tv = useAppConfig().ui?.tv
    if (tv && tv.merge !== false && (tv.extend || tv.override)) {
      await loadConfigCompiler()
    }
  }
})
`
    })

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

    addComponentsDir({
      path: resolve('./runtime/components/prose'),
      pathPrefix: false,
      prefix: 'Prose',
      // Skip the `index` barrel
      extensions: ['vue']
    })

    if (options.colorMode || hasNuxtModule('@nuxtjs/color-mode')) {
      addComponentsDir({
        path: resolve('./runtime/components/color-mode'),
        pathPrefix: false,
        prefix: options.prefix
      })
    }

    addComponentsDir({
      path: resolve('./runtime/components'),
      pathPrefix: false,
      prefix: options.prefix,
      ignore: ['color-mode/**', 'prose/**']
    })

    addImports(
      Object.entries(publicComposables).flatMap(([file, exports]) =>
        exports.map(name => ({ name, from: resolve(`./runtime/composables/${file}`) }))
      )
    )

    if (options.eslint !== false && !isUno) {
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
