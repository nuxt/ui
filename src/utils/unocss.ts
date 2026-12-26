import { normalize } from 'pathe'

const escapeRE = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * The inline config of the UnoCSS Vite plugin we register: an app's `uno.config.ts`
 * replaces them key by key.
 */
export async function getUnoDefaults(runtimeDir: string): Promise<Record<string, any>> {
  const { presetNuxtUI } = await import('../runtime/css/unocss')
  const runtime = `${normalize(runtimeDir)}/`

  return {
    presets: presetNuxtUI(),
    // The same cascade layers as Tailwind CSS, for an app's unlayered CSS to win
    outputToCssLayers: { cssLayerName: (layer: string) => ['composite', 'default', 'shortcuts'].includes(layer) || layer.startsWith('nuxt-ui-') ? 'utilities' : layer },
    content: {
      pipeline: {
        include: [
          /^(?!.*\/node_modules\/).*\.(?:vue|[cm]?[jt]sx?|mdx?|html)(?:$|\?)/,
          // Our components and themes: a build only loads the ones the app uses
          new RegExp(`^${escapeRE(runtime)}.*\\.(?:vue|[jt]s)(?:$|\\?)`)
        ],
        exclude: [/\.(?:css|postcss|sass|scss|less|styl|stylus)($|\?)/, /\?macro=true/]
      }
    }
  }
}
