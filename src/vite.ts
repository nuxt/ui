import { NuxtUIPlugin, runtimeDir } from './unplugin'
import type { NuxtUIOptions } from './unplugin'
import { resolveExtraScanDirs } from './utils/components'
import { createUnoPlugins } from './utils/unocss'

export type { NuxtUIOptions, NuxtUIPluginOptions } from './unplugin'

type VitePlugin = ReturnType<typeof NuxtUIPlugin.vite>

export default function NuxtUIVitePlugin(options?: NuxtUIOptions): VitePlugin {
  const plugin = NuxtUIPlugin.vite(options)
  if (options?.css !== 'unocss') {
    return plugin
  }
  // Vite awaits the promise
  return [plugin, createUnoPlugins([runtimeDir, ...resolveExtraScanDirs(options.root || process.cwd(), options.scanPackages)])] as unknown as VitePlugin
}
