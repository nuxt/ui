import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'pathe'
import { afterEach, describe, expect, it } from 'vitest'
import { getOptimizeDepsInclude } from '../../src/utils/optimize-deps'

const dirs: string[] = []

afterEach(() => {
  dirs.splice(0).forEach(dir => rmSync(dir, { recursive: true, force: true }))
})

function writePackage(dir: string, name: string, exports?: Record<string, string>) {
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ name, exports }))
}

function link(target: string, path: string) {
  mkdirSync(dirname(path), { recursive: true })
  symlinkSync(target, path, 'dir')
}

// The isolated layout of pnpm: the app has `@nuxt/ui`, our dependencies sit next to its real directory
function createPnpmApp({ ui = true, hoisted = false } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'nuxt-ui-optimize-deps-'))
  dirs.push(root)
  const store = join(root, 'node_modules/.pnpm/@nuxt+ui/node_modules')
  writePackage(join(store, '@nuxt/ui'), '@nuxt/ui')
  writePackage(join(store, '@ui-sdk/core'), '@ui-sdk/core', { '.': './index.js', './menu': './menu.js', './layer.css': './layer.css', './testing': './testing.js', './package.json': './package.json' })
  writePackage(join(store, '@ui-sdk/vue'), '@ui-sdk/vue', { '.': './index.js', './agent': './agent.js', './nuxt': './nuxt.js' })
  if (ui) {
    link(join(store, '@nuxt/ui'), join(root, 'node_modules/@nuxt/ui'))
  }
  if (hoisted) {
    link(join(store, '@ui-sdk/core'), join(root, 'node_modules/@ui-sdk/core'))
  }

  return { root, runtimeDir: join(store, '@nuxt/ui/dist/runtime') }
}

describe('getOptimizeDepsInclude', () => {
  it('reaches every browser entry of our UI SDK packages through `@nuxt/ui`', () => {
    const { root, runtimeDir } = createPnpmApp()

    expect(getOptimizeDepsInclude(runtimeDir, root)).toEqual([
      '@nuxt/ui > @ui-sdk/core',
      '@nuxt/ui > @ui-sdk/core/menu',
      '@nuxt/ui > @ui-sdk/vue',
      '@nuxt/ui > @ui-sdk/vue/agent'
    ])
  })

  it('falls back to a hoisted package when the app has no `@nuxt/ui` of its own', () => {
    const { root, runtimeDir } = createPnpmApp({ ui: false, hoisted: true })

    expect(getOptimizeDepsInclude(runtimeDir, root)).toEqual(['@ui-sdk/core', '@ui-sdk/core/menu'])
  })

  it('includes nothing Vite can\'t resolve', () => {
    const { root, runtimeDir } = createPnpmApp({ ui: false })

    expect(getOptimizeDepsInclude(runtimeDir, root)).toEqual([])
  })

  it('lists the entries of the installed UI SDK', () => {
    const include = getOptimizeDepsInclude(join(process.cwd(), 'src/runtime'), join(process.cwd(), 'playgrounds/nuxt'))

    expect(include).toContain('@nuxt/ui > @ui-sdk/core/combobox')
    expect(include).toContain('@nuxt/ui > @ui-sdk/vue/agent')
    expect(include.some(id => /\/(?:nuxt|testing|package\.json|[\w-]+\.css)$/.test(id))).toBe(false)
  })
})
