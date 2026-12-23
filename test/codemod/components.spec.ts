import { describe, expect, it } from 'vitest'
import { migrate, migrateFiles } from '../../src/codemod'

const run = (code: string, filename = 'app.vue', options = {}) => migrate(code, filename, options)
const sections = (reports: { section: string }[]) => reports.map(report => report.section)

describe('reports', () => {
  const app = `<script setup lang="ts">
import { mergeClasses } from '@nuxt/ui/utils'

const { el } = useResizable('panel')
const classes = mergeClasses('a', 'b')
</script>

<template>
  <div ref="el" :class="classes" />
</template>
`

  it('point at the line in the migrated file', () => {
    const { code, reports } = run(app)
    expect(code).not.toContain('mergeClasses')
    const line = code.split('\n').findIndex(text => text.includes('useResizable')) + 1
    expect(line).toBeLessThan(4)
    expect(reports.map(report => [report.section, report.line, report.column, report.snippet])).toEqual([['useresizable-composable', line, 16, 'const { el } = useResizable(\'panel\')']])
  })

  it('point at the line below a setting moved in from another file', () => {
    const files = [
      { filename: 'app.config.ts', code: `export default defineAppConfig({\n  ui: { colors: { primary: 'indigo' } }\n})\n` },
      { filename: 'main.css', code: `@import "tailwindcss";\n@import "@nuxt/ui";\n\n[data-slot="page-logos"] { gap: 1rem; }\n` }
    ]
    const { code, reports } = migrateFiles(files)[1]!
    const line = code.split('\n').findIndex(text => text.includes('page-logos')) + 1
    expect(line).toBeGreaterThan(4)
    expect(reports.map(report => report.line)).toEqual([line])
    expect(migrateFiles(files, { dry: true })[1]!.reports.map(report => report.line)).toEqual([4])
  })

  it('point at the line in the original file when nothing is written', () => {
    expect(run(app, 'app.vue', { dry: true }).reports.map(report => report.line)).toEqual([4])
  })
})

describe('components', () => {
  it('moves the filter props into `filter`', () => {
    const { code, reports } = run(`<template>
  <USelectMenu :search-input="false" :ui="{ input: 'border-b-0' }" />
  <UCommandPalette placeholder="Search..." icon="i-lucide-box" :autofocus="false" />
  <UCommandPalette :input="{ variant: 'none' }" placeholder="Go" />
  <UListbox filter autofocus />
  <UListbox :items="items" autofocus :autofocus-delay="100" />
  <UTheme :ui="{ dropdownMenu: { input: 'h-8' } }" />
</template>
`)
    expect(code).toBe(`<template>
  <USelectMenu :filter="false" :ui="{ filter: 'border-b-0' }" />
  <UCommandPalette :filter="{ placeholder: 'Search...', icon: 'i-lucide-box', autofocus: false }" />
  <UCommandPalette :filter="{ variant: 'none', placeholder: 'Go' }" />
  <UListbox :filter="{ autofocus: true }" />
  <UListbox :items="items" />
  <UTheme :ui="{ dropdownMenu: { filter: 'h-8' } }" />
</template>
`)
    expect(reports).toEqual([])
  })

  it('renames filter locale keys', () => {
    expect(run(`export default defineLocale({
  name: 'Mine',
  code: 'mi',
  messages: {
    commandPalette: { placeholder: 'Type…', back: 'Back' },
    selectMenu: { search: 'Search…' }
  }
})
`, 'locale.ts').code).toContain(`commandPalette: { filterPlaceholder: 'Type…', back: 'Back' },
    selectMenu: { filterPlaceholder: 'Search…' }`)
  })

  it('replaces `fixed` with the text step variable', () => {
    const { code, reports } = run(`<template>
  <UInput fixed />
  <UInput class="w-full" fixed />
  <USelect :fixed="false" />
  <UTextarea :fixed="isFixed" />
</template>
`)
    expect(code).toBe(`<template>
  <UInput class="[--ui-control-text-step:0.125rem]" />
  <UInput class="w-full [--ui-control-text-step:0.125rem]" />
  <USelect />
  <UTextarea :fixed="isFixed" />
</template>
`)
    expect(sections(reports)).toEqual(['fixed-prop'])
  })

  it('renames slots: root, fields and chevrons', () => {
    const { code, reports } = run(`<template>
  <UContainer :ui="{ base: 'max-w-5xl' }" />
  <UInputTags :ui="{ base: 'rounded-full', input: 'placeholder:text-muted' }" />
  <UInputDate :ui="{ base: 'rounded-full' }" />
  <UInput :ui="{ base: 'rounded-full' }" />
  <USelect :ui="{ trailingIcon: 'group-data-[state=open]:rotate-180 transition-transform duration-200' }" />
  <UProgress size="2xs" />
  <UProgress size="2xl" />
</template>
`)
    expect(code).toBe(`<template>
  <UContainer :ui="{ root: 'max-w-5xl' }" />
  <UInputTags :ui="{ root: 'rounded-full', base: 'placeholder:text-muted' }" />
  <UInputDate :ui="{ root: 'rounded-full' }" />
  <UInput :ui="{ base: 'rounded-full' }" />
  <USelect :ui="{ trailingIcon: 'transition-transform duration-200' }" />
  <UProgress size="xs" />
  <UProgress size="2xl" />
</template>
`)
    expect(sections(reports)).toEqual(['fields', 'track-thickness'])
  })

  it('migrates Drawer, Carousel and Table props', () => {
    const { code, reports } = run(`<script setup lang="ts">
carousel.value?.emblaApi?.scrollTo(2)
table.value?.tableApi?.getState().pagination
</script>

<template>
  <UDrawer direction="right" nested should-scale-background v-model:active-snap-point="snap" @close="onClose" />
  <UCarousel :start-index="2" :watch-drag="false" :duration="30" @select="onSelect" />
  <UTable v-model:column-sizing-info="info" :sorting-options="{ enableMultiSort: true }" />
</template>
`)
    expect(code).toBe(`<script setup lang="ts">
carousel.value?.emblaApi?.scrollTo(2)
table.value?.tableApi?.atoms.pagination.get()
</script>

<template>
  <UDrawer side="end" v-model:snap-point="snap" @close="onClose" />
  <UCarousel :default-value="2" :draggable="false" @update:model-value="onSelect" />
  <UTable v-model:column-resizing="info" :options="{ enableMultiSort: true }" />
</template>
`)
    expect(sections(reports)).toEqual(['carousel-built-on-reka-ui', 'drawer-built-on-reka-ui', 'drawer-built-on-reka-ui'])
  })

  it('keeps slots another key already has, and runs twice the same', () => {
    const source = `<template>
  <UInputTags :ui="{ root: 'w-full', base: 'rounded-full' }" />
  <UEditorToolbar :ui="{ base: 'gap-2', root: 'shadow' }" />
  <USelect :ui="{ trailingIcon: 'text-dimmed group-data-[state=open]:rotate-180' }" />
</template>
`
    const once = run(source)
    expect(once.code).toBe(`<template>
  <UInputTags :ui="{ root: 'w-full', base: 'rounded-full' }" />
  <UEditorToolbar :ui="{ root: 'gap-2', menu: 'shadow' }" />
  <USelect :ui="{ trailingIcon: 'text-faint' }" />
</template>
`)
    expect(once.reports.map(report => report.message)).toContain('`base` in `ui` on UInputTags: `root` is already set, merge `base` into it if it\'s the v4 `base`')
    expect(run(once.code).code).toBe(once.code)
  })

  it('migrates Drawer snap points, defaults and vaul selectors, and Carousel `playOnInit`', () => {
    const { code, reports } = run(`<template>
  <div data-vaul-drawer-wrapper>
    <UDrawer :snap-points="[0.4, 1]" />
    <UDrawer handle :snap-points="points" />
    <UCarousel :autoplay="{ playOnInit: false }" />
    <UCarousel :autoplay="{ delay: 2000, playOnInit: false }" />
  </div>
</template>

<style>
[data-vaul-drawer-direction=bottom] { color: red; }
</style>
`)
    expect(code).toBe(`<template>
  <div data-vaul-drawer-wrapper>
    <UDrawer :snap-points="[0.4, 1]" :default-snap-point="0.4" />
    <UDrawer handle :snap-points="points" />
    <UCarousel autoplay :default-playing="false" />
    <UCarousel :autoplay="{ delay: 2000 }" :default-playing="false" />
  </div>
</template>

<style>
[data-vaul-drawer-direction=bottom] { color: red; }
</style>
`)
    expect(reports.map(report => [report.line, report.message.split(' ')[0]])).toEqual([
      [2, '`data-vaul-drawer-wrapper`'],
      [3, 'UDrawer:'],
      [4, '`snap-points`'],
      [11, '`data-vaul-drawer-direction`']
    ])
  })

  it('reports child sizes', () => {
    const { reports } = run(`<template>
  <UButton :avatar="{ src: '/a.png' }" :ui="{ leadingAvatarSize: 'xs' }" />
</template>
`)
    expect(sections(reports)).toEqual(['child-sizes'])
  })
})

describe('theme', () => {
  it('names slots in the app config', () => {
    const { code } = run(`export default defineAppConfig({
  ui: {
    container: {
      base: 'max-w-5xl'
    },
    pageBody: {
      slots: {
        base: 'gap-4'
      }
    },
    prose: {
      p: {
        base: 'leading-7'
      }
    },
    button: {
      variants: {
        size: {
          md: 'text-base'
        }
      },
      compoundVariants: [{
        color: 'neutral',
        variant: 'outline',
        class: 'ring-default hover:bg-accented'
      }]
    },
    tv: {
      twMerge: false,
      twMergeConfig: { prefix: 'tw' }
    }
  }
})
`, 'app.config.ts')
    expect(code).toBe(`export default defineAppConfig({
  ui: {
    container: {
      slots: { root: 'max-w-5xl' }
    },
    pageBody: {
      slots: {
        root: 'gap-4'
      }
    },
    prose: {
      p: {
        slots: { base: 'leading-7' }
      }
    },
    button: {
      variants: {
        size: {
          md: { base: 'text-base' }
        }
      },
      compoundVariants: [{
        color: 'neutral',
        variant: 'outline',
        class: { base: 'ring-default hover:bg-strong' }
      }]
    },
    tv: {
      merge: false,
      prefix: 'tw'
    }
  }
})
`)
  })

  it('moves `extend` out of `twMergeConfig`', () => {
    const { code, reports } = run(`export default defineAppConfig({
  ui: {
    tv: {
      twMergeConfig: { extend: { classGroups: { 'font-size': [{ text: ['hero'] }] } } }
    }
  }
})
`, 'app.config.ts')
    expect(code).toContain(`extend: { classGroups: { 'font-size': [{ text: ['hero'] }] } }`)
    expect(code).not.toContain('twMergeConfig')
    expect(reports).toEqual([])
  })

  it('names the box slot of fields whose `base` moved', () => {
    const { code, reports } = run(`export default defineAppConfig({
  ui: {
    inputTags: { variants: { size: { md: 'rounded-full' } } },
    inputDate: { compoundVariants: [{ color: 'primary', class: 'ring-primary' }] },
    editorToolbar: { variants: { layout: { fixed: 'gap-2' } } },
    input: { variants: { variant: { outline: 'ring-default' } } }
  }
})
`, 'app.config.ts')
    expect(code).toBe(`export default defineAppConfig({
  ui: {
    inputTags: { variants: { size: { md: { root: 'rounded-full' } } } },
    inputDate: { compoundVariants: [{ color: 'primary', class: { root: 'ring-primary' } }] },
    editorToolbar: { variants: { layout: { fixed: { root: 'gap-2' } } } },
    input: { variants: { variant: { outline: { base: 'ring-default' } } } }
  }
})
`)
    expect(reports.map(report => [report.line, report.section])).toEqual([[6, 'fields']])
  })

  it('names the slot of classes held in a `const`, and reports the names it can\'t read', () => {
    const { code, reports } = run(`const ring = 'ring ring-default'
let other = 'gap-2'
export default defineAppConfig({
  ui: {
    button: {
      variants: { size: { md: sizes.md } },
      compoundVariants: [{ color: 'neutral', class: ring }, { color: 'primary', class: other }]
    }
  }
})
`, 'app.config.ts')
    expect(code).toContain(`class: { base: ring }`)
    expect(code).toContain(`class: other }`)
    expect(reports.map(report => [report.line, report.section])).toEqual([[6, 'theme-shape'], [7, 'theme-shape']])

    const shadowed = run(`const ring = 'ring'
function makeUi(ring: { base: string }) {
  return { ui: { button: { compoundVariants: [{ color: 'neutral', class: ring }] } } }
}
export default defineAppConfig(makeUi({ base: 'p-2' }))
`, 'app.config.ts')
    expect(shadowed.code).toContain(`class: ring }`)
  })

  it('migrates what it moves', () => {
    const result = migrateFiles([
      { filename: 'vite.config.ts', code: `import ui from '@nuxt/ui/vite'
export default { plugins: [ui({ ui: { card: { slots: { root: 'bg-elevated' } } } })] }
` },
      { filename: 'src/main.ts', code: `import ui from '@nuxt/ui/vue-plugin'
app.use(ui)
` }
    ])
    expect(result[1]!.code).toContain(`root: 'bg-soft'`)
    expect(result[0]!.code).toBe(`import ui from '@nuxt/ui/vite'
export default { plugins: [ui({})] }
`)
  })
})

describe('scripts', () => {
  it('knows which one-word components no theme has as a slot', async () => {
    const { readdirSync } = await import('node:fs')
    const { kebabCase } = await import('scule')
    const { COMPONENT_ONLY } = await import('../../src/codemod/migrations/data-slot-attributes')
    const themes = [await import('../../src/runtime/theme'), await import('../../src/runtime/theme/prose')]
    const slots = new Set(themes.flatMap(module => Object.values(module).flatMap((theme: any) => Object.keys(theme?.slots ?? {}))))
    const names = readdirSync('src/runtime/components').filter(file => file.endsWith('.vue')).map(file => kebabCase(file.slice(0, -4))).filter(name => /^[a-z]+$/.test(name))
    expect([...COMPONENT_ONLY]).toEqual(names.filter(name => !slots.has(name)))
  })

  it('flags the install note where Table or Editor is used', () => {
    const notes = (code: string, filename = 'app.vue') => run(code, filename).notes
    expect(notes(`<template>\n  <UTable :data="data" />\n</template>\n`)).toEqual(['optional-peer-dependencies'])
    expect(notes(`const UEditor = resolveComponent('UEditor')\n`, 'a.ts')).toEqual(['optional-peer-dependencies'])
    expect(notes(`import { getPaginationRowModel } from '@tanstack/table-core'\n`, 'a.ts')).toEqual(['optional-peer-dependencies'])
    expect(notes(`<template>\n  <UButton />\n</template>\n`)).toEqual([])
  })

  it('rewrites imports', () => {
    const { code, reports } = run(`import { useEditorMenu, useToast } from '@nuxt/ui/composables'
import { mergeClasses } from '@nuxt/ui/utils'
import type { ClassValue, TVConfig } from 'tailwind-variants'
import { provideThemeContext } from '@nuxt/ui/composables'
import { tv } from 'tailwind-variants'

const classes = mergeClasses(appConfig.ui.myComponent?.base, props.class)
const { style } = useScrollShadow(el)
document.querySelector('[data-slot="header"]')
document.querySelector('[data-slot="card"]')
`, 'a.ts')
    expect(code).toBe(`import { useToast } from '@nuxt/ui/composables'
import { useEditorMenu } from '@nuxt/ui/composables/useEditorMenu'
import type { ClassValue, TVMergeConfig as TVConfig } from '@nuxt/ui'
import { provideThemeContext } from '@nuxt/ui/composables'
import { tv } from 'tailwind-variants'

const classes = [appConfig.ui.myComponent?.base, props.class]
const { style } = useScrollShadow(el)
document.querySelector('[data-slot="header"]')
document.querySelector('[data-slot="card"]')
`)
    expect(sections(reports)).toEqual(['theme-context', 'usescrollshadow-composable', 'data-slot-attributes'])
  })

  it('reports Nuxt UI\'s `useResizable` and leaves a project\'s own alone', () => {
    const report = (code: string) => run(code, 'a.ts').reports.filter(report => report.section === 'useresizable-composable').map(report => report.line)

    expect(report(`const panel = useResizable('panel', { side: 'left' })\n`)).toEqual([1])
    expect(report(`import { useResizable as useResize } from '@nuxt/ui/composables'
const panel = useResize('panel')
`)).toEqual([2])
    expect(report(`import { useResizable } from '~/composables/resizable'
const panel = useResizable(el)
`)).toEqual([])
    expect(report(`import { useResizable } from '@nuxt/ui/composables'
const panel = useResizable('panel')
function local() {
  const useResizable = localResize
  return useResizable(el)
}
function helper(useResizable) {
  return useResizable(el)
}
`)).toEqual([2])
    expect(report(`import * as resize from '~/composables/resizable'
import * as ui from '@nuxt/ui/composables'
const a = resize.useResizable('panel')
const b = ui.useResizable('panel')
`)).toEqual([4])
    expect(report(`import { useResizable as resize } from '@nuxt/ui/composables'
import * as ui from '@nuxt/ui/composables'
function helper(resize, ui) {
  return [resize(el), ui.useResizable(el)]
}
function destructured({ useResizable }) {
  const { useResizable: other } = custom
  return useResizable(el)
}
for (const useResizable of callbacks) {
  useResizable(el)
}
const panel = useResizable('panel')
`)).toEqual([13])

    expect(report(`function helper(el) {
  for (var useResizable of [localResize]) {}
  return useResizable(el)
}
switch (mode) {
  case 'custom':
    const useResizable = localResize
    useResizable(el)
}
const resize = function useResizable(el) {
  return useResizable(null)
}
import { useToast as useResizable } from '@nuxt/ui/composables'
useResizable()
`)).toEqual([])
    expect(run(`<script>
import { useResizable as resize } from '@nuxt/ui/composables'
</script>

<script setup>
const panel = resize('panel')
</script>

<template>
  <div :style="resize('a').style" />
</template>
`, 'app.vue').reports.filter(report => report.section === 'useresizable-composable').map(report => report.line)).toEqual([6, 10])

    expect(report(`import { useResizable } from '#ui/composables/useResizable'
const panel = useResizable('panel')
`)).toEqual([2])
    expect(run(`<script setup lang="ts">
const useResizable = () => 'local'
</script>

<template>
  {{ useResizable() }}
</template>
`, 'app.vue').reports.filter(report => report.section === 'useresizable-composable')).toEqual([])
    expect(run(`<script>
import { useResizable } from '@nuxt/ui/composables'
</script>

<script setup>
const useResizable = () => 'local'
useResizable()
</script>

<template>
  {{ useResizable() }}
</template>
`, 'app.vue').reports.filter(report => report.section === 'useresizable-composable')).toEqual([])
  })

  it('suggests a kebab case `data-slot` for a camelCase slot', () => {
    const { reports } = run(`document.querySelector('[data-slot="leadingIcon"]')\n`, 'a.ts')
    expect(reports.map(report => report.message)).toEqual(['`data-slot="leadingIcon"` is now `<component>-leading-icon`, or the component name on its outermost element'])
  })
})

describe('edge cases', () => {
  it('keeps shorthand binds and quotes valid', () => {
    expect(run(`<template>
  <UCarousel :start-index />
  <UCommandPalette placeholder='Say "hello"' />
</template>
`).code).toBe(`<template>
  <UCarousel :default-value="startIndex" />
  <UCommandPalette :filter="{ placeholder: 'Say &quot;hello&quot;' }" />
</template>
`)
  })

  it('reports `mergeClasses` it can\'t rewrite, and keeps its import', () => {
    const source = `<script setup lang="ts">
import { mergeClasses } from '@nuxt/ui/utils'
</script>

<template>
  <div :class="mergeClasses('a', 'b')" />
</template>
`
    const { code, reports } = run(source)
    expect(code).toBe(source)
    expect(sections(reports)).toEqual(['mergeclasses-utility'])
  })

  it('reads values earlier migrations changed, and finds `extend` and types however written', () => {
    expect(run(`export default defineAppConfig({
  ui: { container: { base: 'bg-elevated', slots: {} } }
})
`, 'app.config.ts').code).toBe(`export default defineAppConfig({
  ui: { container: { slots: { root: 'bg-soft' } } }
})
`)
    const { code, reports } = run(`import { ClassValue, tv } from 'tailwind-variants'
const x = tv({ base: '${'a '.repeat(150)}', extend: theme })
`, 'a.ts')
    expect(code.split('\n').slice(0, 2)).toEqual([`import { tv } from 'tailwind-variants'`, `import type { ClassValue } from '@nuxt/ui'`])
    expect(sections(reports)).toEqual(['variants-engine'])
  })

  it('keeps modifiers and expression quotes, and reads listeners and interpolations', () => {
    expect(run(`<template>
  <UCarousel :start-index.camel />
  <UCommandPalette :input="{ variant: x === 'y' ? 'none' : 'outline' }" placeholder='Say "hi"' />
</template>
`).code).toBe(`<template>
  <UCarousel :default-value.camel="startIndex" />
  <UCommandPalette :filter="{ variant: x === 'y' ? 'none' : 'outline', placeholder: 'Say &quot;hi&quot;' }" />
</template>
`)
    expect(run(`<template>
  <p>{{ table.tableApi.getState().pagination }}</p>
  <UPagination :page="(table?.tableApi?.getState().pagination.pageIndex || 0) + 1" />
  <button @click="close(); table.tableApi.getState()" />
  <p>{{ other.getState().pagination }}</p>
  <p>{{ table.tableApi.getState().columnSizingInfo.isResizingColumn }}</p>
  <p>{{ (table.tableApi.getState()).pagination }}</p>
  <p>{{ table.tableApi.getState()?.columnSizingInfo }}</p>
</template>
`).code).toBe(`<template>
  <p>{{ table.tableApi.atoms.pagination.get() }}</p>
  <UPagination :page="(table?.tableApi?.atoms.pagination.get().pageIndex || 0) + 1" />
  <button @click="close(); table.tableApi.store.state" />
  <p>{{ other.getState().pagination }}</p>
  <p>{{ table.tableApi.atoms.columnResizing.get().isResizingColumn }}</p>
  <p>{{ (table.tableApi.store.state).pagination }}</p>
  <p>{{ table.tableApi.store.state?.columnResizing }}</p>
</template>
`)
  })

  it('reports a Carousel `container` transition with `auto-height`', () => {
    const { reports } = run(`<template>
  <UCarousel auto-height :ui="{ container: 'transition-[height]' }" />
  <UCarousel :ui="{ container: 'gap-4' }" />
</template>
`)
    expect(reports.map(report => [report.line, report.section])).toEqual([[2, 'carousel-built-on-reka-ui']])
  })

  it('reports the TanStack Table changes a find and replace can\'t apply', () => {
    const { code, reports } = run(`<script setup lang="ts">
const columns = [{
  id: 'select',
  header: ({ table }) => h(UCheckbox, { modelValue: table.getIsSomePageRowsSelected() ? 'indeterminate' : table.getIsAllPageRowsSelected() }),
  meta: { rowspan: { td: span } }
}]
</script>

<template>
  <UTable :columns="columns" :ui="{ td: 'data-[pinned=left]:shadow-md' }" />
</template>

<style>
td[data-pinned="right"] { color: red }
</style>
`)
    expect(code).toContain(`data-[pinned=left]`)
    expect(reports.map(report => [report.line, report.message.split(':')[0]])).toEqual([
      [4, '`getIsSomePageRowsSelected()` is also true when all rows are selected now. Test `getIsAll…` first'],
      [5, '`meta.rowspan` is removed'],
      [10, 'Pinning uses `start` and `end`'],
      [14, 'Pinning uses `start` and `end`']
    ])
  })

  it('merges the Table options props into `options` and `features`', () => {
    const { code, reports } = run(`<script setup lang="ts">
import { getPaginationRowModel, getSortedRowModel } from '@tanstack/table-core'
import type { Row } from '@tanstack/table-core'
</script>

<template>
  <UTable
    v-model:pagination="pagination"
    :pagination-options="{
      getPaginationRowModel: getPaginationRowModel()
    }"
    :sorting-options="{ enableMultiSort: true, getSortedRowModel: getSortedRowModel() }"
    :data="data"
  />
  <UTable :grouping-options="{ getGroupedRowModel: getGroupedRowModel() }" :faceted-options="faceted" />
</template>
`)
    expect(code).toBe(`<script setup lang="ts">
import { rowPaginationFeature, createPaginatedRowModel } from '@tanstack/table-core'
import type { Row } from '@tanstack/table-core'
</script>

<template>
  <UTable
    v-model:pagination="pagination"
    :features="{ rowPaginationFeature, paginatedRowModel: createPaginatedRowModel() }" :options="{ enableMultiSort: true }"
    :data="data"
  />
  <UTable :grouping-options="{ getGroupedRowModel: getGroupedRowModel() }" :faceted-options="faceted" />
</template>
`)
    expect(reports.map(report => report.line)).toEqual([12, 12])
    expect(run(`<template>
  <UTable :sorting-options='{ sortingFns: { "mySort": fn } }' />
</template>
`).code).toContain(`:options="{ sortingFns: { &quot;mySort&quot;: fn } }"`)
  })

  it('gives the TanStack types their features', () => {
    const { code, reports } = run(`<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import { getPaginationRowModel, type Row } from '@tanstack/table-core'
import type { Column, Cell } from '@tanstack/vue-table'

function items(row: Row<User>): Row<User>[] { return [row] }
function header(column: Column<User>) {}
const keep = (cell: Cell<TableFeatures, User, unknown>) => cell
</script>

<template>
  <UTable :pagination-options="{ getPaginationRowModel: getPaginationRowModel() }" />
</template>
`)
    expect(code).toBe(`<script setup lang="ts">
import type { TableColumn, TableRow, TableFeatures } from '@nuxt/ui'
import { rowPaginationFeature, createPaginatedRowModel } from '@tanstack/table-core'
import type { Column, Cell } from '@tanstack/vue-table'

function items(row: TableRow<User>): TableRow<User>[] { return [row] }
function header(column: Column<TableFeatures, User>) {}
const keep = (cell: Cell<TableFeatures, User, unknown>) => cell
</script>

<template>
  <UTable :features="{ rowPaginationFeature, paginatedRowModel: createPaginatedRowModel() }" />
</template>
`)
    expect(reports).toEqual([])
    expect(run(`import type { TableColumn } from '@nuxt/ui'
import { type TableRow } from '@nuxt/ui'
import type { Row } from '@tanstack/vue-table'
export const id = (row: Row<User>): TableRow<User> => row
`, 'a.ts').code).toBe(`import type { TableColumn } from '@nuxt/ui'
import { type TableRow } from '@nuxt/ui'
export const id = (row: TableRow<User>): TableRow<User> => row
`)
    expect(run(`import type { Row } from '@tanstack/vue-table'
export const id = (row: Row<User>) => row.id
`, 'a.ts').code).toBe(`import type { TableRow } from '@nuxt/ui'
export const id = (row: TableRow<User>) => row.id
`)
    // `TableRow` already names another export here: reported, not rewritten
    const aliased = run(`import type { TableColumn as TableRow } from '@nuxt/ui'
import type { Row } from '@tanstack/vue-table'
export const id = (row: Row<User>, column: TableRow<User>) => row.id
`, 'a.ts')
    expect(aliased.code).toContain('(row: Row<User>, column: TableRow<User>)')
    expect(aliased.reports.map(report => report.message)).toEqual([expect.stringContaining('Its name is already taken in this file')])
  })

  it('reports Drawers imported from their file', () => {
    const { reports } = run(`const load = () => import('@nuxt/ui/components/Drawer.vue')
type Drawer = typeof import('@nuxt/ui/components/Drawer.vue').default
`, 'drawer.ts')
    expect(reports.map(report => [report.line, report.section])).toEqual([[1, 'drawer-built-on-reka-ui']])
  })

  it('upgrades TanStack Table in `package.json`', () => {
    const { code, reports } = run(`{
  "dependencies": {
    "@tanstack/table-core": "^8.21.3",
    "@tanstack/vue-table": "8.x",
    "@tanstack/vue-query": "^5.0.0"
  },
  "devDependencies": { "@tanstack/vue-table": "latest" }
}
`, 'package.json')
    expect(code).toContain(`"@tanstack/table-core": "^9.0.0"`)
    expect(code).toContain(`"@tanstack/vue-table": "^9.0.0"`)
    expect(code).toContain(`"@tanstack/vue-query": "^5.0.0"`)
    expect(reports.map(report => report.message)).toEqual([
      '`@tanstack/table-core` is now `^9.0.0`: install again.',
      '`@tanstack/vue-table` is now `^9.0.0`: install again.',
      'Upgrade `@tanstack/vue-table` to `^9`.'
    ])
  })

  it('leaves every `mergeClasses` import when one can\'t be rewritten', () => {
    const source = `<script setup lang="ts">
import { mergeClasses as a } from '@nuxt/ui/utils'
import { mergeClasses as b } from '@nuxt/ui/utils'
const x = a('p-2', 'p-4')
const fn = b
</script>
`
    const { code, reports } = run(source)
    expect(code).toBe(source)
    expect(sections(reports)).toEqual(['mergeclasses-utility'])
  })

  it('reports what it can\'t read: bound sizes, `trailingIcon` values, namespaces', () => {
    const { reports } = run(`<template>
  <USlider :size="sliderSize" />
  <USlider :size="big ? 'xl' : 'md'" />
  <USlider :size="compact ? 'md' : sliderSize" />
  <USlider :size />
  <USelect :ui="{ trailingIcon: iconClasses }" />
</template>
`)
    expect(sections(reports)).toEqual([...Array(6).fill('track-thickness'), 'rotating-chevrons'])
    expect(sections(run(`import type * as UI from '@nuxt/ui/composables'
import * as C from '@nuxt/ui/composables'
import * as variants from 'tailwind-variants'
type T = UI.ThemeContext
C['provideThemeContext']({})
const { injectThemeContext } = C
variants.tv({ extend: base })
`, 'a.ts').reports)).toEqual(['theme-context', 'theme-context', 'theme-context', 'variants-engine'])
  })

  it('reports thickness changes, defaults included', () => {
    const { code, reports } = run(`<template>
  <UProgress />
  <UProgress size="sm" />
  <USlider size="xs" />
  <USeparator size="lg" />
  <USeparator />
  <UProgress v-bind="attrs" />
  <UTheme :props="{ progress: { size: '2xs' } }" />
</template>
`)
    expect(code).toContain(`:props="{ progress: { size: 'xs' } }"`)
    expect(reports.map(report => [report.line, report.section])).toEqual([[2, 'track-thickness'], [3, 'track-thickness'], [4, 'track-thickness'], [5, 'track-thickness']])
    expect(reports[1]!.message).toContain('`md` keeps 4px')
    expect(sections(run(`export default defineAppConfig({ ui: { progress: { defaultVariants: { size: 'md' } } } })\n`, 'app.config.ts').reports)).toEqual(['track-thickness'])
  })

  it('reports classes on a callout\'s base', () => {
    const { reports } = run(`<template>
  <ProseCallout color="warning" :ui="{ base: 'bg-warning/10' }" />
  <ProseNote :ui="{ icon: 'size-5' }" />
  <ProseTip :ui="ui" />
</template>
`)
    expect(reports.map(report => [report.line, report.section])).toEqual([[2, 'prose-callouts-and-code-blocks'], [4, 'prose-callouts-and-code-blocks']])
    expect(sections(run(`export default defineAppConfig({ ui: { prose: { callout: { variants: { color: { warning: { base: 'bg-warning/10' } } } } } } })\n`, 'app.config.ts').reports)).toEqual(['prose-callouts-and-code-blocks'])
    expect(run(`export default defineAppConfig({ ui: { prose: { pre: { slots: { base: 'p-4' } } } } })\n`, 'app.config.ts').reports).toEqual([])
    const markdown = run(`::warning{:ui='{"base":"bg-warning/10"}'}\nA\n::\n\n::tip{:ui='{"icon":"text-base"}'}\nB\n::\n\n::note{:ui="ui"}\nC\n::\n`, 'content/callouts.md')
    expect(markdown.reports.map(report => [report.line, report.section])).toEqual([[1, 'prose-callouts-and-code-blocks'], [9, 'prose-callouts-and-code-blocks']])
  })

  it('reports renderers that relied on global prose', () => {
    const { reports } = run(`<template>
  <Markdown :value="value" />
  <Markdown :value="value" :components="proseComponents" />
  <MarkdownDocument :value="doc" />
  <MDC :value="value" />
  <ContentRenderer :value="page" />
</template>
`)
    expect(reports.map(report => [report.line, report.section])).toEqual([[2, 'prose-registration'], [4, 'prose-registration'], [5, 'prose-registration']])
    const defined = run(`export const A = defineMarkdownComponent({ name: 'ChatMarkdown', plugins: [] })
export const B = defineMarkdownComponent({ components: proseComponents })
export const C = defineMarkdownDocumentComponent()
export const D = defineMarkdownComponent(options)
export const E = defineMarkdownComponent({ ...options, name: 'E' })
`, 'Markdown.ts').reports
    expect(defined.map(report => [report.line, report.section])).toEqual([[1, 'prose-registration'], [3, 'prose-registration']])
  })

  it('migrates prose attributes in templates and Markdown', () => {
    expect(run(`<template>
  <ProseField name="id" as="li" />
  <ProseCodeTree :items="items" />
</template>
`).code).toBe(`<template>
  <ProseField name="id" />
  <ProseCodeTree :items="items" />
</template>
`)
    const { code, reports } = run(`::field{name="id" as="li"}\n::\n\n::code-tree{:items="items"}\n::\n`, 'content/index.md')
    expect(code).toBe(`::field{name="id"}\n::\n\n::code-tree{:items="items"}\n::\n`)
    expect(sections(reports)).toEqual(['prose-attributes'])
    const docs = 'Use `::field{as="li"}` here.\n\n```diff\n-::field{name="id" as="li"}\n+::field{name="id"}\n```\n\n~~~md\n::code-tree{:items="items"}\n~~~\n'
    expect(run('::field{name="render as=li" as="div"}\n::\n', 'content/a.md').code).toBe('::field{name="render as=li"}\n::\n')
    const spans = '``a ` ::field{as="li"}`` and ::field{as="li"}\n::\n'
    expect(run(spans, 'content/b.md').code).toBe('``a ` ::field{as="li"}`` and ::field{}\n::\n')
    expect(run('::field{name="a}b" as="li"}\n::\n', 'content/c.md').code).toBe('::field{name="a}b"}\n::\n')
    expect(run(':field{:title="a\\"b" as="li"}\n', 'content/f.md').code).toBe(':field{:title="a\\"b"}\n')
    expect(run('::field{title="C:\\" as="li"}\n::\n', 'content/g.md').code).toBe('::field{title="C:\\"}\n::\n')
    expect(run('\\` :field{as="li"} `\n', 'content/d.md').code).toBe('\\` :field{} `\n')
    expect(run('\\:field{as="li"} and :field{:as="\'li\'"}\n', 'content/h.md').code).toBe('\\:field{as="li"} and :field{}\n')
    expect(run(`::field{title=":field{as='li'}" as="div"}\n::\n`, 'content/i.md').code).toBe(`::field{title=":field{as='li'}"}\n::\n`)
    expect(run(`::card{title=":field{as='li'}"}\n::\n`, 'content/k.md').code).toBe(`::card{title=":field{as='li'}"}\n::\n`)
    expect(run('Before :card{ :field{as="li"}\n', 'content/l.md').code).toBe('Before :card{ :field{}\n')
    expect(run(`:card{title="C:\\" desc=":field{as='li'}"}\n`, 'content/m.md').code).toBe(`:card{title="C:\\" desc=":field{as='li'}"}\n`)
    expect(run(':field{name=a{b as=li}\n', 'content/n.md').code).toBe(':field{name=a{b}\n')
    expect(run(':field{x={ as=}\n', 'content/o.md').code).toBe(':field{x={ as=}\n')
    expect(run(':field{x={ as=li}\n', 'content/p.md').code).toBe(':field{x={}\n')
    expect(run(':field{name="id"as="li"} :field{x=a"b" as="li"}\n', 'content/q.md').code).toBe(':field{name="id"as="li"} :field{x=a"b" as="li"}\n')
    expect(run(':field{name = "id" as="li"} :field{.wide#f as = li}\n', 'content/r.md').code).toBe(':field{name = "id"} :field{.wide#f}\n')
    expect(run(`::card{as= title=":field{as='li'}"}\n::\n`, 'content/s.md').code).toBe(`::card{as= title=":field{as='li'}"}\n::\n`)
    expect(run('(:field{as=li}) _:field{as=li}_\n', 'content/t.md').code).toBe('(:field{}) _:field{}_\n')
    // Only ASCII spaces and line endings separate MDC attributes, and an escaped CRLF is one character
    expect(run(':field{.wide\u00A0label as=li} a\u00A0:field{as=li}\n', 'content/u.md').code).toBe(':field{.wide\u00A0label} a\u00A0:field{as=li}\n')
    expect(run(':field{:title="a\\\r\nb" as=li}\n', 'content/v.md').code).toBe(':field{:title="a\\\r\nb"}\n')
    expect(run('---\ntitle: \':field{as="li"}\'\n---\n\n:field{as="li"}\n', 'content/j.md').code).toBe('---\ntitle: \':field{as="li"}\'\n---\n\n:field{}\n')
    expect(run('`orphan\r\n \r\n:field{as="li"}\r\n`\r\n', 'content/e.md').code).toBe('`orphan\r\n \r\n:field{}\r\n`\r\n')
    const fenced = run(docs, 'content/guide.md')
    expect(fenced.code).toBe(docs)
    expect(fenced.reports).toEqual([])
  })

  it('copies `itemLeadingAvatar` to `leadingAvatar`, reports bound `start-index` and drops motion options', () => {
    const { code, reports } = run(`<template>
  <USelect :avatar="avatar" :ui="{ itemLeadingAvatar: 'rounded-sm' }" />
  <UCarousel :start-index="current" />
  <UChangelogVersions :indicator="{ container, offset: ['start start', 'end end'] }" :indicator-motion="{ damping: 20 }" />
</template>
`)
    expect(code).toBe(`<template>
  <USelect :avatar="avatar" :ui="{ leadingAvatar: 'rounded-sm', itemLeadingAvatar: 'rounded-sm' }" />
  <UCarousel :default-value="current" />
  <UChangelogVersions :indicator="{ container }" />
</template>
`)
    expect(sections(reports)).toEqual(['carousel-built-on-reka-ui'])
    expect(run(code).code).toBe(code)

    const bound = run(`<template>
  <USelect :avatar="avatar" :ui="selectUi" />
  <UInput :ui="{ root: () => 'w-full', base() { return 'x' } }" />
  <UChangelogVersions :indicator="false" />
</template>
`)
    expect(sections(bound.reports)).toEqual(['fields', 'rotating-chevrons', 'accent-color', 'accent-color'])
  })

  it('renames DashboardNavbar to Navbar and reports what it no longer does', () => {
    const { code, reports } = run(`<template>
  <UDashboardNavbar title="Inbox" :toggle="false" :ui="{ title: 'text-lg' }">
    <template #leading="{ ui }">
      <UButton :class="ui.toggle()" />
    </template>
  </UDashboardNavbar>
  <u-dashboard-navbar title="Home" />
  <LazyUDashboardNavbar>
    <template #end="{ toggleSidebar }">
      <UButton @click="toggleSidebar" />
    </template>
  </LazyUDashboardNavbar>
  <div class="[&_[data-slot=dashboard-navbar-title]]:text-lg" />
  <UDashboardNavbar class="data-[slot=dashboard-navbar]:h-14" :toggle="false" />
</template>

<style>
[data-slot^="dashboard-navbar"] { gap: 0 }
[data-slot="dashboard-navbar-custom"] { gap: 0 }
</style>
`)
    expect(code).toBe(`<template>
  <UNavbar title="Inbox" :toggle="false" :ui="{ title: 'text-lg' }">
    <template #leading="{ ui }">
      <UButton :class="ui.toggle()" />
    </template>
  </UNavbar>
  <u-navbar title="Home" />
  <LazyUNavbar>
    <template #end="{ toggleSidebar }">
      <UButton @click="toggleSidebar" />
    </template>
  </LazyUNavbar>
  <div class="[&_[data-slot=navbar-title]]:text-lg" />
  <UNavbar class="data-[slot=navbar]:h-14" :toggle="false" />
</template>

<style>
[data-slot^="navbar"] { gap: 0 }
[data-slot="dashboard-navbar-custom"] { gap: 0 }
</style>
`)
    expect(reports.map(report => [report.line, report.message.split(' ').slice(0, 2).join(' ')])).toEqual([
      [7, 'UNavbar shows'],
      [8, 'UNavbar shows'],
      [9, 'The slots'],
      [19, '`data-slot="dashboard-navbar-custom"` is']
    ])
  })

  it('moves the v4 sides of DashboardNavbar before renaming it', () => {
    const { code } = run(`<template>
  <UDashboardNavbar toggle-side="right" :ui="{ left: 'gap-2', right: 'gap-3' }">
    <template #left>
      Left
    </template>
    <template #right>
      Right
    </template>
  </UDashboardNavbar>
  <div class="[&_[data-slot=dashboard-navbar-left]]:gap-1" />
</template>
`)
    expect(code).toBe(`<template>
  <UNavbar toggle-side="end" :ui="{ start: 'gap-2', end: 'gap-3' }">
    <template #start>
      Left
    </template>
    <template #end>
      Right
    </template>
  </UNavbar>
  <div class="[&_[data-slot=navbar-start]]:gap-1" />
</template>
`)
  })

  it('renames DashboardSidebar to Sidebar and reports the props it no longer has', () => {
    // Sidebar has `autoClose` too
    const kept = run(`<template>
  <UDashboardSidebar v-model:open="open" :auto-close="false" />
</template>
`)
    expect(kept.code).toContain('<USidebar v-model:open="open" :auto-close="false" />')
    expect(kept.reports.map(report => report.message).filter(message => message.includes('autoClose'))).toEqual([])

    const { code, reports } = run(`<template>
  <UDashboardSidebar v-model:open="open" collapsible resizable :min-size="12" side="right" mode="drawer" :menu="{ side: 'left' }">
    <template #header="{ collapsed }">
      <AppLogo v-if="!collapsed" />
    </template>

    <template #default>
      <UNavigationMenu :items="links" orientation="vertical" />
    </template>

    <template #toggle>
      <UButton />
    </template>
  </UDashboardSidebar>
  <u-dashboard-sidebar :collapsible="false" :toggle="false" />
  <LazyUDashboardSidebar v-model:collapsed="collapsed" :collapsible="canCollapse" />
</template>
`)
    expect(code).toBe(`<template>
  <USidebar v-model:open="open" collapsible="icon" resizable :min-size="12" side="end" mode="drawer" :menu="{ side: 'start' }">
    <template #header="{ collapsed }">
      <AppLogo v-if="!collapsed" />
    </template>

    <template #default>
      <UNavigationMenu :items="links" orientation="vertical" />
    </template>

    <template #toggle>
      <UButton />
    </template>
  </USidebar>
  <u-sidebar :toggle="false" />
  <LazyUSidebar v-model:collapsed="collapsed" :collapsible="canCollapse" />
</template>
`)
    expect(reports.filter(report => report.section === 'dashboard-components').map(report => [report.line, report.message.split(' ').slice(0, 2).join(' ')])).toEqual([
      [2, '`open` is'],
      [2, '`minSize` is'],
      [3, 'With your'],
      [3, 'The slots'],
      [11, 'The `#toggle`'],
      [15, 'Bind `v-model:open`'],
      [15, 'DashboardSidebar didn\'t'],
      [15, '`toggle` is'],
      [16, 'Bind `v-model:open`'],
      [16, '`collapsed` is'],
      [16, '`collapsible` takes']
    ])

    const bound = run(`<template>
  <UDashboardSidebar :open="open" collapsible collapsed @update:open="open = $event" />
</template>
<script setup lang="ts">
import type { DashboardSidebarProps } from '@nuxt/ui'
</script>
`)
    expect(bound.reports.filter(report => report.section === 'dashboard-components').map(report => report.message.split(' ').slice(0, 2).join(' '))).toEqual([
      '`open` is',
      '`collapsed` is',
      '`DashboardSidebarProps` is'
    ])
    expect(bound.reports.find(report => report.message.startsWith('`DashboardSidebarProps`'))?.message).toContain('`SidebarProps`')

    // A one-way `:open` doesn't write the menu's dismissal back to the ref
    const oneWay = run(`<template>
  <UDashboardSidebar :open="open" collapsible />
</template>
`)
    expect(oneWay.reports.map(report => report.message.split(' ').slice(0, 2).join(' '))).toEqual(['Bind `v-model:open`', '`open` is'])

    const edge = run(`<template>
  <UDashboardSidebar v-model:open="open" v-bind="options" mode="modal" v-slot="{ collapsed }">
    {{ collapsed }}
  </UDashboardSidebar>
  <UDashboardSidebar v-model:open="open">
    <template #footer="slotProps">
      {{ slotProps.collapsed }}
    </template>
    <template #content="slotProps">
      {{ slotProps.close }}
    </template>
  </UDashboardSidebar>
  <UDashboardSidebar v-model:open="open" :mode="mobileMode">
    <template #[slotName]="{ collapsed }">
      {{ collapsed }}
    </template>
  </UDashboardSidebar>
</template>
`)
    expect(edge.code).toContain('<USidebar v-model:open="open" v-bind="options" mode="modal" v-slot="{ collapsed }">')
    expect(migrate(`<template>
  <DashboardSidebarUDashboardSidebar v-model:open="open" />
</template>
`, 'app.vue', { prefix: 'DashboardSidebarU' }).code).toContain('<DashboardSidebarUSidebar v-model:open="open" />')
    expect(edge.reports.filter(report => report.section === 'dashboard-components' && !report.message.startsWith('DashboardSidebar didn')).map(report => [report.line, report.message.split(' ').slice(0, 2).join(' ')])).toEqual([
      [2, '`open` is'],
      [2, '`v-bind` is'],
      [2, '`mode="modal"` is'],
      [2, 'The slots'],
      [5, '`open` is'],
      [6, 'The slots'],
      [13, '`open` is'],
      [13, '`mode="modal"` is'],
      [14, 'A dynamic']
    ])
  })

  it('reports the removed Dashboard components, their theme keys and hooks', () => {
    const { code, reports } = run(`<script setup lang="ts">
const nuxtApp = useNuxtApp()
nuxtApp.hooks.hook('dashboard:sidebar:collapse', value => console.log(value))
const Search = resolveComponent('UDashboardSearch')
const page = 'DashboardSearch'
import DashboardPanel from '~/components/DashboardPanel.vue'
import type { DashboardPanelProps as PanelProps, ButtonProps } from '@nuxt/ui'
import { DashboardCard, UDashboardNavbar } from '#components'
export type { DashboardSidebarSlots as Slots } from '@nuxt/ui'; export * as UI from '@nuxt/ui'
</script>

<template>
  <UDashboardGroup>
    <UDashboardSidebar collapsible />
    <LazyUDashboardPanel />
  </UDashboardGroup>
  <USidebar />
  <UTheme :ui="{ dashboardNavbar: { root: 'h-12' } }" :props="{ dashboardSidebar: { collapsible: true } }" />
  <div class="[&_[data-slot=dashboard-panel]]:p-0" />
</template>

<style>
[data-slot = "dashboard-sidebar"] { width: 20rem; }
</style>
`)
    expect(code).toContain('<UDashboardGroup>')
    expect(code).toContain('<USidebar collapsible="icon" />')
    expect(code).toContain(`<UTheme :ui="{ navbar: { root: 'h-12' } }"`)
    expect(reports.filter(report => report.section === 'dashboard-components').map(report => [report.line, report.message.split(' ')[0]])).toEqual([
      [3, 'The'],
      [4, '`UDashboardSearch`'],
      [7, '`DashboardPanelProps`'],
      [8, '`UDashboardNavbar`'],
      [9, '`DashboardSidebarSlots`'],
      [13, 'UDashboardGroup'],
      [14, 'Bind'],
      [15, 'UDashboardPanel'],
      [18, '`dashboardSidebar`'],
      [19, '`data-slot="dashboard-panel"`'],
      [23, '`data-slot="dashboard-sidebar"`']
    ])

    const locale = run(`export default defineLocale({
  name: 'Custom',
  messages: {
    dashboardSidebarCollapse: { collapse: 'Fold' },
    dashboardSidebarToggle: { open: 'Show menu', close: 'Hide menu' },
    sidebar: { close: 'Close' }
  }
})
`, 'locale.ts')
    expect(locale.reports.map(report => [report.line, report.section])).toEqual([[4, 'dashboard-components']])
    expect(locale.code).toContain(`navbar: { open: 'Show menu', close: 'Hide menu' }`)

    const collision = run(`<template>
  <UTheme :ui="{ dashboardNavbar: { root: 'h-12' }, navbar: { root: 'h-14' } }" />
</template>
`)
    expect(collision.code).toContain('dashboardNavbar: { root')
    expect(collision.reports.map(report => report.message.split(' ').slice(0, 4).join(' '))).toEqual(['`dashboardNavbar` is now `navbar`,'])

    const config = run(`export default defineAppConfig({
  ui: {
    dashboardSidebar: { root: 'w-64' },
    sidebar: { root: 'w-64' }
  }
})
`, 'app.config.ts')
    expect(config.reports.map(report => [report.line, report.section])).toEqual([[3, 'dashboard-components']])

    const namespace = run(`<script setup lang="ts">
import type * as UI from '@nuxt/ui'
import * as Components from '#components'
type Panel = UI.DashboardPanelProps
type Button = UI.ButtonProps
</script>

<template>
  <component :is="Components.UDashboardPanel" />
</template>
`)
    expect(namespace.reports.filter(report => report.section === 'dashboard-components').map(report => [report.line, report.message.split(' ')[0]])).toEqual([[4, '`DashboardPanelProps`'], [9, '`UDashboardPanel`']])

    const prefixed = migrate(`<script setup lang="ts">
const Panel = resolveComponent('U$DashboardPanel')
const Kebab = resolveComponent('u$-dashboard-panel')
</script>
`, 'app.vue', { prefix: 'U$' })
    expect(prefixed.reports.filter(report => report.section === 'dashboard-components').map(report => report.line)).toEqual([2, 3])

    const kebab = run(`<script setup lang="ts">
const Panel = resolveComponent('u-dashboard-panel')
const Lazy = resolveComponent('LazyUDashboardPanel')
const Own = resolveComponent('DashboardPanel')
</script>
`)
    expect(kebab.reports.filter(report => report.section === 'dashboard-components').map(report => report.line)).toEqual([2, 3])
  })

  it('reports the removed ChatPalette, its types and keys', () => {
    const { reports } = run(`<script setup lang="ts">
import type { ChatPaletteProps, ChatMessagesProps } from '@nuxt/ui'
const Palette = resolveComponent('u-chat-palette')
</script>

<template>
  <UChatPalette>
    <UChatMessages />
  </UChatPalette>
  <UTheme :ui="{ chatPalette: { content: 'py-2' } }" />
  <div class="[&_[data-slot=chat-palette-prompt]]:border-0 [&_[data-slot=chat-palettes]]:border-0" />
</template>
`)
    expect(reports.filter(report => report.section === 'chat-palette').map(report => [report.line, report.message.split(' ')[0]])).toEqual([
      [2, '`ChatPaletteProps`'],
      [3, '`u-chat-palette`'],
      [7, 'UChatPalette'],
      [10, '`chatPalette`'],
      [11, '`data-slot="chat-palette-prompt"`']
    ])
  })

  it('wraps the arguments of the chat message types in `UIMessage`', () => {
    const code = `import type { ChatMessageProps, ChatMessageSlots as Slots } from '@nuxt/ui'

type Props = ChatMessageProps<Meta, Parts, Tools>
type Message = Slots<Meta>
type Plain = ChatMessageProps
export interface Own extends ChatMessageProps<Meta> {}
`
    const migrated = `import type { UIMessage } from 'ai'
import type { ChatMessageProps, ChatMessageSlots as Slots } from '@nuxt/ui'

type Props = ChatMessageProps<UIMessage<Meta, Parts, Tools>>
type Message = Slots<UIMessage<Meta>>
type Plain = ChatMessageProps
export interface Own extends ChatMessageProps<UIMessage<Meta>> {}
`
    expect(run(code, 'chat.ts').code).toBe(migrated)
    expect(run(migrated, 'chat.ts').code).toBe(migrated)
  })

  it('flags the chat message note where ChatMessages is used', () => {
    expect(run(`<template>\n  <UChatMessages :messages="messages" />\n</template>\n`).notes).toEqual(['chat-message-types'])
  })

  it('reuses the `UIMessage` of the AI SDK, reports one of the app', () => {
    expect(run(`import type * as UI from '@nuxt/ui'
import type { UIMessage as Message } from 'ai'
type Props = UI.ChatMessageProps<Meta>
`, 'chat.ts').code).toContain('type Props = UI.ChatMessageProps<Message<Meta>>')

    // A `UIMessage` used as the metadata
    expect(run(`import type { ChatMessageProps } from '@nuxt/ui'
import type { UIMessage } from 'ai'
type Props = ChatMessageProps<UIMessage, Parts, Tools>
`, 'chat.ts').code).toContain('type Props = ChatMessageProps<UIMessage<UIMessage, Parts, Tools>>')

    const own = `import type { ChatMessageProps } from '@nuxt/ui'
import type { UIMessage } from './types'
type Props = ChatMessageProps<Meta>
`
    const { code, reports } = run(own, 'chat.ts')
    expect(code).toBe(own)
    expect(reports.map(report => [report.section, report.line])).toEqual([['chat-message-types', 3]])

    for (const taken of ['type Props<UIMessage> = ChatMessageProps<UIMessage>', 'import type { TextUIPart as UIMessage } from \'ai\'\ntype Props = ChatMessageProps<Meta>']) {
      const code = `import type { ChatMessageProps } from '@nuxt/ui'\n${taken}\n`
      expect(run(code, 'chat.ts').code).toBe(code)
      expect(sections(run(code, 'chat.ts').reports)).toEqual(['chat-message-types'])
    }
  })

  it('gives the PageList advice in every report', () => {
    const { reports } = run(`<script setup lang="ts">
import * as Components from '#components'
import { UPageList } from '#components'
const { LazyUPageList } = Components
const List = resolveComponent('u-page-list')
const Grid = resolveComponent('UPageGrid')
</script>
`)
    const messages = reports.filter(report => report.section === 'page-grids-and-lists').map(report => [report.line, report.message.includes('role="list"')])
    expect(messages).toEqual([[3, true], [4, true], [5, true], [6, false]])
  })

  it('reports removed components read from a namespace, destructured or not', () => {
    const { reports } = run(`<script setup lang="ts">
import * as Components from '#components'
const { UChatPalette: Palette, UContentSearch, UDashboardPanel, UButton } = Components
const Search = Components.UContentSearchButton
</script>
`)
    expect(reports.map(report => [report.line, report.section, report.message.split(' ')[0]])).toEqual(expect.arrayContaining([
      [3, 'chat-palette', '`UChatPalette`'],
      [3, 'content-search', '`UContentSearch`'],
      [3, 'dashboard-components', '`UDashboardPanel`'],
      [4, 'content-search', '`UContentSearchButton`']
    ]))
    expect(reports.some(report => report.message.includes('UButton'))).toBe(false)
  })

  it('reports kebab-case content-search names in strings', () => {
    const { reports } = run(`<script setup lang="ts">
const A0 = resolveComponent('u-content-search')
const A1 = resolveComponent('u-content-search-button')
const Own = resolveComponent('ContentSearch')
</script>
`)
    expect(reports.filter(report => report.section === 'content-search').map(report => report.line)).toEqual([2, 3])
  })

  it('reports kebab-case page-grids-and-lists names in strings', () => {
    const { reports } = run(`<script setup lang="ts">
const A0 = resolveComponent('u-page-grid')
const A1 = resolveComponent('u-page-columns')
const A2 = resolveComponent('u-page-list')
const Own = resolveComponent('PageGrid')
</script>
`)
    expect(reports.filter(report => report.section === 'page-grids-and-lists').map(report => report.line)).toEqual([2, 3, 4])
  })

  it('reports kebab-case page-links-and-anchors names in strings', () => {
    const { reports } = run(`<script setup lang="ts">
const A0 = resolveComponent('u-page-links')
const A1 = resolveComponent('u-page-anchors')
const Own = resolveComponent('PageLinks')
</script>
`)
    expect(reports.filter(report => report.section === 'page-links-and-anchors').map(report => report.line)).toEqual([2, 3])
  })

  it('reports the removed PageLogos, its types and keys', () => {
    const { reports } = run(`<script setup lang="ts">
import type { PageLogosProps, AvatarProps } from '@nuxt/ui'
const Logos = resolveComponent('UPageLogos')
</script>

<template>
  <UPageLogos :items="logos" marquee />
  <UMarquee />
  <UTheme :ui="{ pageLogos: { logo: 'size-8' } }" />
  <div class="[&_[data-slot=page-logos-logo]]:size-8 [&_[data-slot=page-logosx]]:size-8" />
  <u-page-logos title="Logos" />
</template>
`)
    expect(reports.filter(report => report.section === 'page-logos').map(report => [report.line, report.message.split(' ')[0]])).toEqual([
      [2, '`PageLogosProps`'],
      [3, '`UPageLogos`'],
      [7, 'UPageLogos'],
      [9, '`pageLogos`'],
      [10, '`data-slot="page-logos-logo"`'],
      [11, 'UPageLogos']
    ])
  })

  it('reports the removed page links and anchors', () => {
    const { reports } = run(`<script setup lang="ts">
import type { PageLink, LinkProps } from '@nuxt/ui'
const Links = resolveComponent('UPageAnchors')
</script>

<template>
  <UPageLinks title="Community" :links="links" />
  <UPageAnchors :links="links" />
  <UNavigationMenu orientation="vertical" />
  <UTheme :ui="{ pageLinks: { link: 'gap-2' } }" />
  <div class="[&_[data-slot=page-links-link]]:gap-2 data-[slot='page-anchors']:gap-2 [&_[data-slot=page-linkset]]:gap-2" />
  <div class="[&_[data-slot^=page-links]]:gap-2 [&_[data-slot^=page-anchors-]]:gap-2" />
</template>
`)
    expect(reports.filter(report => report.section === 'page-links-and-anchors').map(report => [report.line, report.message.split(' ')[0]])).toEqual([
      [2, '`PageLink`'],
      [3, '`UPageAnchors`'],
      [7, 'UPageLinks'],
      [8, 'UPageAnchors'],
      [10, '`pageLinks`'],
      [11, '`data-slot="page-links-link"`'],
      [11, '`data-slot="page-anchors"`'],
      [12, '`data-slot="page-links"`'],
      [12, '`data-slot="page-anchors-"`']
    ])

    const namespace = run(`<script setup lang="ts">
import type * as UI from '@nuxt/ui'
type Link = UI.PageLink
type Other = UI.LinkProps
</script>
`)
    expect(namespace.reports.filter(report => report.section === 'page-links-and-anchors').map(report => [report.line, report.message.split(' ')[0]])).toEqual([[3, '`PageLink`']])

    const prefixed = migrate(`<script setup lang="ts">
import * as C from '#components'
const Links = C.U$PageLinks
</script>
`, 'app.vue', { prefix: 'U$' })
    expect(prefixed.reports.filter(report => report.section === 'page-links-and-anchors').map(report => report.line)).toEqual([3])
  })

  it('reports the removed page grids and lists', () => {
    const { code, reports } = run(`<script setup lang="ts">
import type { PageGridProps } from '@nuxt/ui'
import { XPageList as List } from '#components'
const Grid = resolveComponent('XPageGrid')
</script>

<template>
  <XPageGrid class="gap-4" />
  <XPageColumns />
  <XPageCard />
  <XTheme :ui="{ pageList: { root: 'gap-2' } }" />
  <div class="[&_[data-slot=page-grid]]:gap-2 data-[slot=page-columns]:gap-2 [&_[data-slot=page-grids]]:gap-2" />
  <div class="data-[slot='page-list']:gap-2" />
</template>
`, 'app.vue', { prefix: 'X' })
    expect(code).toContain('<XPageGrid class="gap-4" />')
    expect(reports.filter(report => report.section === 'page-grids-and-lists').map(report => [report.line, report.message.split(' ')[0]])).toEqual([
      [2, '`PageGridProps`'],
      [3, '`XPageList`'],
      [4, '`XPageGrid`'],
      [8, 'XPageGrid'],
      [9, 'XPageColumns'],
      [11, '`pageList`'],
      [12, '`data-slot="page-grid"`'],
      [12, '`data-slot="page-columns"`'],
      [13, '`data-slot="page-list"`']
    ])

    const list = run(`<template>
  <UPageList divide />
</template>
`)
    expect(list.reports.find(report => report.section === 'page-grids-and-lists')?.message).toContain('each child in an `li`')

    const namespace = run(`<script setup lang="ts">
import type * as UI from '@nuxt/ui'
import * as C from '#components'
type Grid = UI.PageGridProps
type Button = UI.ButtonProps
</script>

<template>
  <component :is="C.UPageColumns" />
</template>
`)
    expect(namespace.reports.filter(report => report.section === 'page-grids-and-lists').map(report => [report.line, report.message.split(' ')[0]])).toEqual([
      [4, '`PageGridProps`'],
      [9, '`UPageColumns`']
    ])
  })

  it('reports the removed ContentSearch components, their composable and theme keys', () => {
    const { code, reports } = run(`<script setup lang="ts">
const { open } = useContentSearch()
const Search = resolveComponent('UContentSearch')
import type { ContentSearchLink as Link, ButtonProps } from '@nuxt/ui'
</script>

<template>
  <UContentSearchButton />
  <LazyUContentSearch :navigation="navigation" />
  <UContentNavigation />
  <UTheme :ui="{ contentSearch: { modal: 'h-96' } }" />
  <div class="[&_[data-slot=content-search-modal]]:p-0 [&_[data-slot=modal]]:p-0" />
</template>
`)
    expect(code).toContain('<LazyUContentSearch')
    expect(reports.filter(report => report.section === 'content-search').map(report => [report.line, report.message.split(' ')[0]])).toEqual([
      [2, '`useContentSearch`'],
      [3, '`UContentSearch`'],
      [4, '`ContentSearchLink`'],
      [8, 'UContentSearchButton'],
      [9, 'UContentSearch'],
      [11, '`contentSearch`'],
      [12, '`data-slot="content-search-modal"`'],
      [12, '`data-slot="modal"`']
    ])

    const locale = run(`export default defineLocale({
  name: 'Custom',
  messages: {
    contentSearchButton: { label: 'Find' },
    contentToc: { title: 'On this page' }
  }
})
`, 'locale.ts')
    expect(locale.reports.map(report => [report.line, report.section])).toEqual([[4, 'content-search']])

    const edge = run(`<script setup lang="ts">
import { useContentSearch as useSearch } from '@nuxt/ui/composables'
import { XContentSearch as Search } from '#components'
useSearch()
</script>

<template>
  <div class="data-[slot=content-search-modal]:p-0 [&_[data-slot=modal-content]]:p-0 data-[slot=modal-overlay]:bg-default" />
  <div class="data-[slot^=content-search-]:p-0" />
  <div class="data-[slot^='content-search-']:p-0 data-[slot='content-search-input']:p-0" />
  <div class="data-[slot='content-searching']:p-0" data-slot="content-searchable" />
</template>
`, 'app.vue', { prefix: 'X' })
    expect(edge.reports.filter(report => report.section === 'content-search').map(report => [report.line, report.message.split(' ')[0]])).toEqual([
      [2, '`useContentSearch`'],
      [3, '`XContentSearch`'],
      [8, '`data-slot="content-search-modal"`'],
      [9, '`data-slot="content-search-"`'],
      [10, '`data-slot="content-search-"`'],
      [10, '`data-slot="content-search-input"`']
    ])

    const own = run(`<script setup lang="ts">
function useContentSearch() {}
useContentSearch()
const { t } = useLocale()
const label = t('contentSearchButton.label')
const placeholder = t(\`contentSearch.placeholder\`)
const other = t(\`contentSearch.\${key}\`)
const cacheKey = \`contentSearch.\${userId}\`
const member = locale.t(\`contentSearchButton.\${key}\`)
</script>
`)
    expect(own.reports.filter(report => report.section === 'content-search').map(report => report.line)).toEqual([5, 6, 7, 9])
    expect(run(`export function useContentSearch() {}
export const search = () => useContentSearch()
`, 'a.ts').reports.filter(report => report.section === 'content-search')).toEqual([])

    const exact = run(`<script setup lang="ts">
import { ContentSearchExample, UContentSearchPanel } from '#components'
import type * as UI from '@nuxt/ui'
export type { ContentSearchLink as SearchLink } from '@nuxt/ui'
type Link = UI.ContentSearchLink
type Button = UI.ButtonProps
// useContentSearch()
function useContentSearch() {}
</script>
`)
    expect(exact.reports.filter(report => report.section === 'content-search').map(report => [report.line, report.message.split(' ')[0]])).toEqual([
      [4, '`ContentSearchLink`'],
      [5, '`ContentSearchLink`']
    ])

    const alias = run(`<script setup lang="ts">
import SearchButton from '#ui/components/content/ContentSearchButton.vue'
import { useContentSearch } from '#ui/composables/useContentSearch'
</script>
`)
    expect(alias.reports.filter(report => report.section === 'content-search').map(report => report.line)).toEqual([2, 3])
  })

  it('renames the Content components', () => {
    const { code, reports } = run(`<script setup lang="ts">
import type { ContentTocLink, ContentNavigationItem, ContentNavigationProps as Props } from '@nuxt/ui'
import { LazyUContentSurround } from '#components'
import theme from '#build/ui/content/content-toc'
import ContentNavigation from '@nuxt/ui/components/content/ContentNavigation.vue'
const Toc = resolveComponent('UContentToc')
const Kebab = resolveComponent('u-content-toc')
const links: ContentTocLink[] = []
</script>

<template>
  <component :is="ContentNavigation" />
  <component :is="LazyUContentSurround" />
  <UContentToc :links="links" :ui="{ link: 'text-sm' }">
    <template #top />
  </UContentToc>
  <u-content-navigation :navigation="navigation" />
  <LazyUContentSurround :surround="surround" />
  <UTheme :ui="{ contentToc: { root: 'top-16' } }" :props="{ contentSurround: { prevIcon: 'i-lucide-arrow-left' } }" />
  <div class="[&_[data-slot=content-toc-link]]:p-0 [&_[data-slot=content-search-modal]]:p-0" />
</template>

<style>
[data-slot="content-navigation-link"] { color: red; }
</style>
`)
    expect(code).toBe(`<script setup lang="ts">
import type { PageTocLink, ContentNavigationItem, NavigationAccordionProps as Props } from '@nuxt/ui'
import { LazyUPageSurround } from '#components'
import theme from '#build/ui/page-toc'
import ContentNavigation from '@nuxt/ui/components/NavigationAccordion.vue'
const Toc = resolveComponent('UPageToc')
const Kebab = resolveComponent('u-page-toc')
const links: PageTocLink[] = []
</script>

<template>
  <component :is="ContentNavigation" />
  <component :is="LazyUPageSurround" />
  <UPageToc :links="links" :ui="{ link: 'text-sm' }">
    <template #top />
  </UPageToc>
  <u-navigation-accordion :navigation="navigation" />
  <LazyUPageSurround :surround="surround" />
  <UTheme :ui="{ pageToc: { root: 'top-16' } }" :props="{ pageSurround: { prevIcon: 'i-lucide-arrow-left' } }" />
  <div class="[&_[data-slot=page-toc-link]]:p-0 [&_[data-slot=content-search-modal]]:p-0" />
</template>

<style>
[data-slot="navigation-accordion-link"] { color: red; }
</style>
`)
    expect(sections(reports)).not.toContain('renamed-components')

    const config = run(`export default defineAppConfig({
  ui: {
    contentNavigation: { slots: { link: 'text-sm' } },
    navigationAccordion: { slots: { link: 'px-2' } }
  }
})
`, 'app.config.ts')
    expect(config.code).toContain(`contentNavigation: { slots: { link: 'text-sm' } }`)
    expect(config.reports.map(report => [report.line, report.section])).toEqual([[3, 'renamed-components']])

    const locale = run(`export default defineLocale({
  name: 'Custom',
  messages: {
    contentToc: { title: 'Sur cette page' }
  }
})
`, 'locale.ts')
    expect(locale.code).toContain(`pageToc: { title: 'Sur cette page' }`)

    const file = run(`<script setup lang="ts">
import UContentToc from '@nuxt/ui/components/content/ContentToc.vue'
import type { ContentTocProps } from '#ui/components/content/ContentToc.vue'
</script>

<template>
  <UContentToc />
</template>
`)
    expect(file.code).toContain(`import UPageToc from '@nuxt/ui/components/PageToc.vue'`)
    expect(file.code).toContain(`import type { PageTocProps } from '#ui/components/PageToc.vue'`)
    expect(file.code).toContain('<UPageToc />')

    const barrel = run(`export type { ContentTocLink, ContentSurroundProps as SurroundProps } from '@nuxt/ui'
import type { ContentTocProps } from '@nuxt/ui'
export type { ContentTocProps }
`, 'types.ts')
    expect(barrel.code).toBe(`export type { PageTocLink as ContentTocLink, PageSurroundProps as SurroundProps } from '@nuxt/ui'
import type { PageTocProps } from '@nuxt/ui'
export type { PageTocProps as ContentTocProps }
`)
    expect(run(barrel.code, 'types.ts').code).toBe(barrel.code)

    const paths = run(`export { default as Toc } from '@nuxt/ui/components/content/ContentToc.vue'
export * from '#build/ui/content/content-surround'
const Navigation = () => import('@nuxt/ui/components/content/ContentNavigation.vue')
`, 'components.ts')
    expect(paths.code).toBe(`export { default as Toc } from '@nuxt/ui/components/PageToc.vue'
export * from '#build/ui/page-surround'
const Navigation = () => import('@nuxt/ui/components/NavigationAccordion.vue')
`)

    const shorthand = run(`<script setup lang="ts">
import { UContentToc } from '#components'
const registry = { UContentToc }
</script>
`)
    expect(shorthand.code).toContain('const registry = { UContentToc: UPageToc }')

    const edge = run(`<script setup lang="ts">
export type { ContentTocProps } from '#ui/components/content/ContentToc.vue'
import { UContentToc } from '#components'
class Registry { UContentToc() { return UContentToc } }
new Registry().UContentToc()
</script>

<template>
  <component :is="load(() => import('@nuxt/ui/components/content/ContentToc.vue'))" />
</template>
`)
    expect(edge.code).toContain(`export type { PageTocProps as ContentTocProps } from '#ui/components/PageToc.vue'`)
    expect(edge.code).toContain('class Registry { UContentToc() { return UPageToc } }')
    expect(edge.code).toContain('new Registry().UContentToc()')
    expect(edge.code).toContain(`import('@nuxt/ui/components/PageToc.vue')`)

    const generic = run(`<script setup lang="ts" generic="T extends ContentNavigationLink">
import type { ContentNavigationLink } from '@nuxt/ui'
</script>
`)
    expect(generic.code).toContain('generic="T extends NavigationAccordionLink"')

    const quoted = run(`<script setup lang="ts" generic="T extends ContentNavigationLink & { kind: 'page' }">
import type { ContentNavigationLink } from '@nuxt/ui'
</script>
`)
    expect(quoted.code).toContain(`generic="T extends NavigationAccordionLink & { kind: 'page' }"`)

    const literal = run(`<script setup lang="ts" generic="T extends ContentNavigationLink & { kind: 'ContentNavigationLink' }">
import type { ContentNavigationLink } from '@nuxt/ui'
const { t } = useLocale()
const title = t('contentToc.title')
const other = locale.t('contentToc')
</script>
`)
    expect(literal.code).toContain(`generic="T extends NavigationAccordionLink & { kind: 'ContentNavigationLink' }"`)
    expect(literal.code).toContain(`t('contentToc.title')`)
    expect(literal.reports.map(report => report.message)).toContain('If `contentToc.title` reads the Nuxt UI locale, it is now `pageToc.title`')
    expect(literal.code).toContain(`locale.t('contentToc')`)

    const resolved = run(`<template>
  <component :is="resolveComponent('UContentToc')" />
</template>
`)
    expect(resolved.code).toContain(`resolveComponent('UPageToc')`)

    const jsxNamespace = run(`import * as C from '#components'
export default () => <C.UContentToc />
`, 'components/Toc.tsx')
    expect(jsxNamespace.reports.map(report => report.message)).toContain('`UContentToc` is now `UPageToc`')

    const jsx = run(`import { UContentToc } from '#components'
export default () => <UContentToc links={[]}></UContentToc>
`, 'components/Toc.tsx')
    expect(jsx.code).toContain('<UPageToc links={[]}></UPageToc>')

    const reexport = run(`export { UContentToc as Toc, UContentSurround } from '#components'
`, 'components/index.ts')
    expect(reexport.code).toContain(`export { UPageToc as Toc, UPageSurround as UContentSurround } from '#components'`)

    const variants = run(`<template>
  <UTheme :variants="{ contentToc: { color: 'neutral' } }" />
</template>
`)
    expect(variants.code).toContain(`:variants="{ pageToc: { color: 'neutral' } }"`)

    const namespace = run(`<script setup lang="ts">
import type * as UI from '@nuxt/ui'
import * as C from '#components'
type Link = UI.ContentTocLink
type Button = UI.ButtonProps
</script>

<template>
  <component :is="C.UContentToc" />
</template>
`)
    expect(namespace.reports.map(report => [report.line, report.message])).toEqual([
      [4, '`ContentTocLink` is now `PageTocLink`'],
      [9, '`UContentToc` is now `UPageToc`']
    ])

    const bound = run(`export default defineAppConfig({
  ui: { contentToc: tocTheme }
})
`, 'app.config.ts')
    expect(bound.code).toContain('ui: { pageToc: tocTheme }')

    const extended = run(`export default extendLocale(en, {
  messages: { contentToc: { title: 'Contents' } }
})
`, 'locale.ts')
    expect(extended.code).toContain(`messages: { pageToc: { title: 'Contents' } }`)
  })
})
