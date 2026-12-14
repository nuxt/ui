import { randomUUID } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { dirname, join, relative } from 'pathe'
import type { UnpluginOptions } from 'unplugin'
import type { ThemeEditorPatch } from '../utils/theme-editor/file'
import { THEME_FILE, importsNuxtUI, importsThemeFile, linkThemeFile } from '../utils/theme-editor/stylesheet'

// The theme document and its CSS, loaded once the editor is used
const loadFile = () => import('../utils/theme-editor/file')
type ThemeFileModule = Awaited<ReturnType<typeof loadFile>>

export const THEME_EDITOR_ENDPOINT = '/__nuxt-ui/theme'
export const THEME_EDITOR_CLIENT = 'virtual:nuxt-ui/theme-editor'
const RESOLVED_CLIENT = `\0${THEME_EDITOR_CLIENT}`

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

/** An error the panel shows as is, in the shape of a status that isn't ready. */
function fail(res: ServerResponse, status: number, reason: string) {
  if (!res.headersSent) {
    send(res, status, { ready: false, reason })
  }
}

// Vite's own default for `server.cors`: the page on any local port
const LOCAL_ORIGIN = /^https?:\/\/(?:(?:[^:]+\.)?localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/

type OriginRule = string | RegExp

/**
 * The origins whose pages may use the editor: local ones, and the ones `server.cors`
 * names, a backend's `APP_URL` for instance. Not `cors: true`, which lets any
 * site read the module that carries the token.
 */
export function editorOrigins(cors: unknown): OriginRule[] {
  const origin = cors && typeof cors === 'object' ? (cors as { origin?: unknown }).origin : undefined
  const rules = (Array.isArray(origin) ? origin : [origin]).filter((rule): rule is OriginRule => (typeof rule === 'string' && rule !== '*') || rule instanceof RegExp)
  return [LOCAL_ORIGIN, ...rules]
}

/** A request with no `Origin` or the endpoint's own host is the dev server's own page. */
export function isEditorOrigin(origin: string | undefined, host: string | undefined, rules: OriginRule[]): boolean {
  if (!origin) {
    return true
  }
  try {
    if (new URL(origin).host === host) {
      return true
    }
  } catch {
    return false
  }
  return rules.some(rule => typeof rule === 'string' ? rule === origin : rule.test(origin))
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
  // Only a page that loaded the panel from this dev server knows it: the endpoint can be
  // on another origin than the page, a Laravel view's for instance, so the origin can't tell
  const token = randomUUID()
  let root = process.cwd()
  // The stylesheet that imports `@nuxt/ui`, found as Vite loads it
  let main: string | undefined
  // One request at a time, so a write never works from a file another one changed
  let queue: Promise<unknown> = Promise.resolve()
  let origins: OriginRule[] = [LOCAL_ORIGIN]

  function status(file: ThemeFileModule) {
    // A stylesheet renamed or moved is found again the next time Vite loads it
    if (main && !existsSync(main)) {
      main = undefined
    }
    if (!main) {
      return { ready: false as const, reason: 'Found no stylesheet importing `@nuxt/ui` yet. Reload the page once your CSS is loaded.' }
    }
    const path = join(dirname(main), THEME_FILE)
    const exists = existsSync(path)
    const { doc, editable } = file.readThemeFile(exists ? readFileSync(path, 'utf8') : undefined)
    const palettes = file.findPalettes(main, root)
    return {
      ready: true as const,
      framework: options.framework,
      main: relative(root, main),
      file: relative(root, path),
      exists,
      linked: importsThemeFile(readFileSync(main, 'utf8')),
      editable,
      doc,
      conflicts: file.findConflicts(main, root),
      aliases: file.EDITOR_ALIASES,
      defaults: { colors: file.DEFAULT_COLORS, radius: file.THEME_DEFAULTS.radius },
      schema: file.EDITOR_SCHEMA,
      palettes
    }
  }

  async function handle(req: IncomingMessage, res: ServerResponse) {
    // The token alone isn't enough: with `server.cors: true`, any site can read it
    if (!isEditorOrigin(req.headers.origin, req.headers.host, origins)) {
      return fail(res, 403, 'The theme editor only answers pages from this machine or the origins `server.cors` allows.')
    }
    if (req.headers['x-nuxt-ui-theme-editor'] !== token) {
      return fail(res, 403, 'Only the panel this dev server loaded can use the theme editor. Reload the page.')
    }
    if (req.method !== 'GET' && req.method !== 'POST') {
      return fail(res, 405, 'GET or POST.')
    }
    // Read before anything else, so nothing waits between reading the file and writing it
    const body = req.method === 'POST' ? await readBody(req) as { link?: boolean, patch?: ThemeEditorPatch } : undefined
    const file = await loadFile()
    const current = status(file)
    if (!body || !current.ready) {
      return send(res, 200, current)
    }

    if (body.link) {
      // An import of a file that isn't there would fail the build
      if (current.exists) {
        writeFileSync(main!, linkThemeFile(readFileSync(main!, 'utf8')))
      }
      return send(res, 200, status(file))
    }

    if (!current.editable) {
      return send(res, 409, { ...current, error: `${current.file} was changed by hand, so the editor won't write over it.` })
    }
    let doc
    try {
      doc = file.applyPatch(current.doc, body.patch ?? {}, current.palettes)
    } catch (error) {
      return send(res, 400, { ...current, error: (error as Error).message })
    }
    const css = file.generateThemeFile(doc)
    const path = join(dirname(main!), THEME_FILE)
    if (!existsSync(path) || readFileSync(path, 'utf8') !== css) {
      writeFileSync(path, css)
    }
    // A new file needs the import to show, the first change adds it
    if (!current.exists && !current.linked) {
      writeFileSync(main!, linkThemeFile(readFileSync(main!, 'utf8')))
    }
    return send(res, 200, status(file))
  }

  return {
    name: 'nuxt:ui:theme-editor',
    enforce: 'pre',
    transformInclude: id => /\.css(?:\?|$)/.test(id) && !id.includes('/node_modules/'),
    transform(_, id) {
      // The source as written: `code` has been through Tailwind CSS already
      const path = id.replace(/\?.*$/, '')
      if ((!main || !existsSync(main)) && existsSync(path) && importsNuxtUI(readFileSync(path, 'utf8'))) {
        main = path
      }
    },
    resolveId(id) {
      return id === THEME_EDITOR_CLIENT ? RESOLVED_CLIENT : undefined
    },
    loadInclude: id => id === RESOLVED_CLIENT,
    load(id) {
      if (id !== RESOLVED_CLIENT || !client) {
        return
      }
      // The endpoint on the module's own origin: the dev server, wherever the page comes from.
      // Not `new URL(path, import.meta.url)`, which Vite takes for an asset
      return `import { start } from ${JSON.stringify(client)}
start({ endpoint: new URL(import.meta.url).origin + ${JSON.stringify(THEME_EDITOR_ENDPOINT)}, token: ${JSON.stringify(token)} })
`
    },
    vite: {
      apply: 'serve',
      configResolved(config) {
        root = options.root ?? config.root
      },
      configureServer(server) {
        origins = editorOrigins(server.config.server.cors)
        server.middlewares.use(THEME_EDITOR_ENDPOINT, (req, res) => {
          queue = queue.then(() => handle(req, res)).catch(error => fail(res, 500, (error as Error).message))
        })
      }
    }
  }
}
