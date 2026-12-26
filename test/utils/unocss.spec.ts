import { readFileSync } from 'node:fs'
import { createJiti } from 'jiti'
import { join, normalize } from 'pathe'
import { createGenerator } from 'unocss'
import { describe, it, expect } from 'vitest'
import type { PresetNuxtUIOptions } from '../../src/runtime/css/unocss'

// The preset reads the stylesheets next to it, so it has to load from its own file
const jiti = createJiti(join(process.cwd(), 'test/utils/'))
const { parseTokens, presetNuxtUI, resolveFunctions, unwrapLayer } = await jiti.import<typeof import('../../src/runtime/css/unocss')>('../../src/runtime/css/unocss.ts')
const { createUnoIncludePlugin } = await jiti.import<typeof import('../../src/utils/unocss')>('../../src/utils/unocss.ts')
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

  it('writes the palette shades read as a variable', async () => {
    expect(await generate('{ color: \'var(--color-violet-400)\' }')).toMatch(/--color-violet-400:oklch/)
  })

  // The published stylesheets are minified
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

  it('leaves raw imports and other files as they are', () => {
    expect(reads('/app/pages/index.vue?raw')).toBe(false)
    expect(reads('/app/content/index.md')).toBe(false)
    expect(plugin.transform('<template />', '/app/index.vue')?.code).toBe('<template />\n<!-- @unocss-include -->\n')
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
