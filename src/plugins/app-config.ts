import type { UnpluginOptions } from 'unplugin'
import { genObjectFromValues } from 'knitwork'
import type { NuxtUIOptions } from '../unplugin'

/**
 * This plugin injects Nuxt UI configuration into the runtime build so Nuxt UI components can
 * access it.
 */
export default function AppConfigPlugin(_options: NuxtUIOptions & { theme: NonNullable<NuxtUIOptions['theme']> }, appConfig: Record<string, any>) {
  return {
    name: 'nuxt:ui:app-config',
    enforce: 'pre',
    resolveId(id) {
      if (id === '#build/app.config') {
        return 'virtual:nuxt-ui-app-config'
      }
    },
    loadInclude: id => id === 'virtual:nuxt-ui-app-config',
    load() {
      // `JSON.stringify` would drop function slot values that replace the default classes
      return `export default ${genObjectFromValues(appConfig)}`
    },
    vite: {
      config() {
        return {
          test: {
            server: {
              deps: {
                inline: ['@nuxt/ui']
              }
            }
          }
        }
      }
    }
  } satisfies UnpluginOptions
}
