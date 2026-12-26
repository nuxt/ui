import { mkdtemp, rm } from 'node:fs/promises'
import { join } from 'pathe'
import { loadNuxt } from '@nuxt/kit'
import type { Nuxt } from '@nuxt/schema'
import { afterAll, beforeAll, expect, it } from 'vitest'

let rootDir: string | undefined
let nuxt: Nuxt | undefined
let plugins: string[] = []

beforeAll(async () => {
  rootDir = await mkdtemp(join(process.cwd(), 'node_modules/.nuxt-ui-unocss-'))
  nuxt = await loadNuxt({
    cwd: rootDir,
    rcFile: false,
    ready: false,
    overrides: {
      workspaceDir: rootDir,
      telemetry: false,
      // A path for Nuxt to load it from its own file, the preset reads the stylesheets next to it
      modules: [join(process.cwd(), 'src/module.ts')],
      app: { head: { bodyAttrs: { class: 'overflow-hidden' } } },
      ui: { css: 'unocss', fonts: false, colorMode: false }
    }
  })
  await nuxt.ready()

  const config: { plugins?: any[] } = {}
  await nuxt.callHook('vite:extend', { config } as any)
  plugins = (config.plugins ?? []).flat(Infinity).map(plugin => plugin.name)
}, 20000)

afterAll(async () => {
  await nuxt?.close()
  if (rootDir) {
    await rm(rootDir, { recursive: true, force: true })
  }
})

it('registers UnoCSS in place of Tailwind CSS', () => {
  expect(plugins.some(name => name.startsWith('unocss:'))).toBe(true)
  expect(plugins.some(name => name.startsWith('@tailwindcss/vite'))).toBe(false)
})

it('links the stylesheet, which UnoCSS writes too late to inline', () => {
  expect(nuxt!.options.features.inlineStyles).toBe(false)

  const template = nuxt!.options.build.templates.find(template => template.filename === 'ui-unocss.mjs')
  const contents = template!.getContents!({ nuxt: nuxt! } as any)
  expect(contents).toContain('import \'uno.css\'')
  expect(contents).toMatch(/@unocss-include .*isolate.*overflow-hidden/)
})
