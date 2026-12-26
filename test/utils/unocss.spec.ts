import { readFileSync } from 'node:fs'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { consola } from 'consola'
import { createJiti } from 'jiti'
import { dirname, join, normalize } from 'pathe'
import { createGenerator } from 'unocss'
import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest'
import type { PresetNuxtUIOptions } from '../../src/runtime/css/unocss'

// The preset reads the stylesheets next to it, so it has to load from its own file
const jiti = createJiti(join(process.cwd(), 'test/utils/'))
const { parseTokens, presetNuxtUI, resolveFunctions, unwrapLayer } = await jiti.import<typeof import('../../src/runtime/css/unocss')>('../../src/runtime/css/unocss.ts')
const { applyUnoPrefix, createUnoFilesPlugin, createUnoIncludePlugin, createUnoVariablesPlugin, getServerSources } = await jiti.import<typeof import('../../src/utils/unocss')>('../../src/utils/unocss.ts')
const { default: ui } = await jiti.import<typeof import('../../src/vite')>('../../src/vite.ts')

// `pnpm run test:css` compares every class of the library with Tailwind CSS, these cover the rest
const runtime = join(normalize(process.cwd()), 'src/runtime')

async function generate(classes: string, options?: PresetNuxtUIOptions) {
  const uno = await createGenerator({ presets: presetNuxtUI(options) })
  return (await uno.generate(classes, { preflights: true })).css
}

describe('presetNuxtUI', () => {
  it('generates the semantic utilities', async () => {
    const css = await generate('text-muted bg-soft bg-primary/50 rounded-md')

    expect(css).toMatch(/\.text-muted\{color:var\(--ui-text-muted\)/)
    expect(css).toMatch(/\.bg-soft\{background-color:var\(--ui-bg-soft\)/)
    expect(css).toContain('.bg-primary\\/50{')
    expect(css).toContain('.rounded-md{')
  })

  it('writes the base styles without the functions of Tailwind CSS', async () => {
    const css = await generate('')

    expect(css).toContain('--ui-gutter:')
    expect(css).not.toMatch(/--spacing\(|--theme\(|@variant|@layer base/)
  })

  it('sorts the rules by variant, not by utility', async () => {
    const css = await generate('dark:p-1 disabled:bg-soft hover:bg-tint lg:p-2 md:p-3 p-4')
    const order = ['.p-4{', '.hover\\:bg-tint:hover{', '.disabled\\:bg-soft:disabled{', '.md\\:p-3{', '.lg\\:p-2{', '.dark\\:p-1:where'].map(rule => css.indexOf(rule))

    expect(order).not.toContain(-1)
    expect(order).toEqual([...order].sort((a, b) => a - b))
  })

  it('configures the colors', async () => {
    const css = await generate('text-brand', { colors: [{ primary: 'rose', brand: 'violet' }, { name: 'forest', primary: 'emerald' }] })

    expect(css).toContain('.text-brand{')
    expect(css).toMatch(/--ui-color-brand-500:/)
    expect(css).toContain('[data-theme="forest"]')
    await expect(generate('', { colors: { primary: 'nope' } })).rejects.toThrow('nope')
  })

  it('gives an added color its text shade, with a digit in its name too', async () => {
    expect(await generate('text-brand2', { colors: { brand2: 'violet' } })).toMatch(/\.text-brand2\{color:var\(--ui-brand2-text-strong/)
  })

  it('follows the `sm` breakpoint of the app in the base styles', async () => {
    const uno = await createGenerator({ presets: presetNuxtUI(), theme: { breakpoint: { sm: '50rem' } } as any })
    const { css } = await uno.generate('', { preflights: true })
    expect(css).toContain('(width >= 50rem)')
    expect(css).not.toContain('(width >= 40rem)')
  })

  it('keeps the text sizes of the app as they are', async () => {
    const uno = await createGenerator({ presets: presetNuxtUI(), theme: { text: { tiny: { fontSize: '0.625rem' } } } as any })
    expect((await uno.generate('text-tiny')).css).toContain('.text-tiny{')
  })

  it('writes the palette shades read as a variable', async () => {
    expect(await generate('{ color: \'var(--color-violet-400)\' }')).toMatch(/--color-violet-400:oklch/)
  })

  // The published stylesheets are minified
  it('writes every palette shade with `static`', async () => {
    const theme = readFileSync(join(process.cwd(), 'node_modules/tailwindcss/theme.css'), 'utf8')
    const css = await generate('', { static: true })

    for (const [name] of theme.matchAll(/--color-[\w-]+(?=:)/g)) {
      expect(css, name).toContain(`${name}:`)
    }
    expect(css).toContain('--color-primary-500:')
    expect(await generate('')).not.toContain('--color-red-500:')
  })

  it('reads minified stylesheets', () => {
    const minify = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/\s*([:{};])\s*/g, '$1')
    const tokens = readFileSync(join(runtime, 'css/tokens.css'), 'utf8')
    const base = minify(readFileSync(join(runtime, 'css/base.css'), 'utf8'))

    expect(parseTokens(minify(tokens))).toEqual(parseTokens(tokens))
    expect(unwrapLayer(resolveFunctions(base))).not.toMatch(/@layer base|--spacing\(|--theme\(/)
  })
})

describe('sources', () => {
  const plugin = createUnoIncludePlugin([runtime, '/app/node_modules/pkg/'])
  const reads = (id: string) => !!plugin.transform('', id)?.code.includes('@unocss-include')

  it('reads the app and our components, not the other packages', () => {
    expect(reads('/app/pages/index.vue')).toBe(true)
    expect(reads('/app/app.config.ts')).toBe(true)
    expect(reads(`${runtime}/components/Button.vue`)).toBe(true)
    expect(reads(`${runtime}/theme/button.ts`)).toBe(true)
    expect(reads('/app/node_modules/other/index.js')).toBe(false)
  })

  it('reads the packages it is given', () => {
    expect(reads('/app/node_modules/pkg/Card.vue')).toBe(true)
    expect(reads('/app/node_modules/pkg-other/Card.vue')).toBe(false)
  })

  it('reads them with the version Vite adds in dev', () => {
    expect(reads('/app/node_modules/pkg/theme.js?v=9a5f8b79')).toBe(true)
    expect(reads('/app/node_modules/other/index.js?v=9a5f8b79')).toBe(false)
  })

  it('leaves raw imports and other files as they are', () => {
    expect(reads('/app/pages/index.vue?raw')).toBe(false)
    expect(reads('/app/content/index.md')).toBe(false)
    expect(plugin.transform('<template />', '/app/index.vue')?.code).toBe('<template />\n<!-- @unocss-include -->\n')
  })
})

describe('prefix', () => {
  const generatePrefixed = async (code: string, id?: string) => {
    const uno = await createGenerator({ presets: presetNuxtUI(), shortcuts: { btn: 'p-4 hover:p-2' } })
    applyUnoPrefix(uno.config, 'tw', id => id.startsWith(runtime))
    return (await uno.generate(code, { id, preflights: true })).css
  }

  it('only reads the classes with the prefix', async () => {
    const css = await generatePrefixed('tw:text-muted tw:hover:p-1 tw:btn p-3 hover:p-5')

    expect(css).toContain('.tw\\:text-muted{')
    expect(css).toContain('.tw\\:hover\\:p-1:hover{')
    expect(css).toContain('.tw\\:btn{')
    expect(css).toContain('.tw\\:btn:hover{')
    expect(css).not.toMatch(/\.(?:p-3|hover\\:p-5)/)
  })

  it('adds it to the classes of our components', async () => {
    const css = await generatePrefixed(`const base = 'text-muted hover:p-1'`, `${runtime}/theme/button.ts`)

    expect(css).toContain('.tw\\:text-muted{')
    expect(css).toContain('.tw\\:hover\\:p-1:hover{')
  })

  it('adds it to the markers and the color scopes, not to the classes a variant names', async () => {
    const css = await generatePrefixed('tw:group-hover:p-1 tw:peer-disabled/name:p-2 tw:[.group_&]:p-3 tw:text-(--ui-accent)')

    expect(css).toContain(':where(.tw\\:group):hover')
    expect(css).toContain('.tw\\:peer\\/name:disabled~')
    expect(css).toContain('\n.group .tw')
    expect(css).toContain('.tw\\:\\[--ui-accent\\:var\\(--ui-primary\\)\\]')
    expect(css).not.toContain('.\\[--ui-accent')
  })

  it('still reads the palette shades of the stylesheets', async () => {
    expect(await generatePrefixed('var(--color-teal-500')).toMatch(/--colors?-teal-500:/)
  })
})

describe('files', () => {
  let root: string
  const setup = async (files: Record<string, string>) => {
    for (const [file, code] of Object.entries(files)) {
      await mkdir(dirname(join(root, file)), { recursive: true })
      await writeFile(join(root, file), code)
    }
    const extract = vi.fn(async (_code: string, _id?: string) => {})
    return { extract, context: { ready: Promise.resolve(), uno: { config: { presets: [] } }, extract }, read: () => extract.mock.calls.map(([code]) => code).sort() }
  }

  beforeEach(async () => {
    root = normalize(await mkdtemp(join(tmpdir(), 'nuxt-ui-unocss-')))
  })
  afterEach(() => rm(root, { recursive: true }))

  it('reads the files of the packages, not the ones they install', async () => {
    const { context, read } = await setup({ 'pkg/dist/index.mjs': 'script', 'pkg/Card.vue': 'component', 'pkg/dist/index.d.mts': 'types', 'pkg/node_modules/other/index.js': 'other', 'pkg/README.md': 'readme' })

    await createUnoFilesPlugin(context, { packages: () => [] }).configResolved({ root })
    expect(read()).toEqual([])

    await createUnoFilesPlugin(context, { packages: root => [join(root, 'pkg')] }).configResolved({ root })
    expect(read()).toEqual(['component', 'script'])
  })

  it('reads the content, again when it changes in dev', async () => {
    const { context, extract, read } = await setup({ 'content/index.md': 'page', 'content/data/nav.yml': 'nav', 'content/image.svg': 'image' })
    const plugin = createUnoFilesPlugin(context, { packages: () => [], content: [join(root, 'content')] })

    await plugin.configResolved({ root })
    expect(read()).toEqual(['nav', 'page'])

    const watcher = { add: vi.fn(), on: vi.fn() }
    plugin.configureServer({ watcher })
    const listener = watcher.on.mock.calls[0]![1]
    extract.mockClear()
    await Promise.all([listener('change', join(root, 'content/index.md')), listener('unlink', join(root, 'content/data/nav.yml')), listener('change', join(root, 'content/image.svg')), listener('change', join(root, 'other/index.md'))])
    expect(read()).toEqual(['page'])
  })

  it('reads the app and the components it uses only with server components', async () => {
    const sources = () => getServerSources([join(root, 'app')], { runtimeDir: runtime, componentPrefix: 'U', prefix: 'tw' })

    await setup({ 'app/app.vue': '<template><UBadge /></template>' })
    expect(await sources()).toEqual({ files: [], classes: [] })

    await setup({ 'app/components/Foo.server.vue': '<template><p class="p-4" /></template>' })
    const { files, classes } = await sources()
    expect(files).toEqual(expect.arrayContaining([join(root, 'app/components/Foo.server.vue'), join(runtime, 'components/Badge.vue')]))
    expect(files).not.toContain(join(runtime, 'components/Table.vue'))
    expect(classes).toContain('tw:font-medium')
    expect(classes).not.toContain('tw:min-w-full')
  })
})

describe('variables', () => {
  const setup = (presets: string[]) => {
    const extract = vi.fn(async () => {})
    return { extract, plugin: createUnoVariablesPlugin({ ready: Promise.resolve(), uno: { config: { presets: presets.map(name => ({ name })) } }, extract }) }
  }

  it('warns when the config of the app leaves the preset out', async () => {
    const warn = vi.spyOn(consola, 'warn').mockImplementation(() => {})

    await setup(['@nuxt/ui']).plugin.configResolved()
    expect(warn).not.toHaveBeenCalled()

    await setup(['@unocss/preset-wind4']).plugin.configResolved()
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('presetNuxtUI()'))
    warn.mockRestore()
  })

  it('reads the palette shades of the stylesheets, and nothing else', async () => {
    const { extract, plugin } = setup(['@nuxt/ui'])

    await plugin.transform('.flex { color: var(--color-teal-500) }', '/app/main.css')
    await plugin.transform('.flex { color: red }', '/app/other.css')
    await plugin.transform('const color = "var(--color-red-500)"', '/app/index.ts')
    expect(extract.mock.calls).toEqual([['var(--color-teal-500', '/app/main.css#nuxt-ui-variables']])
  })
})

describe('Vite plugin', () => {
  const names = async (options?: Parameters<typeof ui>[0]) => {
    const plugins = await Promise.all([ui({ dts: false, ...options })].flat(Infinity as 1) as any[])
    return plugins.flat(Infinity).map(plugin => plugin.name as string)
  }

  it('registers one engine', async () => {
    const [tailwind, unocss] = await Promise.all([names(), names({ css: 'unocss' })])

    expect(tailwind.some(name => name.startsWith('@tailwindcss/vite'))).toBe(true)
    expect(tailwind.some(name => name.startsWith('unocss:'))).toBe(false)
    expect(unocss.some(name => name.startsWith('@tailwindcss/vite'))).toBe(false)
    expect(unocss.some(name => name.startsWith('unocss:'))).toBe(true)
  })
})
