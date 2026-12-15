import { describe, expect, it } from 'vitest'
import { migrate, migrateFiles } from '../../src/codemod'

const run = (code: string, filename = 'app.vue') => migrate(code, filename)
const sections = (reports: { section: string }[]) => reports.map(report => report.section)

describe('components', () => {
  it('moves the filter props into `filter`', () => {
    const { code, reports } = run(`<template>
  <USelectMenu :search-input="false" :ui="{ input: 'border-b-0' }" />
  <UCommandPalette placeholder="Search..." icon="i-lucide-box" :autofocus="false" />
  <UCommandPalette :input="{ variant: 'none' }" placeholder="Go" />
  <UDashboardSearch :input="false" />
  <UListbox filter autofocus />
  <UTheme :ui="{ dropdownMenu: { input: 'h-8' } }" />
</template>
`)
    expect(code).toBe(`<template>
  <USelectMenu :filter="false" :ui="{ filter: 'border-b-0' }" />
  <UCommandPalette :filter="{ placeholder: 'Search...', icon: 'i-lucide-box', autofocus: false }" />
  <UCommandPalette :filter="{ variant: 'none', placeholder: 'Go' }" />
  <UDashboardSearch :filter="false" />
  <UListbox :filter="{ autofocus: true }" />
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
table.value?.tableApi?.getState().pagination
</script>

<template>
  <UDrawer side="end" v-model:snap-point="snap" @close="onClose" />
  <UCarousel :default-value="2" :draggable="false" @update:model-value="onSelect" />
  <UTable v-model:column-resizing="info" :sorting-options="{ enableMultiSort: true }" />
</template>
`)
    expect(sections(reports)).toEqual(['carousel-built-on-reka-ui', 'tanstack-table-v9', 'drawer-built-on-reka-ui', 'tanstack-table-v9'])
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
    pageGrid: {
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
    pageGrid: {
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
  it('rewrites imports', () => {
    const { code, reports } = run(`import { useEditorMenu, useToast } from '@nuxt/ui/composables'
import { mergeClasses } from '@nuxt/ui/utils'
import type { ClassValue, TVConfig } from 'tailwind-variants'
import { provideThemeContext } from '@nuxt/ui/composables'
import { tv } from 'tailwind-variants'

const classes = mergeClasses(appConfig.ui.myComponent?.base, props.class)
const { style } = useScrollShadow(el)
document.querySelector('[data-slot="header"]')
`, 'a.ts')
    expect(code).toBe(`import { useToast } from '@nuxt/ui/composables'
import { useEditorMenu } from '@nuxt/ui/composables/useEditorMenu'
import type { ClassValue, TVMergeConfig as TVConfig } from '@nuxt/ui'
import { provideThemeContext } from '@nuxt/ui/composables'
import { tv } from 'tailwind-variants'

const classes = [appConfig.ui.myComponent?.base, props.class]
const { style } = useScrollShadow(el)
document.querySelector('[data-slot="header"]')
`)
    expect(sections(reports)).toEqual(['theme-context', 'usescrollshadow-composable', 'data-slot-attributes'])
  })
})
