import type { UnpluginOptions } from 'unplugin'
import { genObjectFromRaw } from 'knitwork'
import type { NuxtUIOptions } from '../unplugin'

// Parses the source without running it
function isExpression(source: string) {
  try {
    new Function(`return (${source})`)
    return true
  } catch {
    return false
  }
}

// Function slot values replace the default classes, so they have to survive the serialization.
// A shorthand method like `label() {}` is not an expression, so it is read back from an object literal.
function serialize(value: any, path: string[] = []): any {
  if (typeof value === 'function') {
    const source = value.toString()
    if (isExpression(source)) {
      return source
    }
    const method = `({ ${source} })[${JSON.stringify(value.name)}]`
    if (isExpression(method)) {
      return method
    }
    throw new Error(`[Nuxt UI] \`${path.join('.')}\` can't be serialized, write the function in your config instead of passing a built-in or bound one.`)
  }
  if (Array.isArray(value)) {
    return value.map((item, index) => serialize(item, [...path, String(index)]))
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, serialize(item, [...path, key])]))
  }
  return value === undefined ? value : JSON.stringify(value)
}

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
      return `export default ${genObjectFromRaw(serialize(appConfig))}`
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
