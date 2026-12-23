import { cpSync, mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'
import { join } from 'pathe'
import { describe, it, expect, afterAll } from 'vitest'
import colors from 'tailwindcss/colors'
import { getTemplates } from '../../src/templates'
import { defaultOptions, getDefaultConfig } from '../../src/utils/defaults'

// Tailwind's compiler and scanner, resolved through `@tailwindcss/vite`, which depends on both
const vite = createRequire(join(process.cwd(), 'package.json')).resolve('@tailwindcss/vite')
const load = (name: string) => import(pathToFileURL(createRequire(vite).resolve(name)).href)

const runtime = join(process.cwd(), 'src/runtime')
// Its real path, as the module resolves it (`/var` is a symlink on macOS, the
// Windows temp dir a short `RUNNER~1` name only the native call expands)
const app = realpathSync.native(mkdtempSync(join(tmpdir(), 'nuxt-ui-sources-')))
// Installed the way users get it: under `node_modules`, which Tailwind treats as ignored
const dist = join(app, 'node_modules/@nuxt/ui/dist')

mkdirSync(join(dist, 'runtime/components'), { recursive: true })
cpSync(join(runtime, 'css'), join(dist, 'runtime/css'), { recursive: true })
cpSync(join(runtime, 'theme'), join(dist, 'runtime/theme'), { recursive: true })
// The `./colors` export, pointing at the source the test copies
writeFileSync(join(dist, '../package.json'), JSON.stringify({ name: '@nuxt/ui', type: 'module', exports: { './colors': './dist/runtime/css/colors.ts' } }))
symlinkSync(join(process.cwd(), 'node_modules/tailwindcss'), join(app, 'node_modules/tailwindcss'))

afterAll(() => rmSync(app, { recursive: true, force: true }))

async function build(overrides: Record<string, any>, vue?: { detectedComponents?: Set<string> }, css = '', before = '') {
  const options = { ...defaultOptions, ...overrides }
  const templates = getTemplates(options as any, getDefaultConfig(options.tailwindPrefix), undefined, (...paths: string[]) => join(dist, ...paths), vue)
  for (const filename of ['ui.css', 'ui.base.css']) {
    writeFileSync(join(app, filename), await templates.find(template => template.filename === filename)!.getContents!({} as any))
  }

  const { compile } = await load('@tailwindcss/node')
  const { Scanner } = await load('@tailwindcss/oxide')
  const tailwind = overrides.tailwindPrefix ? `@import "tailwindcss" prefix(${overrides.tailwindPrefix});` : '@import "tailwindcss";'
  const compiler = await compile(`${tailwind}\n${before}\n@import "${join(dist, 'runtime/css/index.css')}";\n${css}`, {
    base: app,
    onDependency: () => {},
    customCssResolver: async (id: string) => id.startsWith('#build/') ? join(app, id.slice('#build/'.length)) : undefined
  })

  return compiler.build(new Scanner({ sources: compiler.sources }).scan()) as string
}

// `animate-pulse` only comes from the Skeleton theme
describe('package sources', () => {
  it('scans every theme by default', async () => {
    expect(await build({})).toContain('.animate-pulse')
  })

  it('leaves out the themes detection didn\'t find', async () => {
    const css = await build({ componentDetection: true }, { detectedComponents: new Set(['Button']) })

    expect(css).toContain('.rounded-md')
    expect(css).not.toContain('.animate-pulse')
  })

  // What covers other content paints the translucent fill over the page color
  it('builds the opaque fills over the page color, the floating layer\'s inside one', async () => {
    const css = await build({})

    expect(css).toContain(`.bg-opaque-soft {
    background-color: var(--ui-layer-bg-default, var(--ui-bg-default));
    background-image: linear-gradient(var(--ui-bg-soft), var(--ui-bg-soft));`)
    expect(css).toContain(`.bg-opaque-accent-soft {
    background-color: var(--ui-layer-bg-default, var(--ui-bg-default));`)
  })

  it('keeps the opaque borders of a floating layer on itself and its arrow', async () => {
    const css = await build({})

    expect(css).toContain(`--ui-layer-bg-default: var(--ui-bg-overlay);
    --ui-layer-border-default: var(--ui-overlay-border-default);
    --ui-layer-border-strong: var(--ui-overlay-border-strong);
    & > :not([data-slot$='-arrow'], :has(> [data-slot$='-arrow'])) {
      --ui-layer-border-default: initial;
      --ui-layer-border-strong: initial;`)
  })
})

describe('colors plugin', () => {
  // The root block's alias rules, which also reach a themed element at zero specificity
  const light = ':root, :host, .light, :where([data-theme]:not([data-theme="light"], [data-theme="dark"]))'
  const dark = '.dark, :where(.dark [data-theme]:not([data-theme="light"], [data-theme="dark"]))'
  const escape = (selector: string) => selector.replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')
  // The rule with that selector that sets the alias shades, not Tailwind's own `:root` tokens
  const rule = (css: string, selector: string) => [...css.matchAll(new RegExp(`${escape(selector)} \\{([^}]*)\\}`, 'g'))]
    .map(match => match[1]!)
    .find(body => /^\s*--ui-color-/m.test(body)) ?? ''
  // The plugin's own alias rule, told apart from the defaults by the value it sets
  const aliasRule = (css: string, selector: string, declaration: string) => [...css.matchAll(new RegExp(`${escape(selector)} \\{([^}]*)\\}`, 'g'))]
    .map(match => match[1]!)
    .find(body => body.includes(declaration)) ?? ''

  it('gives each alias its default palette at zero specificity, without the plugin', async () => {
    const css = await build({})
    const defaults = rule(css, ':where(:root, :host)')

    expect(defaults).toContain(`--ui-color-primary-500: var(--color-sky-500, ${colors.sky[500]});`)
    expect(defaults).toContain(`--ui-color-neutral-950: var(--color-gray-950, ${colors.gray[950]});`)
    // Tailwind outputs the palettes the defaults read
    expect(css).toContain(`--color-sky-500: ${colors.sky[500]};`)
  })

  it('falls back to the palette values when you reset the colors before the import', async () => {
    const css = await build({}, undefined, '', '@theme { --color-*: initial; }')

    expect(rule(css, ':where(:root, :host)')).toContain(`--ui-color-primary-500: var(--color-sky-500, ${colors.sky[500]});`)
    expect(css).not.toContain(`--color-sky-500: ${colors.sky[500]};`)
    // Nuxt UI's own tokens come after the reset, so their utilities stay
    expect(css).toContain('background-color: var(--ui-accent)')
  })

  it('follows a palette you override in `@theme`', async () => {
    const css = await build({}, undefined, '@theme static { --color-sky-500: #0EA5E9; }')

    expect(css).toContain('--color-sky-500: #0EA5E9;')
    expect(rule(css, ':where(:root, :host)')).toContain('--ui-color-primary-500: var(--color-sky-500,')
  })

  it('points the aliases you pass at their palette', async () => {
    const css = await build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: indigo; neutral: neutral; }')
    const set = rule(css, ':root, :host')

    expect(set).toContain(`--ui-color-primary-500: ${colors.indigo[500]};`)
    // Tailwind's own neutral palette, which the `neutral` alias takes over
    expect(set).toContain(`--ui-color-neutral-500: ${colors.neutral[500]};`)
    expect(set).not.toContain('--ui-color-secondary')
  })

  it('points an alias at the shades you pick, for light and dark mode', async () => {
    const css = await build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: neutral 900 200; secondary: "indigo" 600 600; }')

    expect(rule(css, ':root, :host')).toContain(`--ui-color-secondary-500: ${colors.indigo[500]};`)
    expect(aliasRule(css, light, '--ui-primary: var(--ui-color-primary-900);')).toContain('--ui-secondary: var(--ui-color-secondary-600);')
    expect(aliasRule(css, dark, '--ui-primary: var(--ui-color-primary-200);')).toContain('--ui-secondary: var(--ui-color-secondary-600);')
  })

  it('takes `black` and `white` as shades, and shades without a palette', async () => {
    const css = await build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: neutral black 200; neutral: white black; }')

    expect(rule(css, ':root, :host')).toContain(`--ui-color-primary-500: ${colors.neutral[500]};`)
    expect(rule(css, ':root, :host')).not.toContain('--ui-color-neutral-')
    expect(aliasRule(css, light, '--ui-primary: black;')).toContain('--ui-neutral: white;')
    expect(aliasRule(css, dark, '--ui-primary: var(--ui-color-primary-200);')).toContain('--ui-neutral: black;')
  })

  it('points `neutral` at the shades you pick too', async () => {
    const css = await build({}, undefined, '@plugin "@nuxt/ui/colors" { neutral: zinc 800 100; }')

    expect(aliasRule(css, light, '--ui-neutral: var(--ui-color-neutral-800);')).not.toBe('')
    expect(aliasRule(css, dark, '--ui-neutral: var(--ui-color-neutral-100);')).not.toBe('')
  })

  it('resolves the palette with a Tailwind prefix', async () => {
    const css = await build({ tailwindPrefix: 'tw' }, undefined, '@plugin "@nuxt/ui/colors" { primary: indigo; }')

    expect(rule(css, ':root, :host')).toContain(`--ui-color-primary-500: ${colors.indigo[500]};`)
  })

  it('rejects an alias outside the set, a missing palette, another alias and a wrong shade', async () => {
    await expect(build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: brand; }')).rejects.toThrow('`primary: brand` isn\'t a Tailwind palette. A palette has shades from 50 to 950')
    await expect(build({}, undefined, '@plugin "@nuxt/ui/colors" { neutral: zinx; }')).rejects.toThrow('`neutral: zinx` isn\'t a Tailwind palette, did you mean `zinc`? A palette')
    await expect(build({}, undefined, '@theme { --color-brand-500: #ef4444; }\n@plugin "@nuxt/ui/colors" { primary: brand; }')).rejects.toThrow('`--color-brand-50` is missing')
    await expect(build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: #5865f2; }')).rejects.toThrow('set `--ui-primary` in your CSS')
    await expect(build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: primary; }')).rejects.toThrow('`primary: primary` points a color alias at another')
    await expect(build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: indigo 550; }')).rejects.toThrow('`primary: indigo 550` takes a palette and two shades')
    await expect(build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: indigo 050; }')).rejects.toThrow('`primary: indigo 050` takes a palette and two shades')
    await expect(build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: indigo 600; }')).rejects.toThrow('`primary: indigo 600` takes a palette and two shades')
    await expect(build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: black; }')).rejects.toThrow('`primary: black` takes a palette and two shades')
  })

  it('lists every color it rejects in one error', async () => {
    await expect(build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: red2; tertiary: rose2; }')).rejects.toThrow(/^\[@nuxt\/ui\] `primary: red2` isn't a Tailwind palette, did you mean `red`\?.*\n\[@nuxt\/ui\] `tertiary: rose2` isn't a Tailwind palette, did you mean `rose`\?/)
  })

  it('gives an alias on a gray palette neutral\'s surface roles', async () => {
    const gray = await build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: neutral 900 50; }')
    expect(gray).toContain(':root, :host, .light, .dark, :where([data-theme]:not([data-theme="light"], [data-theme="dark"])) {')
    expect(gray).toContain('--ui-primary-bg-soft: var(--ui-bg-soft);')
    // its strong text is `text-strong`, like neutral's
    expect(gray).toContain('--ui-primary-text-strong: var(--ui-text-strong);')
    // neutral's hover mixes the color itself, so primary's mixes primary
    expect(gray).toContain('--ui-primary-bg-hover: color-mix(in oklab, var(--ui-primary) 90%, transparent);')
    // like neutral's, its focus keeps 25% and doesn't follow `--ui-accent-outline-focus-mix`
    expect(gray).toContain('--ui-primary-outline-focus: color-mix(in oklab, var(--ui-primary) 25%, transparent);')
    // a role neutral leaves to its recipe stays on it
    expect(gray).not.toContain('--ui-primary-text-contrast:')

    const samePalette = await build({}, undefined, '@plugin "@nuxt/ui/colors" { secondary: brand; neutral: brand; }', '@theme { --color-brand-50: #fafafa; --color-brand-100: #f5f5f5; --color-brand-200: #e5e5e5; --color-brand-300: #d4d4d4; --color-brand-400: #a3a3a3; --color-brand-500: #737373; --color-brand-600: #525252; --color-brand-700: #404040; --color-brand-800: #262626; --color-brand-900: #171717; --color-brand-950: #0a0a0a; }')
    expect(samePalette).toContain('--ui-secondary-bg-soft:')

    const colored = await build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: indigo; }')
    expect(colored).not.toContain('--ui-primary-bg-soft:')
  })

  describe('a named theme', () => {
    const theme = (options: string) => `@plugin "@nuxt/ui/colors" { primary: indigo; secondary: zinc; tertiary: rose; }\n@plugin "@nuxt/ui/colors" { name: forest; ${options} }`
    const forest = '[data-theme="forest"]'
    const inside = (mode: string) => `[data-theme="forest"] :where(${mode}:not([data-theme]:not([data-theme="light"], [data-theme="dark"])))`
    const forestLight = `[data-theme="forest"], ${inside('.light')}`
    const forestDark = `[data-theme="forest"]:where(.dark, .dark *), ${inside('.dark')}`
    const forestRoles = `[data-theme="forest"], ${inside('.light')}, ${inside('.dark')}`

    it('writes its palettes and shades to its element, after the page\'s', async () => {
      const css = await build({}, undefined, theme('primary: emerald 600 300; neutral: olive;'))

      expect(rule(css, ':root, :host')).toContain(`--ui-color-primary-500: ${colors.indigo[500]};`)
      expect(rule(css, forest)).toContain(`--ui-color-primary-500: ${colors.emerald[500]};`)
      expect(rule(css, forest)).toContain(`--ui-color-neutral-500: ${colors.olive[500]};`)
      expect(aliasRule(css, forestLight, '--ui-primary:')).toContain('--ui-primary: var(--ui-color-primary-600);')
      expect(aliasRule(css, forestDark, '--ui-primary:')).toContain('--ui-primary: var(--ui-color-primary-300);')
      expect(css.indexOf(`${forest} {`)).toBeGreaterThan(css.indexOf(':root, :host {\n    --ui-color-primary-50'))
    })

    it('resolves the aliases and the surface tokens again on any themed element, at zero specificity', async () => {
      const css = await build({}, undefined, theme('primary: emerald;'))

      expect(aliasRule(css, ':where(:root, :host, .light, [data-theme]:not([data-theme="light"], [data-theme="dark"]))', '--ui-primary:')).toContain('--ui-primary: var(--ui-color-primary-500);')
      expect(aliasRule(css, ':where(:root, :host, .light, [data-theme]:not([data-theme="light"], [data-theme="dark"]))', '--ui-text-default:')).toContain('--ui-bg-soft:')
      expect(aliasRule(css, ':where(.dark, .dark [data-theme]:not([data-theme="light"], [data-theme="dark"]))', '--ui-text-default:')).toContain('--ui-bg-default: var(--ui-color-neutral-950);')
      expect(aliasRule(css, ':where([data-theme]:not([data-theme="light"], [data-theme="dark"]))', 'color:')).toContain('color: var(--ui-text-default);')
    })

    it('states the default shades of a color it names, not the page\'s', async () => {
      const css = await build({}, undefined, '@plugin "@nuxt/ui/colors" { primary: indigo 700 300; neutral: zinc 800 100; }\n@plugin "@nuxt/ui/colors" { name: forest; primary: emerald; neutral: olive; }')

      expect(aliasRule(css, forestLight, '--ui-primary:')).toContain('--ui-primary: var(--ui-color-primary-500);')
      expect(aliasRule(css, forestLight, '--ui-neutral:')).toContain('--ui-neutral: var(--ui-color-neutral-900);')
      expect(aliasRule(css, forestDark, '--ui-primary:')).toContain('--ui-primary: var(--ui-color-primary-400);')
      expect(aliasRule(css, forestDark, '--ui-neutral:')).toContain('--ui-neutral: var(--ui-color-neutral-50);')
    })

    it('drops the neutral roles of a color it moves off a gray, and keeps them on one', async () => {
      const css = await build({}, undefined, theme('primary: stone; secondary: amber;'))

      // its one rule, `@supports` blocks included
      const start = css.indexOf(`${forestRoles} {`)
      const own = css.slice(start, css.indexOf('\n  }\n', start))
      expect(own).toContain('--ui-secondary-bg-soft: initial;')
      expect(own).toContain('--ui-primary-bg-soft: var(--ui-bg-soft);')
    })

    it('keeps its shades and roles on a `.light` or `.dark` element inside it', async () => {
      const css = await build({}, undefined, theme('primary: stone 700 300; secondary: amber;'))

      expect(aliasRule(css, forestLight, '--ui-primary:')).toContain('--ui-primary: var(--ui-color-primary-700);')
      expect(aliasRule(css, forestDark, '--ui-primary:')).toContain('--ui-primary: var(--ui-color-primary-300);')
      const start = css.indexOf(`${forestRoles} {`)
      expect(css.slice(start, css.indexOf('\n  }\n', start))).toContain('--ui-secondary-bg-soft: initial;')
      // after the page's own `.light` and `.dark` rules, at the same specificity
      expect(css.indexOf(`${forestDark} {`)).toBeGreaterThan(css.indexOf(`${dark} {`))
    })

    it('takes shades alone for a color the page adds', async () => {
      const css = await build({}, undefined, theme('tertiary: 700 300;'))

      expect(aliasRule(css, forestLight, '--ui-tertiary:')).toContain('--ui-tertiary: var(--ui-color-tertiary-700);')
      expect(aliasRule(css, forestDark, '--ui-tertiary:')).toContain('--ui-tertiary: var(--ui-color-tertiary-300);')
    })

    it('repoints a color the page adds, and adds none', async () => {
      const css = await build({}, undefined, theme('tertiary: teal;'))

      expect(rule(css, forest)).toContain(`--ui-color-tertiary-500: ${colors.teal[500]};`)
      // the page's scope class, written once
      expect(css.match(/\.\\\[--ui-accent\\:var\\\(--ui-tertiary\\\)\\\] \{/g)).toHaveLength(1)
      await expect(build({}, undefined, theme('quaternary: teal;'))).rejects.toThrow('`quaternary` isn\'t a color of the page, and the `forest` theme can\'t add one')
    })

    it('rejects a name that isn\'t one, and the color mode\'s', async () => {
      await expect(build({}, undefined, theme('').replace('forest', 'Forest'))).rejects.toThrow('`name: Forest` can\'t name a theme')
      await expect(build({}, undefined, theme('').replace('forest', 'dark'))).rejects.toThrow('`light` and `dark` are the color mode')
    })

    it('keeps its selector with a Tailwind prefix', async () => {
      const css = await build({ tailwindPrefix: 'tw' }, undefined, theme('primary: emerald;'))

      expect(rule(css, forest)).toContain(`--ui-color-primary-500: ${colors.emerald[500]};`)
    })
  })

  describe('an added color', () => {
    const plugin = (options: string, css = '') => `@plugin "@nuxt/ui/colors" { ${options} }\n${css}`

    it('takes a palette and the shades it uses, 500 and 400 by default', async () => {
      const css = await build({}, undefined, plugin('tertiary: indigo; quaternary: brand 700 300;'), '@theme { --color-brand-50: #fafafa; --color-brand-100: #f5f5f5; --color-brand-200: #e5e5e5; --color-brand-300: #d4d4d4; --color-brand-400: #a3a3a3; --color-brand-500: #737373; --color-brand-600: #525252; --color-brand-700: #404040; --color-brand-800: #262626; --color-brand-900: #171717; --color-brand-950: #0a0a0a; }')

      expect(rule(css, ':root, :host')).toContain(`--ui-color-tertiary-500: ${colors.indigo[500]};`)
      expect(rule(css, ':root, :host')).toContain('--ui-color-quaternary-700: #404040;')
      expect(aliasRule(css, light, '--ui-tertiary:')).toContain('--ui-tertiary: var(--ui-color-tertiary-500);')
      expect(aliasRule(css, dark, '--ui-tertiary:')).toContain('--ui-tertiary: var(--ui-color-tertiary-400);')
      expect(aliasRule(css, light, '--ui-quaternary:')).toContain('--ui-quaternary: var(--ui-color-quaternary-700);')
      expect(aliasRule(css, dark, '--ui-quaternary:')).toContain('--ui-quaternary: var(--ui-color-quaternary-300);')
    })

    it('writes the scopes the engine puts on components, which no stylesheet lists', async () => {
      const css = await build({}, undefined, plugin('tertiary: indigo;'))

      const accent = aliasRule(css, '.\\[--ui-accent\\:var\\(--ui-tertiary\\)\\]', '--ui-accent:')
      expect(accent).toContain('--ui-accent: var(--ui-tertiary);')
      // every role `primary` has, on the color's own variables
      expect(accent).toContain('--ui-accent-bg-soft: var(--ui-tertiary-bg-soft);')
      expect(accent).toContain('--ui-accent-text-contrast: var(--ui-tertiary-text-contrast);')
      expect(accent).toContain('--ui-accent-outline-focus: var(--ui-tertiary-outline-focus);')
      expect(accent.match(/--ui-accent-/g)).toHaveLength(12)
      expect(css).toContain('.\\[--ui-highlight\\:var\\(--ui-tertiary\\)\\] {\n    --ui-highlight: var(--ui-tertiary);')
      expect(css).toContain('.\\[--spotlight-color\\:var\\(--ui-tertiary\\)\\] {\n    --spotlight-color: var(--ui-tertiary);')
    })

    it('adds its utilities, like the built-in colors', async () => {
      const css = await build({}, undefined, plugin('tertiary: indigo;', '@source inline("bg-tertiary bg-tertiary-200 text-tertiary border-tertiary/50");'))

      expect(css).toContain('.bg-tertiary {\n    background-color: var(--ui-tertiary);')
      expect(css).toContain('.bg-tertiary-200 {\n    background-color: var(--ui-color-tertiary-200);')
      expect(css).toContain('.text-tertiary {\n    color: var(--ui-tertiary-text-strong, var(--ui-tertiary-text-default, var(--ui-tertiary)));')
      expect(css).toContain('.border-tertiary\\/50 {\n    border-color: var(--ui-tertiary);')
    })

    it('keeps its scopes unprefixed with a Tailwind prefix, where its utilities take it', async () => {
      const css = await build({ tailwindPrefix: 'tw' }, undefined, plugin('tertiary: indigo;', '@source inline("tw:bg-tertiary");'))

      expect(css).toContain('.\\[--ui-accent\\:var\\(--ui-tertiary\\)\\] {')
      expect(css).toContain('.tw\\:bg-tertiary {\n    background-color: var(--ui-tertiary);')
    })

    it('takes neutral\'s surface roles on a gray palette', async () => {
      const css = await build({}, undefined, plugin('tertiary: zinc;'))

      expect(css).toContain('--ui-tertiary-bg-soft: var(--ui-bg-soft);')
    })

    // 14 Tailwind builds, which pass 5s on a busy machine
    it('rejects a name that isn\'t one, or that a utility already has, and a missing palette', { timeout: 20000 }, async () => {
      await expect(build({}, undefined, plugin('Tertiary: indigo;'))).rejects.toThrow('`Tertiary` can\'t name a color: use lowercase words')
      await expect(build({}, undefined, plugin('white: indigo;'))).rejects.toThrow('`white` can\'t name a color: Tailwind CSS or Nuxt UI already uses it')
      await expect(build({}, undefined, plugin('indigo: violet;'))).rejects.toThrow('`indigo` can\'t name a color')
      await expect(build({}, undefined, plugin('accent: indigo;'))).rejects.toThrow('`accent` can\'t name a color')
      await expect(build({}, undefined, plugin('muted: indigo;'))).rejects.toThrow('`muted` can\'t name a color')
      await expect(build({}, undefined, plugin('layer: indigo;'))).rejects.toThrow('`layer` can\'t name a color')
      await expect(build({}, undefined, plugin('radius: indigo;'))).rejects.toThrow('`radius` can\'t name a color')
      await expect(build({}, undefined, plugin('overlay: indigo;'))).rejects.toThrow('`overlay` can\'t name a color')
      await expect(build({}, undefined, plugin('text-muted: indigo;'))).rejects.toThrow('`text-muted` can\'t name a color')
      await expect(build({}, undefined, plugin('primary-bg-soft: indigo;'))).rejects.toThrow('`primary-bg-soft` can\'t name a color')
      await expect(build({}, undefined, plugin('control-px: indigo;'))).rejects.toThrow('`control-px` can\'t name a color')
      await expect(build({}, undefined, plugin('font-weight-heading: indigo;'))).rejects.toThrow('`font-weight-heading` can\'t name a color')
      await expect(build({}, undefined, plugin('tertiary: 600 400;'))).rejects.toThrow('`tertiary: 600 400` needs a palette')
      await expect(build({}, undefined, plugin('tertiary: tertiary;'))).rejects.toThrow('`tertiary: tertiary` points a color alias at another')
    })
  })
})
