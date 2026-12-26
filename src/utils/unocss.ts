import { consola } from 'consola'
import { normalize, relative } from 'pathe'

/**
 * The defaults of the UnoCSS Vite plugin we register: an app's `uno.config.ts`
 * replaces them key by key.
 */
export async function getUnoDefaults(): Promise<Record<string, any>> {
  const { presetNuxtUI } = await import('../runtime/css/unocss')

  return {
    presets: presetNuxtUI(),
    // The same cascade layers as Tailwind CSS, for an app's unlayered CSS to win
    outputToCssLayers: { cssLayerName: (layer: string) => ['composite', 'default', 'shortcuts'].includes(layer) || layer.startsWith('nuxt-ui-') ? 'utilities' : layer }
  }
}

/**
 * Marks the scripts and components UnoCSS has to read: the app's own, for the classes of
 * an `app.config.ts`, and the ones in `dirs`, which can be in `node_modules`. In place of
 * `content.pipeline`, which an app that sets `content` would replace without knowing it.
 */
export function createUnoIncludePlugin(dirs: string[] | ((root: string) => string[])) {
  const included = new Set<string>()
  // How a prebundled file names its sources, `// ../packages/ui/index.js`
  const sources = new Set<string>()
  let cacheDir: string | undefined
  const include = (dirs: string[]) => dirs.forEach(dir => included.add(`${normalize(dir).replace(/\/$/, '')}/`))
  if (Array.isArray(dirs)) {
    include(dirs)
  }

  return {
    name: 'nuxt:ui:unocss-include',
    enforce: 'pre' as const,
    configResolved(config: { root: string, cacheDir?: string }) {
      cacheDir = config.cacheDir && `${normalize(config.cacheDir)}/`
      if (!Array.isArray(dirs)) {
        include(dirs(config.root))
      }
      for (const dir of included) {
        const index = dir.lastIndexOf('/node_modules/')
        if (index !== -1) {
          // Without the store of the package manager
          sources.add(dir.slice(index + 1))
          continue
        }
        // A linked package: Vite names it from the root, or from the working directory before v8
        for (const from of [config.root, process.cwd()]) {
          const path = relative(normalize(from), dir)
          // Empty for the directory of the app, which is never prebundled
          if (path) {
            sources.add(` ${path}/`)
          }
        }
      }
    },
    transform(code: string, id: string) {
      // Vite adds the version of a package to its modules in dev. No other query: `?raw` has
      // to stay as it is, and the blocks of a component come with it
      const path = id.replace(/\?v=\w+$/, '')
      const extension = path.match(/\.(?:vue|[cm]?[jt]sx?)$/)?.[0]
      if (!extension) {
        return
      }

      // In dev, Vite serves the packages it prebundles from its cache
      const read = cacheDir && path.startsWith(cacheDir)
        ? [...sources].some(source => code.includes(source))
        : !path.includes('/node_modules/') || [...included].some(dir => path.startsWith(dir))
      if (read) {
        return { code: `${code}\n${extension === '.vue' ? '<!-- @unocss-include -->' : '// @unocss-include'}\n`, map: null }
      }
    }
  }
}

interface UnoContext {
  ready: Promise<unknown>
  uno: { config: { presets: { name: string }[] } }
  extract: (code: string, id?: string) => Promise<void>
}

/**
 * Hands UnoCSS the palette variables the stylesheets read, like `var(--color-sky-500)`:
 * it reads no CSS. Runs after Vite, on compiled CSS with its imports and the `<style>` blocks.
 */
export function createUnoVariablesPlugin(context: UnoContext) {
  return {
    name: 'nuxt:ui:unocss-variables',
    async configResolved() {
      await context.ready
      if (!context.uno.config.presets.some(preset => preset.name === '@nuxt/ui')) {
        consola.warn('Nuxt UI has no styles: add `presetNuxtUI()` from `@nuxt/ui/unocss` to the `presets` of your `uno.config.ts`.')
      }
    },
    async transform(code: string, id: string) {
      if (/\.(?:css|postcss|sass|scss|less|styl|stylus)(?:$|\?)/.test(id)) {
        const variables = code.match(/var\(--color-[\w-]+/g)
        if (variables) {
          await context.extract([...new Set(variables)].join(' '), `${id}#nuxt-ui-variables`)
        }
      }
    }
  }
}

/** The Vite plugins of UnoCSS, loaded on demand: only an app that picks it installs it. */
export async function createUnoPlugins(dirs: string[] | ((root: string) => string[])): Promise<any[]> {
  const unocss = await import('unocss/vite').then(r => r.default).catch((error) => {
    if (['ERR_MODULE_NOT_FOUND', 'MODULE_NOT_FOUND'].includes(error?.code)) {
      throw new Error('[@nuxt/ui] `css: \'unocss\'` needs the `unocss` package, add it to your project.', { cause: error })
    }
    throw error
  })

  const plugins = unocss(await getUnoDefaults())
  const context = plugins.find(plugin => plugin.name === 'unocss:api')!.api.getContext()

  return [createUnoIncludePlugin(dirs), ...plugins, createUnoVariablesPlugin(context)]
}
