import { describe, it, expect, vi } from 'vitest'
import { join } from 'pathe'
import AutoImportPlugin from '../../src/plugins/auto-import'
import { publicComposables } from '../../src/imports'
import * as composables from '../../src/runtime/composables'

const runtimeDir = join(process.cwd(), 'src/runtime')

// `src/unplugin` resolves `runtimeDir` from `import.meta.url`, which is not a file url under happy-dom.
vi.mock('../../src/unplugin', () => ({ runtimeDir: join(process.cwd(), 'src/runtime') }))

// The UI SDK helpers an app reaches through Nuxt UI, never through `@ui-sdk/vue`
const helpers = {
  controllers: ['createToaster'],
  defineShortcuts: ['useShortcutHint'],
  useAsyncOptions: ['useAsyncOptions', 'createAsyncOptions']
}

async function transform(code: string) {
  const plugin = AutoImportPlugin({ autoImport: { dts: false } } as any, { framework: 'vite' } as any) as any
  const result = await plugin.transform.handler.call({}, code, join(process.cwd(), 'app.ts'))
  return typeof result === 'string' ? result : result?.code ?? ''
}

describe('auto-imports', () => {
  it.each(Object.entries(publicComposables))('finds every name listed for `%s` in its file', async (file, names) => {
    const module = await import(`../../src/runtime/composables/${file}.ts`)

    for (const name of names) {
      // `agentTools` is the list of tool definitions, every other name a function
      expect(module[name], name).toBeTypeOf(name === 'agentTools' ? 'object' : 'function')
    }
  })

  it.each(Object.entries(helpers))('lists the UI SDK helpers of `%s`', (file, names) => {
    expect(publicComposables[file]).toEqual(expect.arrayContaining(names))
  })

  it('exports the UI SDK helpers from `@nuxt/ui/composables`', () => {
    for (const name of [...Object.values(helpers).flat(), 'formatShortcut', 'ariaKeyshortcuts']) {
      expect((composables as Record<string, unknown>)[name], name).toBeTypeOf('function')
    }
    expect(composables.shortcuts.setScope).toBeTypeOf('function')
    expect(composables.shortcuts.list).toBeTypeOf('function')
  })

  // The Nuxt module adds the same list with `addImports`, from the same files
  it('imports the UI SDK helpers in the Vue plugin', async () => {
    for (const [file, names] of Object.entries(helpers)) {
      const code = await transform(names.map(name => `${name}()`).join('\n'))

      expect(code).toContain(join(runtimeDir, 'composables', file))
      for (const name of names) {
        expect(code).toMatch(new RegExp(`import \\{[^}]*\\b${name}\\b`))
      }
    }
  })
})
