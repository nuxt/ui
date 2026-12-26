import { existsSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { consola } from 'consola'
import { join, normalize } from 'pathe'
import { glob } from 'tinyglobby'
import { detectUsedComponents } from './components'
import { getThemeClasses, getThemes } from './theme'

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
      // Vite adds the version of a package to its modules in dev. No other query: `?raw` has
      // to stay as it is, and the blocks of a component come with it
      const path = id.replace(/\?v=\w+$/, '')
      const extension = path.match(/\.(?:vue|[cm]?[jt]sx?)$/)?.[0]
      if (extension && (!path.includes('/node_modules/') || included.some(dir => path.startsWith(dir)))) {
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

const SCRIPTS = '**/*.{vue,js,cjs,mjs,jsx,ts,cts,mts,tsx}'
const IGNORE = ['**/node_modules/**', '**/.nuxt/**', '**/.output/**', '**/*.d.{ts,cts,mts}']

export interface UnoSources {
  /** The directories of the `scanPackages`, from the root of the app. */
  packages: (root: string) => string[]
  /** The directories with the Markdown of the app. */
  content?: string[]
  /** What only the server renders, see `getServerSources`. */
  server?: () => Promise<{ files: string[], classes: string[] }>
}

/**
 * Reads the files no module of the build holds, the way `@source` does for Tailwind CSS:
 * the `scanPackages`, which Vite serves in dev from its cache, bundled with the other
 * packages, the Markdown and the server components.
 */
export function createUnoFilesPlugin(context: UnoContext, { packages, content = [], server }: UnoSources) {
  const contentDirs = content.map(dir => `${normalize(dir).replace(/\/$/, '')}/`)
  const extractFile = async (file: string) => context.extract(await readFile(file, 'utf8'), file)
  const extractDirs = async (pattern: string, dirs: string[]) => {
    const files = await Promise.all(dirs.map(cwd => glob(pattern, { cwd, absolute: true, ignore: IGNORE })))
    await Promise.all(files.flat().map(extractFile))
  }

  const extractAll = async (root: string) => {
    await context.ready
    await extractDirs(SCRIPTS, packages(root))
    await extractDirs('**/*.{md,yml,yaml,json}', content)

    const { files, classes } = await server?.() ?? { files: [], classes: [] }
    await Promise.all(files.map(extractFile))
    if (classes.length) {
      await context.extract(classes.join(' '), 'nuxt-ui-server-components')
    }
  }
  let extracted: Promise<void> | undefined

  return {
    name: 'nuxt:ui:unocss-files',
    // Nuxt resolves a config for the client and one for the server
    configResolved: (config: { root: string }) => extracted ??= extractAll(config.root),
    configureServer(server: { watcher: { add: (paths: string[]) => void, on: (event: 'all', listener: (event: string, file: string) => void) => void } }) {
      if (!contentDirs.length) {
        return
      }
      server.watcher.add(contentDirs)
      server.watcher.on('all', async (event, file) => {
        const path = normalize(file)
        if (['add', 'change'].includes(event) && /\.(?:md|ya?ml|json)$/.test(path) && contentDirs.some(dir => path.startsWith(dir))) {
          // It can be gone by then
          await extractFile(path).catch(() => {})
        }
      })
    }
  }
}

/**
 * What an app with server components needs besides its modules: UnoCSS writes the CSS with the
 * client build, which doesn't load them, nor what only they render. So the app is read from its
 * files, and so are the components of ours it uses.
 */
export async function getServerSources(dirs: string[], { runtimeDir, componentPrefix, prefix }: { runtimeDir: string, componentPrefix: string, prefix?: string }) {
  const files = (await Promise.all(dirs.map(cwd => glob(SCRIPTS, { cwd, absolute: true, ignore: [...IGNORE, '**/dist/**'] })))).flat()
  if (!files.some(file => /\.server\.vue$|\/islands\/.+\.vue$/.test(file))) {
    return { files: [], classes: [] }
  }

  const componentDir = join(runtimeDir, 'components')
  const components = [...await detectUsedComponents(dirs, componentPrefix, componentDir, undefined, { warn: false }) ?? []]
  return {
    files: [
      ...files,
      ...components.map(name => join(componentDir, name.startsWith('Prose') ? `prose/${name.slice(5)}.vue` : `${name}.vue`)).filter(file => existsSync(file))
    ],
    classes: components.length ? getThemeClasses(getThemes(components), prefix) : []
  }
}

/**
 * Only reads the classes with the prefix, `tw:hover:flex`, the way Tailwind CSS does with
 * `prefix(tw)`. Our components and themes hold them without it, and add it at runtime.
 */
export function applyUnoPrefix(config: any, prefix: string, isLibrary: (id: string) => boolean) {
  const start = `${prefix}:`
  const { extractors } = config

  // An empty string leaves the class out. The variables of the palettes aren't classes
  config.preprocess = [...config.preprocess, (name: string) => name.startsWith(start) ? name.slice(start.length) : name.startsWith('var-color-') ? name : '']
  config.extractors = [...extractors, {
    name: 'nuxt-ui-prefix',
    async extract(context: any) {
      if (!context.id || !isLibrary(context.id)) {
        return
      }
      const extracted = new Set<string>()
      for (const extractor of extractors) {
        for (const name of await extractor.extract?.({ ...context, extracted }) ?? []) {
          extracted.add(name)
        }
      }
      return Array.from(extracted, name => `${start}${name}`)
    }
  }]
  // The markers have it too, `tw:group` and `tw:peer`, not a class an arbitrary variant names
  config.postprocess = [...config.postprocess, (util: any) => {
    if (!/\\\.(?:group|peer)/.test(util.selector)) {
      for (const key of ['selector', 'parent']) {
        util[key] = util[key]?.replace(/(^|[(\s])\.(group|peer)(?![\w-])/g, `$1.${prefix}\\:$2`)
      }
    }
  }]
  // And the color scopes, `[--ui-accent:var(--ui-primary)]`
  config.preflights = config.preflights.map((preflight: any) => ({
    ...preflight,
    getCSS: async (context: any) => (await preflight.getCSS(context))?.replaceAll('.\\[--', `.${prefix}\\:\\[--`)
  }))
}

interface UnoPluginsOptions extends UnoSources {
  /** The components and themes of the library. */
  runtimeDir: string
  /** The other directories to read, when a build loads their files. */
  dirs?: string[]
  prefix?: string
}

/** The Vite plugins of UnoCSS, loaded on demand: only an app that picks it installs it. */
export async function createUnoPlugins({ runtimeDir, dirs = [], prefix, ...sources }: UnoPluginsOptions): Promise<any[]> {
  const unocss = await import('unocss/vite').then(r => r.default).catch((error) => {
    if (['ERR_MODULE_NOT_FOUND', 'MODULE_NOT_FOUND'].includes(error?.code)) {
      throw new Error('[@nuxt/ui] `css: \'unocss\'` needs the `unocss` package, add it to your project.', { cause: error })
    }
    throw error
  })

  const plugins = unocss(await getUnoDefaults())
  const context = plugins.find(plugin => plugin.name === 'unocss:api')!.api.getContext()

  if (prefix) {
    const library = `${normalize(runtimeDir)}/`
    const apply = (config: any) => applyUnoPrefix(config, prefix, id => id.startsWith(library))
    await context.ready
    apply(context.uno.config)
    // Again when `uno.config.ts` changes, or once Vite has set the root
    context.uno.events.on('config', apply)
  }

  return [createUnoIncludePlugin([runtimeDir, ...dirs]), ...plugins, createUnoFilesPlugin(context, sources), createUnoVariablesPlugin(context)]
}
