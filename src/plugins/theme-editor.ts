import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { dirname, join, relative } from 'pathe'
import type { UnpluginOptions } from 'unplugin'
import type { ThemeEditorPatch } from '../utils/theme-editor/file'
import { THEME_FILE, importsNuxtUI, importsThemeFile, linkThemeFile } from '../utils/theme-editor/stylesheet'

// The theme document and its CSS, loaded once the editor is used
const loadFile = () => import('../utils/theme-editor/file')

export const THEME_EDITOR_ENDPOINT = '/__nuxt-ui/theme'
export const THEME_EDITOR_CLIENT = 'virtual:nuxt-ui/theme-editor'

export interface ThemeEditorOptions {
  /** Nuxt UI's runtime directory, which holds the panel's script. */
  runtimeDir: string
  /** Vue loads the panel with `@nuxt/ui/vue-plugin`, Nuxt with a client plugin. */
  framework: 'nuxt' | 'vue'
  /** The directory paths are shown from, Vite's root by default. */
  root?: string
}

function send(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(body))
}

async function readBody(req: IncomingMessage): Promise<any> {
  let raw = ''
  for await (const chunk of req) {
    raw += chunk
    if (raw.length > 64 * 1024) {
      throw new Error('Request too large.')
    }
  }
  return raw ? JSON.parse(raw) : {}
}

/**
 * The theme editor, in dev only: a panel in the page, and an endpoint on the dev
 * server that writes `theme.css` next to the stylesheet importing `@nuxt/ui`.
 * Tailwind CSS's HMR shows each change, so the page shows what the build gives.
 */
export default function ThemeEditorPlugin(options: ThemeEditorOptions): UnpluginOptions {
  // `.ts` from the source, `.js` once built
  const client = ['ts', 'js'].map(ext => join(options.runtimeDir, `theme-editor/client.${ext}`)).find(path => existsSync(path))
  let root = process.cwd()
  // The stylesheet that imports `@nuxt/ui`, found as Vite loads it
  let main: string | undefined

  async function status() {
    const { EDITOR_ALIASES, EDITOR_PALETTES, DEFAULT_COLORS, THEME_DEFAULTS, findConflicts, readThemeFile } = await loadFile()
    if (!main) {
      return { ready: false as const, reason: 'Found no stylesheet importing `@nuxt/ui` yet. Reload the page once your CSS is loaded.' }
    }
    const file = join(dirname(main), THEME_FILE)
    const exists = existsSync(file)
    const { doc, editable } = readThemeFile(exists ? readFileSync(file, 'utf8') : undefined)
    return {
      ready: true as const,
      framework: options.framework,
      main: relative(root, main),
      file: relative(root, file),
      exists,
      linked: importsThemeFile(readFileSync(main, 'utf8')),
      editable,
      doc,
      conflicts: findConflicts(main, root),
      aliases: EDITOR_ALIASES,
      defaults: { colors: DEFAULT_COLORS, radius: THEME_DEFAULTS.radius },
      palettes: EDITOR_PALETTES
    }
  }

  async function handle(req: IncomingMessage, res: ServerResponse) {
    // From the page the dev server serves only: another local app could reach it
    // otherwise, since Vite answers the preflight of any `localhost` origin
    const site = req.headers['sec-fetch-site']
    const origin = req.headers.origin
    if ((site && site !== 'same-origin') || (origin && new URL(origin).host !== req.headers.host)) {
      return send(res, 403, { error: 'Only the app\'s own page can use the theme editor.' })
    }
    if (req.method === 'GET') {
      return send(res, 200, await status())
    }
    if (req.method !== 'POST') {
      return send(res, 405, { error: 'GET or POST.' })
    }
    // JSON only, so a form on another site can't post without a preflight
    if (!req.headers['content-type']?.startsWith('application/json')) {
      return send(res, 415, { error: 'Expected JSON.' })
    }
    const { applyPatch, generateThemeFile } = await loadFile()
    const current = await status()
    if (!current.ready) {
      return send(res, 409, current)
    }
    const body = await readBody(req) as { link?: boolean, patch?: ThemeEditorPatch }

    if (body.link) {
      // An import of a file that isn't there would fail the build
      if (current.exists) {
        writeFileSync(main!, linkThemeFile(readFileSync(main!, 'utf8')))
      }
      return send(res, 200, await status())
    }

    if (!current.editable) {
      return send(res, 409, { ...current, error: `${current.file} was changed by hand, so the editor won't write over it.` })
    }
    let doc
    try {
      doc = applyPatch(current.doc, body.patch ?? {})
    } catch (error) {
      return send(res, 400, { ...current, error: (error as Error).message })
    }
    const css = generateThemeFile(doc)
    const file = join(dirname(main!), THEME_FILE)
    if (!existsSync(file) || readFileSync(file, 'utf8') !== css) {
      writeFileSync(file, css)
    }
    // A new file needs the import to show, the first change adds it
    if (!current.exists && !current.linked) {
      writeFileSync(main!, linkThemeFile(readFileSync(main!, 'utf8')))
    }
    return send(res, 200, await status())
  }

  return {
    name: 'nuxt:ui:theme-editor',
    enforce: 'pre',
    transformInclude: id => /\.css(?:\?|$)/.test(id) && !id.includes('/node_modules/'),
    transform(_, id) {
      // The source as written: `code` has been through Tailwind CSS already
      const path = id.replace(/\?.*$/, '')
      if (!main && existsSync(path) && importsNuxtUI(readFileSync(path, 'utf8'))) {
        main = path
      }
    },
    resolveId(id) {
      return id === THEME_EDITOR_CLIENT ? client : undefined
    },
    vite: {
      apply: 'serve',
      configResolved(config) {
        root = options.root ?? config.root
      },
      configureServer(server) {
        server.middlewares.use(THEME_EDITOR_ENDPOINT, (req, res) => {
          handle(req, res).catch(error => send(res, 500, { error: (error as Error).message }))
        })
      }
    }
  }
}
