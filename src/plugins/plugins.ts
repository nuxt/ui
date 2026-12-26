import { genSafeVariableName } from 'knitwork'
import { resolvePathSync } from 'mlly'
import type { UnpluginOptions } from 'unplugin'
import { runtimeUrl } from '../unplugin'
import type { NuxtUIOptions } from '../unplugin'

/**
 * This plugin installs the Vue plugins that stand in for what Nuxt provides
 * (app config, icons, head, router, color mode), through `@nuxt/ui/vue-plugin`.
 */
export default function PluginsPlugin(options: NuxtUIOptions) {
  const plugins = [
    resolvePathSync('./vue/plugins/app-config', { extensions: ['.ts', '.mjs', '.js'], url: runtimeUrl }),
    resolvePathSync('./vue/plugins/icons', { extensions: ['.ts', '.mjs', '.js'], url: runtimeUrl }),
    resolvePathSync('./vue/plugins/head', { extensions: ['.ts', '.mjs', '.js'], url: runtimeUrl }),
    resolvePathSync('./vue/plugins/router', { extensions: ['.ts', '.mjs', '.js'], url: runtimeUrl })
  ]

  if (options.colorMode) {
    plugins.push(resolvePathSync('./vue/plugins/color-mode', { extensions: ['.ts', '.mjs', '.js'], url: runtimeUrl }))
  }

  return {
    name: 'nuxt:ui:plugins',
    enforce: 'pre',
    resolveId(id) {
      if (id === '@nuxt/ui/vue-plugin') {
        return 'virtual:nuxt-ui-plugins'
      }
    },
    loadInclude: id => id === 'virtual:nuxt-ui-plugins',
    load() {
      return `${options.css === 'unocss' ? 'import \'virtual:uno.css\'' : ''}
        ${plugins.map(p => `import ${genSafeVariableName(p)} from "${p}"`).join('\n')}

export default {
  install (app, pluginOptions = {}) {
${plugins.map(p => `    app.use(${genSafeVariableName(p)}, pluginOptions)`).join('\n')}
  }
}
        `
    },
    // Argument Vite specific configuration
    vite: {
      config() {
        return {
          // Opt-out Nuxt UI from Vite's pre-bundling,
          // as we need Vite's pipeline to resolve imports like `#imports`
          optimizeDeps: {
            exclude: ['@nuxt/ui']
          }
        }
      }
    }
  } satisfies UnpluginOptions
}
