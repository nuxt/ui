import { describe, expect, it } from 'vitest'
import { migrate } from '../../src/codemod'

const run = (code: string, filename = 'app.vue', prefix?: string) => migrate(code, filename, { sections: ['start-and-end-sides'], prefix })

describe('start-and-end-sides', () => {
  it('maps side and position props', () => {
    const { code, reports } = run(`<template>
  <USlideover side="left" />
  <UChip position="bottom-left" inset />
  <UHeader toggle-side="right" />
  <UDashboardSidebar side="right" :toggleSide="'left'" />
  <UToaster position="top-right" />
  <USlideover side="top" />
</template>
`)
    expect(code).toBe(`<template>
  <USlideover side="start" />
  <UChip position="bottom-start" inset />
  <UHeader toggle-side="end" />
  <UDashboardSidebar side="end" :toggleSide="'start'" />
  <UToaster position="top-end" />
  <USlideover side="top" />
</template>
`)
    expect(reports).toEqual([])
  })

  it('renames the Drawer `direction` prop to `side`', () => {
    const { code } = run(`<template>
  <UDrawer direction="left" />
  <UDrawer direction="top" />
  <UDrawer :direction="isMobile ? 'bottom' : 'right'" />
</template>
`)
    expect(code).toBe(`<template>
  <UDrawer side="start" />
  <UDrawer side="top" />
  <UDrawer :side="isMobile ? 'bottom' : 'end'" />
</template>
`)
  })

  it('maps sides in object props', () => {
    const { code } = run(`<template>
  <UApp :toaster="{ position: 'top-right', duration: 3000 }">
    <UChatMessages :user="{ side: 'left' }" :assistant="{ side: 'right', variant: 'soft' }" />
  </UApp>
</template>
`)
    expect(code).toBe(`<template>
  <UApp :toaster="{ position: 'top-end', duration: 3000 }">
    <UChatMessages :user="{ side: 'start' }" :assistant="{ side: 'end', variant: 'soft' }" />
  </UApp>
</template>
`)
  })

  it('renames `left` and `right` slots and `ui` keys', () => {
    const { code } = run(`<template>
  <UHeader :ui="{ left: 'gap-2', right: 'gap-1' }">
    <template #left>
      <AppLogo />
    </template>

    <template v-slot:right>
      <UColorModeButton />
    </template>
  </UHeader>

  <UPage>
    <template #left>
      <USplitter>
        <template #left />
      </USplitter>
    </template>
  </UPage>
</template>
`)
    expect(code).toBe(`<template>
  <UHeader :ui="{ start: 'gap-2', end: 'gap-1' }">
    <template #start>
      <AppLogo />
    </template>

    <template v-slot:end>
      <UColorModeButton />
    </template>
  </UHeader>

  <UPage>
    <template #start>
      <USplitter>
        <template #left />
      </USplitter>
    </template>
  </UPage>
</template>
`)
  })

  it('leaves Reka UI sides and other components alone', () => {
    const input = `<template>
  <UTooltip :content="{ side: 'right' }" />
  <UPopover :content="{ side: 'left' }" />
  <MySlideover side="left" />
  <UButton class="text-left" />
</template>
`
    expect(run(input).code).toBe(input)
  })

  it('follows the component prefix', () => {
    const { code } = run(`<template>
  <NuxtSlideover side="left" />
  <nuxt-chip position="top-left" />
  <USlideover side="left" />
</template>
`, 'app.vue', 'Nuxt')
    expect(code).toBe(`<template>
  <NuxtSlideover side="start" />
  <nuxt-chip position="top-start" />
  <USlideover side="left" />
</template>
`)
  })

  it('maps `<UTheme>` props and ui', () => {
    const { code } = run(`<template>
  <UTheme :props="{ slideover: { side: 'left' }, drawer: { direction: 'right' } }" :ui="{ header: { right: 'gap-4' } }">
    <slot />
  </UTheme>
</template>
`)
    expect(code).toBe(`<template>
  <UTheme :props="{ slideover: { side: 'start' }, drawer: { side: 'end' } }" :ui="{ header: { end: 'gap-4' } }">
    <slot />
  </UTheme>
</template>
`)
  })

  it('reports values it can\'t read', () => {
    const { code, reports } = run(`<template>
  <USlideover :side="sidebarSide" />
  <UHeader :ui="headerUi" />
  <UApp :toaster="toaster" />
</template>

<style scoped>
.panel[data-side=left] { inset-inline-start: 0 }
</style>
`)
    expect(code).toContain(':side="sidebarSide"')
    expect(reports.map(report => [report.line, report.message])).toEqual([
      [2, expect.stringContaining('`side` on USlideover')],
      [3, expect.stringContaining('`ui` on UHeader')],
      [4, expect.stringContaining('`toaster` on UApp')],
      [8, expect.stringContaining('`.panel[data-side=left]`')]
    ])
  })

  it('migrates app config', () => {
    const { code } = run(`export default defineAppConfig({
  ui: {
    // Sidebar on the right
    header: {
      slots: {
        left: 'gap-2',
        right: "gap-1"
      },
      variants: {
        toggleSide: {
          left: { toggle: 'ms-0' }
        }
      }
    },
    drawer: {
      defaultVariants: {
        direction: 'right'
      }
    },
    chip: {
      variants: {
        position: {
          'top-right': { base: 'top-1' }
        }
      },
      compoundVariants: [{ position: ['top-left', 'bottom-left'], class: 'ms-1' }]
    },
    page: {
      compoundVariants: [{ left: true, right: false, class: { center: 'lg:col-span-8' } }]
    },
    contentSurround: {
      variants: {
        direction: {
          left: { link: 'text-start' },
          right: { link: 'text-end' }
        }
      }
    },
    button: {
      slots: {
        base: 'text-left'
      }
    }
  }
})
`, 'app.config.ts')
    expect(code).toBe(`export default defineAppConfig({
  ui: {
    // Sidebar on the right
    header: {
      slots: {
        start: 'gap-2',
        end: "gap-1"
      },
      variants: {
        toggleSide: {
          start: { toggle: 'ms-0' }
        }
      }
    },
    drawer: {
      defaultVariants: {
        side: 'end'
      }
    },
    chip: {
      variants: {
        position: {
          'top-end': { base: 'top-1' }
        }
      },
      compoundVariants: [{ position: ['top-start', 'bottom-start'], class: 'ms-1' }]
    },
    page: {
      compoundVariants: [{ start: true, end: false, class: { center: 'lg:col-span-8' } }]
    },
    contentSurround: {
      variants: {
        direction: {
          start: { link: 'text-start' },
          end: { link: 'text-end' }
        }
      }
    },
    button: {
      slots: {
        base: 'text-left'
      }
    }
  }
})
`)
  })

  it('migrates the Vue plugin `ui` option', () => {
    const { code } = run(`import ui from '@nuxt/ui/vue-plugin'

app.use(ui, {
  ui: {
    slideover: { defaultVariants: { side: 'left' } }
  }
})
`, 'main.ts')
    expect(code).toContain(`slideover: { defaultVariants: { side: 'start' } }`)
  })

  it('reports CSS selectors on the old sides', () => {
    const { reports } = run(`[data-slot=left] { flex: 1 }
[data-side="right"] .toast { right: 0 }
[data-slot=header-left] { gap: 0 }
[data-slot=header-start] { gap: 0 }
`, 'main.css')
    expect(reports.map(report => report.line)).toEqual([1, 2, 3])
  })

  it('reports Tailwind selectors on the old sides', () => {
    const { reports } = run(`<template>
  <USlideover :ui="{ content: 'data-[side=left]:ms-2' }" />
  <div class="[&_[data-slot=left]]:flex" />
  <div class="data-[side=start]:ms-2" />
</template>
`)
    expect(reports.map(report => report.line)).toEqual([2, 3])
  })

  it('keeps a file with nothing to migrate as it is', () => {
    const code = `/// <reference types="vite/client" />
const a = { ...b ?? c }
`
    expect(run(code, 'src/vite-env.d.ts')).toEqual({ code, carry: [], changes: [], notes: [], reports: [] })
  })

  it('maps lazy components', () => {
    const { code } = run(`<template>
  <LazyUSlideover side="left" />
  <lazy-u-chip position="top-left" />
</template>
`)
    expect(code).toBe(`<template>
  <LazyUSlideover side="start" />
  <lazy-u-chip position="top-start" />
</template>
`)
  })

  it('maps `v-bind` objects and reports the others', () => {
    const { code, reports } = run(`<template>
  <USlideover v-bind="{ side: 'left', title: 'Menu' }" />
  <UDrawer v-bind="{ direction: 'right' }" />
  <USlideover v-bind="options" />
  <UButton v-bind="options" />
</template>
`)
    expect(code).toContain(`<USlideover v-bind="{ side: 'start', title: 'Menu' }" />`)
    expect(code).toContain(`<UDrawer v-bind="{ side: 'end' }" />`)
    expect(reports.map(report => [report.line, report.message])).toEqual([
      [4, expect.stringContaining('`v-bind` on USlideover')]
    ])
  })

  it('maps props passed from scripts', () => {
    const { code, reports } = run(`import { LazyUSlideover, USlideover } from '#components'

const overlay = useOverlay()
const slideover = overlay.create(USlideover, { props: { side: 'left' } })
const vnode = h(USlideover, { side: 'right' })
const lazy = overlay.create(LazyUSlideover, { props: { side: 'left' } })
const { size } = useResizable('panel', { side: 'left' })
const { width } = useResizable('panel', { side: panelSide })
`, 'composables/panel.ts')
    expect(code).toBe(`import { LazyUSlideover, USlideover } from '#components'

const overlay = useOverlay()
const slideover = overlay.create(USlideover, { props: { side: 'start' } })
const vnode = h(USlideover, { side: 'end' })
const lazy = overlay.create(LazyUSlideover, { props: { side: 'start' } })
const { size } = useResizable('panel', { side: 'start' })
const { width } = useResizable('panel', { side: panelSide })
`)
    expect(reports.map(report => [report.line, report.message])).toEqual([
      [8, expect.stringContaining('`side` on `useResizable`')]
    ])
  })

  it('reports physical classes on a renamed side', () => {
    const { code, reports } = run(`export default defineAppConfig({
  ui: {
    chip: {
      variants: {
        position: {
          'top-right': { base: 'top-0 right-4' },
          'bottom-right': { base: 'bottom-0 inset-e-4' }
        }
      }
    },
    slideover: {
      compoundVariants: [{ side: 'left', class: { content: 'md:ml-4' } }]
    }
  }
})
`, 'app.config.ts')
    expect(code).toContain(`'top-end': { base: 'top-0 right-4' }`)
    expect(reports.map(report => [report.line, report.message])).toEqual([
      [6, expect.stringContaining('`right-4`')],
      [12, expect.stringContaining('`md:ml-4`')]
    ])
  })

  it('keeps same-name shorthands reading their variable', () => {
    const { code, reports } = run(`<template>
  <UDrawer :direction />
  <USlideover :side />
</template>
`)
    expect(code).toContain('<UDrawer :side="direction" />')
    expect(reports.map(report => [report.line, report.message])).toEqual([
      [2, expect.stringContaining('`side` on UDrawer')],
      [3, expect.stringContaining('`side` on USlideover')]
    ])
  })

  it('reports expressions with HTML entities instead of editing them', () => {
    const input = `<template>
  <UChip :position="ok &amp;&amp; 'top-left'" />
</template>
`
    const { code, reports } = run(input)
    expect(code).toBe(input)
    expect(reports.map(report => report.line)).toEqual([2])
  })

  it('maps JSX', () => {
    const { code, reports } = run(`export const Panel = () => (
  <USlideover side="left" title="Menu">
    <UDrawer direction={'right'} />
    <UChip position={position} />
  </USlideover>
)
`, 'components/Panel.tsx')
    expect(code).toBe(`export const Panel = () => (
  <USlideover side="start" title="Menu">
    <UDrawer side={'end'} />
    <UChip position={position} />
  </USlideover>
)
`)
    expect(reports.map(report => report.line)).toEqual([4])
  })

  it('renames slot keys inside variants of a renamed-slot component', () => {
    const { code } = run(`export default defineAppConfig({
  ui: {
    banner: { variants: { color: { primary: { left: 'gap-2' } } } },
    page: { variants: { left: { true: { right: 'lg:col-span-3' } } } }
  }
})
`, 'app.config.ts')
    expect(code).toContain(`banner: { variants: { color: { primary: { start: 'gap-2' } } } }`)
    expect(code).toContain(`page: { variants: { start: { true: { end: 'lg:col-span-3' } } } }`)
  })

  it('parses decorators', () => {
    const { code } = run(`<script lang="ts">
@Component
export default class Panel extends Vue {}
</script>

<template>
  <USlideover side="left" />
</template>
`)
    expect(code).toContain('<USlideover side="start" />')
  })

  it('follows a multi-word prefix in kebab-case tags', () => {
    const { code } = run(`<template>
  <nuxt-ui-slideover side="left" />
  <NuxtUiSlideover side="right" />
</template>
`, 'app.vue', 'NuxtUi')
    expect(code).toBe(`<template>
  <nuxt-ui-slideover side="start" />
  <NuxtUiSlideover side="end" />
</template>
`)
  })

  it('reports spreads and computed keys it can\'t read', () => {
    const { code, reports } = run(`<script setup lang="ts">
const panel = useResizable('panel', options)
const other = useResizable('other', { ...options, side: 'left' })
const plain = useResizable('plain')
</script>

<template>
  <USlideover v-bind="{ ...options, side: 'left' }" />
  <UHeader :ui="{ ...ui, left: 'flex' }" />
  <UChatMessages :user="{ [key]: 'left' }" />
</template>
`, 'app.vue')
    expect(code).toContain(`{ ...options, side: 'start' }`)
    expect(code).toContain(`useResizable('other', { ...options, side: 'start' })`)
    expect(code).toContain(`{ ...ui, start: 'flex' }`)
    expect(reports.map(report => [report.line, report.message.split(':')[0]])).toEqual([
      [2, '`useResizable` options'],
      [3, '`useResizable` options'],
      [8, 'Props of USlideover'],
      [9, '`ui` on UHeader'],
      [10, '`user` on UChatMessages']
    ])
  })

  it('reports dynamic theme values, not the classes of renamed slots', () => {
    const { code, reports } = run(`export default defineAppConfig({
  ui: {
    header: {
      slots: { left: 'right-4 flex' }
    },
    slideover: {
      defaultVariants: { side: panelSide },
      compoundVariants: [{ side: sides, class: { content: 'w-64' } }]
    }
  }
})
`, 'app.config.ts')
    // The slots already followed the writing direction: their classes aren't reported
    expect(code).toContain(`slots: { start: 'right-4 flex' }`)
    expect(reports.map(report => report.line)).toEqual([7, 8])
    expect(reports[0]!.message).toContain('`defaultVariants.side`')
    expect(reports[1]!.message).toContain('`compoundVariants` `side`')
  })

  it('maps the `chip` and `menu` props', () => {
    const { code, reports } = run(`<template>
  <UUser :chip="{ position: 'top-left' }" />
  <UAvatar :chip="{ color: 'primary', position: 'bottom-left' }" />
  <UAvatar chip />
  <UAvatar :chip="true" v-bind="avatar" />
  <UHeader mode="slideover" :menu="{ side: 'left' }" />
  <UDashboardSidebar mode="drawer" :menu="{ direction: 'right', handle: false }" />
</template>
`)
    expect(code).toBe(`<template>
  <UUser :chip="{ position: 'top-start' }" />
  <UAvatar :chip="{ color: 'primary', position: 'bottom-start' }" />
  <UAvatar chip />
  <UAvatar :chip="true" v-bind="avatar" />
  <UHeader mode="slideover" :menu="{ side: 'start' }" />
  <UDashboardSidebar mode="drawer" :menu="{ side: 'end', handle: false }" />
</template>
`)
    expect(reports).toEqual([])
  })

  it('reports `ui` objects that aren\'t a theme and `useResizable` it can\'t tell apart, without editing them', () => {
    const source = `export const useUiStore = defineStore('ui', () => {
  const state = reactive({ ui: { header: { left: 'Menu', right: 'Account' }, page: { left: true } } })
  const panel = useResizable(el, { side: 'left' })
  const other = useResizable(el, { side: 'top' })
  return { state, panel, other }
})
`
    const { code, reports } = run(source, 'stores/ui.ts')
    expect(code).toBe(source)
    expect(reports.map(report => [report.line, report.message])).toEqual([
      [2, 'If this sets UHeader slots, `left` and `right` are now `start` and `end`.'],
      [2, 'If this sets UPage slots, `left` and `right` are now `start` and `end`.'],
      [3, 'If this is Nuxt UI\'s `useResizable`, a `side` of `left` or `right` is now `start` or `end`.']
    ])
  })

  it('leaves a project\'s own `useResizable` alone, and migrates Nuxt UI\'s with any key', () => {
    const own = `import { useResizable } from '~/composables/resizable'
const panel = useResizable(el, { side: 'left' })
`
    expect(run(own, 'a.ts')).toMatchObject({ code: own, reports: [] })
    expect(run(`import { useResizable } from '@nuxt/ui/composables'
const panel = useResizable(key, { side: 'left' })
`, 'b.ts').code).toContain(`{ side: 'start' }`)
  })

  it('resolves `useResizable` at each call\'s scope', () => {
    const { code } = run(`import { useResizable } from '@nuxt/ui/composables'
const panel = useResizable('panel', { side: 'left' })
function local() {
  const useResizable = localResize
  return useResizable(el, { side: 'left' })
}
function helper(useResizable) {
  return useResizable(el, { side: 'right' })
}
`, 'c.ts')
    expect(code).toBe(`import { useResizable } from '@nuxt/ui/composables'
const panel = useResizable('panel', { side: 'start' })
function local() {
  const useResizable = localResize
  return useResizable(el, { side: 'left' })
}
function helper(useResizable) {
  return useResizable(el, { side: 'right' })
}
`)
  })

  it('resolves `useResizable` called on a namespace', () => {
    const source = `import * as resize from '~/composables/resizable'
import * as ui from '@nuxt/ui/composables'
const a = resize.useResizable('panel', { side: 'left' })
const b = ui.useResizable('panel', { side: 'left' })
const c = store.useResizable('panel', { side: 'left' })
`
    const { code, reports } = run(source, 'd.ts')
    expect(code).toBe(source.replace(`b = ui.useResizable('panel', { side: 'left' })`, `b = ui.useResizable('panel', { side: 'start' })`))
    expect(reports.map(report => report.line)).toEqual([5])
  })

  it('renames slots of a script `ui` object bound to a `<UTheme>`', () => {
    const { code } = run(`<script setup lang="ts">
const options = { ui: { header: { left: 'font-bold' } } }
</script>

<template>
  <UTheme v-bind="options"><UHeader /></UTheme>
</template>
`)
    expect(code).toContain(`{ ui: { header: { start: 'font-bold' } } }`)
  })

  it('reports side props on dynamic components', () => {
    const { code, reports } = run(`<template>
  <component :is="drawer" direction="right" />
  <component :is="panel" :side="dir" />
  <component :is="chip" position="top" />
  <component :is="drawer" direction="top" />
  <component :is="panel" :side="\`\${dir}\`" />
  <component :is="chip" :position="\`top\`" />
</template>
`)
    expect(code).toContain(`direction="right"`)
    expect(reports.map(report => report.line)).toEqual([2, 3, 5, 6])
    expect(reports[0]!.message).toContain('`direction` is now `side`')
  })

  it('maps side variants in slot function calls', () => {
    const { code, reports } = run(`<template>
  <UHeader>
    <template #toggle="{ open, toggle, ui }">
      <UButton :class="ui.toggle({ toggleSide: 'right' })" :aria-expanded="open" @click="toggle" />
      <span :class="ui.toggle({ toggleSide: dir })" />
      <span :class="classes.toggle({ toggleSide: 'right' })" />
    </template>
    <template #body="{ ui: classes }">
      <span :class="classes.toggle({ toggleSide: 'left' })" />
    </template>
    <template #content="{ 'ui': quoted }">
      <span :class="quoted.toggle({ toggleSide: 'left' })" />
    </template>
    <template #left="{ ui: defaulted } = {}">
      <span :class="defaulted.toggle({ toggleSide: 'left' })" />
    </template>
  </UHeader>
  <span :class="ui.toggle({ toggleSide: 'right' })" />
</template>
`)
    expect(code).toContain(`ui.toggle({ toggleSide: 'end' })`)
    expect(code).toContain(`classes.toggle({ toggleSide: 'right' })`)
    expect(code).toContain(`classes.toggle({ toggleSide: 'start' })`)
    expect(code).toContain(`quoted.toggle({ toggleSide: 'start' })`)
    expect(code).toContain(`defaulted.toggle({ toggleSide: 'start' })`)
    expect(code).toContain(`<span :class="ui.toggle({ toggleSide: 'right' })" />`)
    expect(run(`const ui = { side: (options: { side: string }) => options.side === 'left' }
const left = ui.side({ side: 'left' })
`, 'a.ts').code).toContain(`ui.side({ side: 'left' })`)
    expect(reports.map(report => report.message)).toEqual(['`toggleSide` in `ui.toggle()`: values that name a side are now `start`, `end`. Check what this expression evaluates to.'])
  })

  it('refuses non-HTML templates', () => {
    expect(() => run(`<template lang="pug">
USlideover(side="left")
</template>
`)).toThrow('isn\'t supported')
  })
})
