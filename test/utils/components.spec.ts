import { describe, it, expect, afterAll, vi } from 'vitest'
import { consola } from 'consola'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, realpathSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, normalize } from 'pathe'
import { detectUsedComponents, resolveExtraScanDirs } from '../../src/utils/components'

const componentDir = join(process.cwd(), 'src/runtime/components')

const fixtureDirs: string[] = []

function fixtureUsing(markup: string) {
  const dir = mkdtempSync(join(tmpdir(), 'nuxt-ui-cd-'))
  fixtureDirs.push(dir)
  writeFileSync(join(dir, 'App.vue'), `<template>${markup}</template>\n`)
  return dir
}

// `realpathSync` because module resolution returns real paths and macOS puts
// `tmpdir()` behind a `/private` symlink. `normalize` because it returns
// backslashes on Windows while `resolveExtraScanDirs` emits forward slashes.
function fixtureRoot() {
  const dir = normalize(realpathSync(mkdtempSync(join(tmpdir(), 'nuxt-ui-cd-'))))
  fixtureDirs.push(dir)
  return dir
}

function fixturePackage(root: string, name: string, contents = 'module.exports = {}\n') {
  const dir = join(root, 'node_modules', name)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ name, main: 'index.js' }))
  writeFileSync(join(dir, 'index.js'), contents)
  return dir
}

afterAll(() => {
  for (const dir of fixtureDirs) {
    rmSync(dir, { recursive: true, force: true })
  }
})

// Scanning the fixtures is far slower on the Windows runners.
describe('detectUsedComponents', { timeout: 20000 }, () => {
  it('detects used components and resolves their dependencies', async () => {
    const detected = await detectUsedComponents([fixtureUsing('<UButton label="x" />')], 'U', componentDir)

    // Button + its dependency closure, nothing else.
    expect(detected).toContain('Button')
    expect(detected).toContain('Link')
    expect(detected).not.toContain('Table')
    expect(detected!.size).toBeLessThan(10)
  })

  it('resolves the themes a component styles itself with', async () => {
    // CheckboxGroup styles its items with the `checkbox` theme and renders no Checkbox
    const detected = await detectUsedComponents([fixtureUsing('<UCheckboxGroup :items="[]" />')], 'U', componentDir)

    expect(detected).toContain('CheckboxGroup')
    expect(detected).toContain('Checkbox')
  })

  it('resolves the lazy loaded overlays of menu components', async () => {
    for (const component of ['Header', 'Sidebar']) {
      const detected = await detectUsedComponents([fixtureUsing(`<U${component} />`)], 'U', componentDir)

      expect(detected).toContain('Dialog')
      expect(detected).toContain('Drawer')
    }
  })

  it('detects lazy components', async () => {
    const detected = await detectUsedComponents([fixtureUsing('<LazyUTooltip text="x" />')], 'U', componentDir)

    expect(detected).toContain('Tooltip')
  })

  it('ignores declaration files', async () => {
    const dir = fixtureUsing('<UButton label="x" />')
    // `components.d.ts` declares every component ever rendered: scanning it
    // would keep anything used once detected forever.
    writeFileSync(join(dir, 'components.d.ts'), `UTable: typeof import('./Table.vue')['default']\n`)

    const detected = await detectUsedComponents([dir], 'U', componentDir)

    expect(detected).toContain('Button')
    expect(detected).not.toContain('Table')
  })

  it('always includes components from includeComponents', async () => {
    const detected = await detectUsedComponents([fixtureUsing('<div>no nuxt ui here</div>')], 'U', componentDir, ['Dialog'])

    expect(detected).toContain('Dialog')
    expect(detected).toContain('Button')
  })

  it('ignores identifiers that only look like components', async () => {
    // `URL` matches the pattern as `RL`, `UUID` as `UID`: junk names must not
    // defeat the include-everything fallback, which would blank every theme.
    const junk = fixtureUsing('<div />')
    writeFileSync(join(junk, 'vite.config.ts'), `import { fileURLToPath, URL } from 'node:url'\ntype UUID = string\n`)

    expect(await detectUsedComponents([junk], 'U', componentDir)).toBeUndefined()

    const mixed = fixtureUsing('<UButton label="x" />')
    writeFileSync(join(mixed, 'vite.config.ts'), `import { fileURLToPath, URL } from 'node:url'\n`)
    const detected = await detectUsedComponents([mixed], 'U', componentDir)

    expect(detected).toContain('Button')
    expect(detected).not.toContain('RL')
  })

  it('detects kebab-case component tags', async () => {
    const detected = await detectUsedComponents([fixtureUsing('<u-alert title="x" /><lazy-u-tooltip text="y" />')], 'U', componentDir)

    expect(detected).toContain('Alert')
    expect(detected).toContain('Tooltip')
    expect(detected).toContain('Button')
  })

  it('detects kebab-case tags of components with acronyms', async () => {
    // Vue camelizes a kebab tag one hyphen at a time, so `PageCTA` is written
    // `<u-page-c-t-a>`. `<u-page-cta>` resolves to `PageCta` for Vue too, so it
    // renders nothing and is correctly not detected.
    const detected = await detectUsedComponents([fixtureUsing('<u-page-c-t-a title="x" />')], 'U', componentDir)

    expect(detected).toContain('PageCTA')
  })

  it('detects kebab-case tags in Pug templates', async () => {
    const dir = fixtureUsing('<UButton label="x" />')
    writeFileSync(join(dir, 'Pug.vue'), `<template lang="pug">\nu-accordion(:items="items")\n  u-card: u-badge(label="x")\n  p This has a #[u-kbd K]\n  u-separator\n</template>\n`)

    const detected = await detectUsedComponents([dir], 'U', componentDir)

    expect(detected).toContain('Accordion')
    expect(detected).toContain('Card')
    expect(detected).toContain('Badge')
    expect(detected).toContain('Kbd')
    expect(detected).toContain('Separator')
  })

  it('reads Pug positions in Vue files only', async () => {
    const dir = fixtureUsing('<UButton label="x" />')
    writeFileSync(join(dir, 'notes.md'), `---\ncomponent: u-accordion\n---\n\n    u-card\n`)

    const detected = await detectUsedComponents([dir], 'U', componentDir)

    expect(detected).not.toContain('Accordion')
    expect(detected).not.toContain('Card')
  })

  it('detects kebab-case and PascalCase usage in the same file', async () => {
    const detected = await detectUsedComponents([fixtureUsing('<UCard><u-badge label="x" /></UCard>')], 'U', componentDir)

    expect(detected).toContain('Card')
    expect(detected).toContain('Badge')
  })

  it('detects kebab-case tags with a custom prefix', async () => {
    const detected = await detectUsedComponents([fixtureUsing('<nx-alert title="x" />')], 'Nx', componentDir)

    expect(detected).toContain('Alert')
    expect(detected).toContain('Button')
  })

  it('warns on unknown includeComponents names without poisoning detection', async () => {
    const warn = vi.spyOn(consola, 'warn').mockImplementation(() => {})

    expect(await detectUsedComponents([fixtureUsing('<div />')], 'U', componentDir, ['Dropdown'])).toBeUndefined()
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('Dropdown'))

    warn.mockRestore()
  })

  it('resolves dependencies of components shadowed by prose themes', async () => {
    // `prose/Tabs.vue` shares its basename with `Tabs.vue`: the graph must keep
    // the regular component's dependency set, not the prose one's.
    const detected = await detectUsedComponents([fixtureUsing('<UTabs :items="[]" />')], 'U', componentDir)

    expect(detected).toContain('Icon')
    expect(detected).toContain('Avatar')
    expect(detected).toContain('Badge')
  })

  it('resolves internal dependencies with a custom prefix', async () => {
    // Nuxt UI's own components reference each other with `U` regardless of the
    // configured prefix: the graph pass must not use the user prefix.
    const detected = await detectUsedComponents([fixtureUsing('<XAlert title="x" />')], 'X', componentDir)

    expect(detected).toContain('Alert')
    expect(detected).toContain('Button')
    expect(detected).toContain('Icon')
  })

  it('scans the dist directory of a scanned package', async () => {
    // Published packages ship their code in `dist/` as `.mjs`: the project
    // build-output ignores must not apply to `scanPackages` directories.
    const root = fixtureRoot()
    const pkgDir = fixturePackage(root, 'dist-lib')
    mkdirSync(join(pkgDir, 'dist'), { recursive: true })
    writeFileSync(join(pkgDir, 'dist', 'index.mjs'), `export const render = () => h(UChip)\n`)

    expect(await detectUsedComponents([pkgDir], 'U', componentDir)).toContain('Chip')
  })

  it('scans the dist directory of a workspace package outside node_modules', async () => {
    const pkgDir = fixtureRoot()
    mkdirSync(join(pkgDir, 'dist'), { recursive: true })
    writeFileSync(join(pkgDir, 'dist', 'index.mjs'), `export const render = () => h(UChip)\n`)

    expect(await detectUsedComponents([], 'U', componentDir, undefined, { packages: [pkgDir] })).toContain('Chip')
  })

  it('skips files in nested node_modules and dist directories', async () => {
    const dir = fixtureUsing('<UButton label="x" />')
    const nested = join(dir, 'packages', 'foo', 'node_modules', 'pkg')
    const dist = join(dir, 'packages', 'foo', 'dist')
    mkdirSync(nested, { recursive: true })
    mkdirSync(dist, { recursive: true })
    writeFileSync(join(nested, 'index.js'), 'export const UAlert = 1\n')
    writeFileSync(join(dist, 'out.js'), 'export const UTable = 1\n')

    const detected = await detectUsedComponents([dir], 'U', componentDir)

    expect(detected).toContain('Button')
    expect(detected).not.toContain('Alert')
    expect(detected).not.toContain('Table')
  })

  it('includes what prose components render when prose is on', async () => {
    const dir = fixtureUsing('<UButton />')

    const withProse = await detectUsedComponents([dir], 'U', componentDir, undefined, { prose: true })
    expect(withProse).toContain('Tabs')
    expect(withProse).toContain('ProseCallout')
    expect(await detectUsedComponents([dir], 'U', componentDir)).not.toContain('Tabs')
  })

  it('keeps Pug positions to Vue files', async () => {
    const dir = fixtureUsing('<UButton />')
    writeFileSync(join(dir, 'notes.md'), 'Example:\n    prose-code\n')
    const detected = await detectUsedComponents([dir], 'U', componentDir)

    expect(detected).toContain('Button')
    expect(detected).not.toContain('ProseCode')
  })

  it('ignores names that only look like prose', async () => {
    const detected = await detectUsedComponents([fixtureUsing('<UButton class="prose-sm prose" /><style>.ProseMirror p { margin: 0 }</style><div class="prose-code:text-sm" /><div class="prose-code" /><div class="prose\n  prose-a:underline" />')], 'U', componentDir)

    expect(detected).toContain('Button')
    expect(detected).not.toContain('ProseCallout')
  })

  it.each([
    ['the prose barrel', '<Markdown :components="proseComponents" /><script setup>import * as proseComponents from \'@nuxt/ui/components/prose\'</script>'],
    ['a prose component', '<ProseCallout>Heads up</ProseCallout>'],
    ['a lazy prose component', '<UButton /><LazyProseCallout>Heads up</LazyProseCallout>'],
    ['an aliased import', '<Callout /><script setup>import { ProseCallout as Callout } from \'#components\'</script>'],
    ['a dynamic import of the prose barrel', '<UButton /><script setup>const proseComponents = await import(`@nuxt/ui/components/prose`)</script>'],
    ['a Pug block expansion', '<template lang="pug">\nu-card: prose-callout Heads up\n</template>'],
    ['a Pug inline tag', '<template lang="pug">\np Press #[prose-callout K]\n</template>'],
    ['a kebab-case string', '<UButton /><component :is="callout" /><script setup>const callout = resolveComponent(\'prose-callout\')</script>']
  ])('turns prose on from %s', async (_, code) => {
    const detected = await detectUsedComponents([fixtureUsing(code)], 'U', componentDir)

    expect(detected).toContain('ProseCallout')
    expect(detected).toContain('Tabs')
    expect(detected).toContain('Kbd')
  })

  it('detects the MDC syntax of Markdown content', async () => {
    const dir = fixtureRoot()
    writeFileSync(join(dir, 'index.md'), '::u-alert\n---\ntitle: Heads up\n---\n::\n\nNew :u-badge{label="Beta"} feature, see https://example.com:u-calendar\n')

    const detected = await detectUsedComponents([dir], 'U', componentDir)
    expect(detected).toContain('Alert')
    expect(detected).toContain('Badge')
    expect(detected).not.toContain('Calendar')
  })

  it('scans the files it is given besides the dirs', async () => {
    const dir = fixtureUsing('<UButton />')
    const outside = fixtureRoot()
    writeFileSync(join(outside, 'AcmeDate.vue'), '<template><UCalendar /></template>\n')

    expect(await detectUsedComponents([dir], 'U', componentDir, undefined, { files: [join(outside, 'AcmeDate.vue')] })).toContain('Calendar')
  })

  it('adds the components it is given, without warning about unknown names', async () => {
    const warn = vi.spyOn(consola, 'warn').mockImplementation(() => {})
    const dir = fixtureUsing('<UButton />')

    const detected = await detectUsedComponents([dir], 'U', componentDir, undefined, { components: ['PricingPlans', 'Acme'] })
    expect(detected).toContain('PricingPlan')
    expect(detected).not.toContain('Acme')
    expect(warn).not.toHaveBeenCalled()
    warn.mockRestore()
  })

  it('detects components imported from their file', async () => {
    const dir = fixtureRoot()
    writeFileSync(join(dir, 'App.vue'), [
      '<script setup lang="ts">',
      'import Button from \'@nuxt/ui/components/Button.vue\'',
      'import Calendar from \'@nuxt/ui/runtime/components/Calendar.vue\'',
      'const Dialog = defineAsyncComponent(() => import(\'#ui/components/Dialog.vue\'))',
      'import ColorModeSwitch from \'@nuxt/ui/components/color-mode/ColorModeSwitch.vue\'',
      'import LocaleSelect from \'#ui/components/locale/LocaleSelect.vue\'',
      '</script>'
    ].join('\n'))

    const detected = await detectUsedComponents([dir], 'U', componentDir)
    expect(detected).toContain('Button')
    expect(detected).toContain('Calendar')
    expect(detected).toContain('Dialog')
    // from a subdirectory, with what they render
    expect(detected).toContain('ColorModeSwitch')
    expect(detected).toContain('Switch')
    expect(detected).toContain('LocaleSelect')
    expect(detected).toContain('Select')
  })

  it('detects kebab-case names given as a string', async () => {
    const dir = fixtureRoot()
    writeFileSync(join(dir, 'App.vue'), [
      '<script setup lang="ts">',
      'const Alert = resolveComponent(\'u-alert\')',
      'const Badge = resolveComponent("lazy-u-badge")',
      '</script>',
      '<template><component is="u-calendar" /></template>'
    ].join('\n'))

    const detected = await detectUsedComponents([dir], 'U', componentDir)
    expect(detected).toContain('Alert')
    expect(detected).toContain('Badge')
    expect(detected).toContain('Calendar')
  })

  it('detects themes imported to style a component of the app', async () => {
    const dir = fixtureRoot()
    writeFileSync(join(dir, 'MyButton.vue'), [
      '<script setup lang="ts">',
      'import button from \'#build/ui/button\'',
      'import combobox from \'#ui/theme/combobox\'',
      'import pageToc from \'@nuxt/ui/runtime/theme/content/page-toc\'',
      'import pageCTA from \'#build/ui/page-cta\'',
      '</script>'
    ].join('\n'))

    const detected = await detectUsedComponents([dir], 'U', componentDir)
    expect(detected).toContain('Button')
    expect(detected).toContain('Combobox')
    expect(detected).toContain('PageToc')
    expect(detected).toContain('PageCTA')
  })

  it('detects the parts of a component imported to arrange its DOM', async () => {
    const dir = fixtureRoot()
    writeFileSync(join(dir, 'FileTabs.vue'), [
      '<script setup lang="ts">',
      'import { Tabs, TabsList } from \'@nuxt/ui/tabs\'',
      'import { Accordion } from \'#ui/parts/accordion\'',
      'import ui from \'@nuxt/ui/vite\'',
      'import { tv } from \'@nuxt/ui/utils\'',
      '</script>'
    ].join('\n'))

    const detected = await detectUsedComponents([dir], 'U', componentDir)
    expect(detected).toContain('Tabs')
    expect(detected).toContain('Accordion')
    // The other paths of the package aren't components
    expect(detected).not.toContain('Vite')
    expect(detected).not.toContain('Utils')
  })

  it('detects components in HTML files', async () => {
    const dir = fixtureRoot()
    writeFileSync(join(dir, 'index.html'), '<div id="app"><u-calendar></u-calendar></div>\n')

    expect(await detectUsedComponents([dir], 'U', componentDir)).toContain('Calendar')
  })

  it('returns undefined when no component is detected', async () => {
    expect(await detectUsedComponents([fixtureUsing('<div>no nuxt ui here</div>')], 'U', componentDir)).toBeUndefined()
  })

  it('detects usage inside a scanned package directory', async () => {
    // The dir itself sits in `node_modules`: the ignore patterns apply to paths
    // relative to it, so its files are still scanned.
    const pkgDir = fixturePackage(fixtureRoot(), 'my-lib', 'export { UAlert } from "#components"\n')

    expect(await detectUsedComponents([pkgDir], 'U', componentDir)).toContain('Alert')
  })
})

describe('resolveExtraScanDirs', () => {
  it('resolves scanPackages to their package directory', () => {
    const root = fixtureRoot()
    const pkgDir = fixturePackage(root, 'my-lib')

    expect(resolveExtraScanDirs(root, ['my-lib'])).toEqual([pkgDir])
  })

  it('resolves scoped packages', () => {
    const root = fixtureRoot()
    const pkgDir = fixturePackage(root, '@scope/my-lib')

    expect(resolveExtraScanDirs(root, ['@scope/my-lib'])).toEqual([pkgDir])
  })

  it('skips packages that cannot be resolved', () => {
    expect(resolveExtraScanDirs(fixtureRoot(), ['missing-lib'])).toEqual([])
  })

  it('keeps component dirs outside the root and drops the ones inside', () => {
    const root = fixtureRoot()
    const outside = fixtureRoot()
    mkdirSync(join(root, 'src', 'components'), { recursive: true })

    expect(resolveExtraScanDirs(root, undefined, ['src/components', outside])).toEqual([outside])
  })

  it('resolves glob dirs from their static prefix', () => {
    const root = fixtureRoot()
    const outside = fixtureRoot()
    mkdirSync(join(outside, 'components'), { recursive: true })

    expect(resolveExtraScanDirs(root, undefined, [`${outside}/components/**`])).toEqual([join(outside, 'components')])
  })
})
