import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { dirname, join, relative } from 'pathe'
import type { UnpluginOptions } from 'unplugin'
import type { ThemeEditorPatch } from '../utils/theme-editor/file'
import { EDITOR_ALIASES, EDITOR_PALETTES, THEME_FILE, applyPatch, findConflicts, generateThemeFile, importsNuxtUI, importsThemeFile, linkThemeFile, readThemeFile } from '../utils/theme-editor/file'
import { DEFAULT_COLORS, THEME_DEFAULTS } from '../utils/theme-editor/types'

export const THEME_EDITOR_ENDPOINT = '/__nuxt-ui/theme'
export const THEME_EDITOR_CLIENT = 'virtual:nuxt-ui/theme-editor'

export interface ThemeEditorOptions {
  /** Nuxt UI's runtime directory, which holds the panel's script. */
  runtimeDir: string
  /** Vue adds the panel to `index.html`, Nuxt through a client plugin. */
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

  function status() {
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
      defaults: { colors: DEFAULT_COLORS, radius: THEME_DEFAULTS.radius, font: THEME_DEFAULTS.font },
      palettes: EDITOR_PALETTES
    }
  }

  async function handle(req: IncomingMessage, res: ServerResponse) {
    if (req.method === 'GET') {
      return send(res, 200, status())
    }
    if (req.method !== 'POST') {
      return send(res, 405, { error: 'GET or POST.' })
    }
    // JSON only: another site can't send it without a preflight, which this endpoint doesn't answer
    if (!req.headers['content-type']?.startsWith('application/json')) {
      return send(res, 415, { error: 'Expected JSON.' })
    }
    const current = status()
    if (!current.ready) {
      return send(res, 409, current)
    }
    const body = await readBody(req) as { link?: boolean, patch?: ThemeEditorPatch }

    if (body.link) {
      writeFileSync(main!, linkThemeFile(readFileSync(main!, 'utf8')))
      return send(res, 200, status())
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
    return send(res, 200, status())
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
      transformIndexHtml() {
        if (options.framework !== 'vue') {
          return
        }
        return [{ tag: 'script', attrs: { type: 'module', src: `/@id/${THEME_EDITOR_CLIENT}` }, injectTo: 'body' }]
      },
      configureServer(server) {
        server.middlewares.use(THEME_EDITOR_ENDPOINT, (req, res) => {
          handle(req, res).catch(error => send(res, 500, { error: (error as Error).message }))
        })
      }
    }
  }
}
