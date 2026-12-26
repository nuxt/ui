import { NuxtUIPlugin, runtimeDir } from './unplugin'
import type { NuxtUIOptions } from './unplugin'
import { getUnoDefaults } from './utils/unocss'

export type { NuxtUIOptions, NuxtUIPluginOptions } from './unplugin'

type VitePlugin = ReturnType<typeof NuxtUIPlugin.vite>

export default function NuxtUIVitePlugin(options?: NuxtUIOptions): VitePlugin {
  const plugin = NuxtUIPlugin.vite(options)
  if (options?.css !== 'unocss') {
    return plugin
  }
  // Loaded on demand: only an app that picks UnoCSS installs it. Vite awaits it
  return [plugin, (async () => {
    const [unocss, defaults] = await Promise.all([import('unocss/vite').then(r => r.default), getUnoDefaults(runtimeDir)])
    return unocss(defaults)
  })()] as unknown as VitePlugin
}
