import { normalize } from 'pathe'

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
export function createUnoIncludePlugin(dirs: string[]) {
  const included = dirs.map(dir => `${normalize(dir).replace(/\/$/, '')}/`)

  return {
    name: 'nuxt:ui:unocss-include',
    enforce: 'pre' as const,
    transform(code: string, id: string) {
      // No query: `?raw` has to stay as it is, and the blocks of a component come with it
      const extension = id.match(/\.(?:vue|[cm]?[jt]sx?)$/)?.[0]
      if (extension && (!id.includes('/node_modules/') || included.some(dir => id.startsWith(dir)))) {
        return { code: `${code}\n${extension === '.vue' ? '<!-- @unocss-include -->' : '// @unocss-include'}\n`, map: null }
      }
    }
  }
}

/** The Vite plugins of UnoCSS, loaded on demand: only an app that picks it installs it. */
export async function createUnoPlugins(dirs: string[]): Promise<any[]> {
  const unocss = await import('unocss/vite').then(r => r.default).catch((error) => {
    if (['ERR_MODULE_NOT_FOUND', 'MODULE_NOT_FOUND'].includes(error?.code)) {
      throw new Error('[@nuxt/ui] `css: \'unocss\'` needs the `unocss` package, add it to your project.', { cause: error })
    }
    throw error
  })

  return [createUnoIncludePlugin(dirs), ...unocss(await getUnoDefaults())]
}
