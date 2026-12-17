import { defu } from 'defu'
import { dirname, join, normalize, resolve } from 'pathe'
import { globSync } from 'tinyglobby'
import type { UnpluginContextMeta, UnpluginOptions } from 'unplugin'
import AutoImportComponents from 'unplugin-vue-components'
import type { Options as ComponentsOptions } from 'unplugin-vue-components/types'
import type { NuxtUIOptions } from '../unplugin'
import { runtimeDir } from '../unplugin'
import { resolveRouterMode } from '../utils/router'

const PROSE_ALIASES = ['ProseBadge', 'ProseIcon', 'ProseKbd']

interface ComponentSource {
  has: (name: string) => boolean
  resolve: (name: string) => { name: string, from: string } | undefined
  resolveFile: (filename: string) => string | undefined
  resolvePath: (relativePath: string) => string | undefined
}

function createComponentSource(cwd: string, prefix: string, ignore: string[] = []): ComponentSource {
  const files = globSync('**/*.vue', { cwd, ignore: ignore.filter(Boolean) as string[] })
  const names = new Set(files.map(c => `${prefix}${c.split('/').pop()?.replace(/\.vue$/, '')}`))
  const paths = new Map(files.map((c) => {
    const componentName = `${prefix}${c.split('/').pop()?.replace(/\.vue$/, '')}`
    return [componentName, c] as const
  }))

  return {
    has: name => names.has(name),
    resolve: (componentName) => {
      const relativePath = paths.get(componentName)
      if (!relativePath) return
      return { name: 'default', from: join(cwd, relativePath) }
    },
    resolveFile: (filename) => {
      const componentName = `${prefix}${filename}`
      const relativePath = paths.get(componentName)
      if (!relativePath) return
      return join(cwd, relativePath)
    },
    resolvePath: relativePath => files.includes(relativePath) ? join(cwd, relativePath) : undefined
  }
}

/**
 * This plugin adds all the Nuxt UI components as auto-imports.
 */
export default function ComponentImportPlugin(options: NuxtUIOptions & { prefix: NonNullable<NuxtUIOptions['prefix']> }, meta: UnpluginContextMeta) {
  const colorModeIgnore = !options.colorMode ? ['color-mode/**/*.vue'] : []
  const routerMode = resolveRouterMode(options)

  const routerOverrides: Record<string, ComponentSource> = {
    'vue-router': createComponentSource(join(runtimeDir, 'vue/overrides/vue-router'), options.prefix),
    'inertia': createComponentSource(join(runtimeDir, 'vue/overrides/inertia'), options.prefix),
    'none': createComponentSource(join(runtimeDir, 'vue/overrides/none'), options.prefix)
  }

  const unpluginComponents = createComponentSource(
    join(runtimeDir, 'vue/components'),
    options.prefix,
    colorModeIgnore
  )

  // Override sources only: Vue-compatible replacements for Icon and Link
  const overrideSources = [routerOverrides[routerMode], unpluginComponents].filter((s): s is ComponentSource => !!s)

  const componentsDir = `${join(runtimeDir, 'components')}/`

  const internalResolverPlugin: UnpluginOptions = {
    /**
     * This plugin aims to ensure we override certain components with Vue-compatible versions:
     * <UIcon> and <ULink> currently.
     */
    name: 'nuxt:ui:components',
    enforce: 'pre',
    resolveId(id, importer) {
      // Explicit imports must resolve to the override too, by specifier (`@nuxt/ui/components/Icon.vue`)
      // or by absolute path, which is also what an alias hands over once Vite has replaced it.
      const normalizedId = normalize(id)
      const packagePath = normalizedId.match(PACKAGE_IMPORT_RE)?.[1]
        ?? (normalizedId.startsWith(componentsDir) && normalizedId.endsWith('.vue') ? normalizedId.slice(componentsDir.length) : undefined)
      if (packagePath) {
        for (const source of overrideSources) {
          const resolved = source.resolvePath(packagePath)
          if (resolved) return resolved
        }
        return
      }

      if (!importer || !normalize(importer).includes(runtimeDir)) {
        return
      }

      if (!RELATIVE_IMPORT_RE.test(id)) {
        return
      }

      // A relative import that lands in the components directory resolves by its path there, so that
      // `./Card.vue` from the prose barrel stays `prose/Card.vue` instead of matching `Card.vue`.
      const resolvedId = resolve(dirname(normalize(importer).split('?')[0]!), id)
      if (resolvedId.startsWith(componentsDir)) {
        const relativePath = resolvedId.slice(componentsDir.length)
        for (const source of overrideSources) {
          const resolved = source.resolvePath(relativePath)
          if (resolved) return resolved
        }
        return
      }

      const filename = id.match(/([^/]+)\.vue$/)?.[1]
      if (filename) {
        for (const source of overrideSources) {
          const resolved = source.resolveFile(filename)
          if (resolved) return resolved
        }
      }
    }
  }

  if (options.components === false) {
    return [internalResolverPlugin] satisfies UnpluginOptions[]
  }

  const defaultComponents = createComponentSource(
    join(runtimeDir, 'components'),
    options.prefix,
    [...colorModeIgnore, 'content/*.vue', 'prose/**/*.vue']
  )

  const proseComponents = options.prose
    ? createComponentSource(join(runtimeDir, 'components/prose'), 'Prose')
    : undefined

  const allSources: (ComponentSource | undefined)[] = [routerOverrides[routerMode], unpluginComponents, defaultComponents, proseComponents]
  const filteredSources = allSources.filter((s): s is ComponentSource => !!s)

  const packagesToScan = [
    '@nuxt/ui',
    '@compodium/examples',
    ...(Array.isArray(options.scanPackages) ? options.scanPackages : [])
  ]
  const escapeRegex = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const packagesRegex = packagesToScan.map(escapeRegex).join('|')
  const excludeRegex = new RegExp(`[\\\\/]node_modules[\\\\/](?!\\.pnpm|${packagesRegex})`)

  const pluginOptions = defu(options.components, <ComponentsOptions>{
    dts: options.dts ?? true,
    exclude: [
      excludeRegex,
      /[\\/]\.git[\\/]/,
      /[\\/]\.nuxt[\\/]/
    ],
    resolvers: [
      (componentName) => {
        // `ProseBadge`, `ProseIcon` and `ProseKbd` are the components themselves
        if (proseComponents && PROSE_ALIASES.includes(componentName)) {
          componentName = componentName.replace(/^Prose/, options.prefix)
        }
        for (const source of filteredSources) {
          const resolved = source.resolve(componentName)
          if (resolved) return resolved
        }
      }
    ]
  })

  return [
    internalResolverPlugin,
    AutoImportComponents.raw(pluginOptions, meta) as UnpluginOptions
  ] satisfies UnpluginOptions[]
}

const RELATIVE_IMPORT_RE = /^\.{1,2}\//
const PACKAGE_IMPORT_RE = /(?:^|\/node_modules\/)@nuxt\/ui\/(?:dist\/)?(?:runtime\/)?components\/(.+\.vue)$/
