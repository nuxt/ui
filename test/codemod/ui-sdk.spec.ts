import { describe, expect, it } from 'vitest'
import { migrate } from '../../src/codemod'

const run = (code: string, filename = 'app.vue') => migrate(code, filename)

describe('ui sdk', () => {
  it('unwraps UApp, renames and merges components', () => {
    const { code, reports } = run(`<template>
  <UApp :toaster="{ position: 'top-right' }" :locale="fr">
    <UModal v-model:open="open" title="Hi">
      <UButton label="Open" />
    </UModal>
    <USlideover title="Panel" />
    <USelectMenu v-model="value" :items="items" />
    <UInputTags v-model="tags" :max="5" />
    <UContextMenu :items="items">
      <div>Right click</div>
    </UContextMenu>
    <UDropdownMenu :items="items" />
  </UApp>
</template>
<script setup lang="ts">
import type { ModalProps } from '@nuxt/ui'
</script>
`)
    expect(code).toBe(`<template>
  <UDialog v-model:open="open" title="Hi">
    <UButton label="Open" />
  </UDialog>
  <UDrawer title="Panel" side="end" size="sm" close />
  <USelect v-model="value" :items="items" input />
  <UCombobox v-model="tags" :max-selected="5" multiple allow-custom-value />
  <UMenu :items="items">
    <template #context>
      <div>Right click</div>
    </template>
  </UMenu>
  <UMenu :items="items" />
  <UToaster position="top-end" />
</template>
<script setup lang="ts">
import type { DialogProps } from '@nuxt/ui'
</script>
`)
    expect(reports.map(report => report.section)).toEqual(['app-component', 'items'])
  })

  it('reports that a nested UApp locale needs a dir of its own', () => {
    const { reports } = run(`<template>
  <UApp :locale="ar" dir="rtl">
    <slot />
  </UApp>
</template>
`)
    expect(reports.map(report => report.message)).toEqual([
      expect.stringContaining('only sets the locale of this subtree: put `dir` on an element around it'),
      expect.stringContaining('only sets the locale of this subtree: put `dir` on an element around it')
    ])
  })

  it('turns the Toaster pause props into `pause-on-*` with the opposite value', () => {
    const { code, reports } = run(`<template>
  <UToaster disable-hover-pause :disable-window-blur-pause="false" disable-swipe />
  <UToaster :disable-hover-pause="paused" />
</template>
`)
    expect(code).toBe(`<template>
  <UToaster :pause-on-hover="false" />
  <UToaster :disable-hover-pause="paused" />
</template>
`)
    expect(reports.map(report => report.message)).toEqual([expect.stringContaining('`pause-on-hover`')])

    expect(run(`<template>
  <UApp :toaster="{ disableHoverPause: true, disableWindowBlurPause: away, disableSwipe: true, position: 'top-right' }">
    <NuxtPage />
  </UApp>
</template>
`).code).toBe(`<template>
  <NuxtPage />
  <UToaster :pause-on-hover="false" :pause-on-window-blur="!away" position="top-end" />
</template>
`)
  })

  it('migrates the Stepper slot, controls and number values', () => {
    const { code, reports } = run(`<template>
  <UStepper ref="stepper" :items="items" :default-value="1" :ui="{ header: 'gap-2', content: 'p-4' }" @next="onNext">
    <template #content="{ item }">{{ item.title }}</template>
  </UStepper>
  <UButton :disabled="!stepper?.hasNext" @click="stepper?.next()" />
</template>
<script setup lang="ts">
const stepper = useTemplateRef('stepper')
const back = () => stepper.value?.prev()
</script>
`)
    expect(code).toBe(`<template>
  <UStepper ref="stepper" :items="items" default-value="1" :ui="{ list: 'gap-2', panel: 'p-4' }" @next="onNext">
    <template #panel="{ item }">{{ item.title }}</template>
  </UStepper>
  <UButton :disabled="!stepper?.hasNext" @click="stepper?.next()" />
</template>
<script setup lang="ts">
const stepper = useTemplateRef('stepper')
const back = () => stepper.value?.controller.previous()
</script>
`)
    expect(reports.map(report => report.message)).toEqual(expect.arrayContaining([expect.stringContaining('`next-press`')]))
  })

  it('migrates component props and slots', () => {
    const { code } = run(`<template>
  <UAccordion type="multiple" :unmount-on-hide="false" :items="items">
    <template #content="{ item }">{{ item.label }}</template>
  </UAccordion>
  <UTabs :items="items" :content="false" activation-mode="manual" />
  <UNavigationMenu orientation="vertical" :items="links" />
  <UHeader mode="slideover" />
  <UTooltip text="Copy" :delay-duration="0" disable-closing-trigger />
  <UProgress v-model="value" size="xl" />
  <UFieldGroup><UButton /></UFieldGroup>
  <UCarousel :items="items" :start-index="1" />
  <UToggle default-value name="x" :ui="{ base: 'p-2' }" />
  <UToggleGroup v-model="v" type="multiple" roving-focus :items="items" :ui="{ item: 'p-1' }" />
  <UToggleGroup v-model="w" type="single" :items="items" />
</template>
<script setup lang="ts">
const group = useFieldGroup()
defineShortcuts({ meta_k: () => open.value = true })
</script>
`)
    expect(code).toBe(`<template>
  <UAccordion multiple keep-mounted :items="items">
    <template #panel="{ item }">{{ item.label }}</template>
  </UAccordion>
  <UTabs :items="items" :panel="false" activation="manual" />
  <UNavigationAccordion :items="links" />
  <UHeader mode="drawer" />
  <UTooltip text="Copy" :delay="0" :close-on-press="false" />
  <UProgress :value="value" size="xl" />
  <UButtonGroup><UButton /></UButtonGroup>
  <UCarousel :items="items" :default-page="2" />
  <UToggle default-pressed :ui="{ root: 'p-2' }" />
  <UToggleGroup v-model="v" multiple :items="items" :ui="{ toggle: 'p-1' }" />
  <UToggleGroup v-model="w" :items="items" />
</template>
<script setup lang="ts">
const group = useButtonGroup()
defineShortcuts({ 'mod+k': () => open.value = true })
</script>
`)
  })

  it('renames theme slots in the app config', () => {
    const { code, reports } = run(`export default defineAppConfig({
  ui: {
    toggle: { base: 'p-2' },
    calendar: { slots: { headingLabel: 'a', cell: 'b', cellTrigger: 'c' } },
    prose: {
      codeGroup: { slots: { trigger: 'a', triggerIcon: 'b' } },
      codeTree: { slots: { list: 'x', linkLabel: 'y' }, variants: { active: { true: { link: 'z' } } } },
      img: { slots: { overlay: 'o' } }
    }
  }
})
`, 'app.config.ts')
    expect(code).toBe(`export default defineAppConfig({
  ui: {
    toggle: { slots: { root: 'p-2' } },
    calendar: { slots: { heading: 'a', day: 'b', cellTrigger: 'c' } },
    prose: {
      codeGroup: { slots: { tab: 'a', tabIcon: 'b' } },
      codeTree: { slots: { tree: 'x', itemText: 'y' }, variants: { active: { true: { link: 'z' } } } },
      img: { slots: { backdrop: 'o' } }
    }
  }
})
`)
    expect(reports.map(report => report.section)).toEqual(['calendar-dateinput-and-timeinput', 'prose-components'])
  })

  it('migrates the prose accordion in Markdown', () => {
    const { code } = run(`::accordion{type="single"}
::

::accordion{type="multiple" class="x"}
::
`, 'content/index.md')
    expect(code).toBe(`::accordion{:multiple="false"}
::

::accordion{class="x"}
::
`)
  })

  it('notes the removed dependencies', () => {
    expect(run(`import Fuse from 'fuse.js'\n`, 'search.ts').notes).toEqual(['removed-dependencies'])
    expect(run(`import { useFuse } from '@vueuse/integrations/useFuse'\n`, 'search.ts').notes).toEqual(['removed-dependencies'])
  })
  it('migrates what the templates use', () => {
    const { code, reports } = run(`<script setup lang="ts">
import type { DropdownMenuItem, NavigationMenuItem, EditorToolbarItem } from '@nuxt/ui'
import { mapEditorItems } from '@nuxt/ui/utils/editor'

const links = [[{ label: 'Home', to: '/', defaultOpen: true }], [{ label: 'Docs', to: '/docs' }]] satisfies NavigationMenuItem[][]
const groups = computed(() => [{
  id: 'links',
  label: 'Go to',
  items: links.flat()
}])
const menu = (): DropdownMenuItem[][] => [[{ label: 'Copy' }], [{
  label: 'Theme',
  children: [{ label: 'Dark', type: 'checkbox', onUpdateChecked: (v: boolean) => {} }]
}]]
const rows = (editor: Editor) => mapEditorItems(editor, [[{ kind: 'duplicate', label: 'Duplicate' }], [{ kind: 'delete', label: 'Delete' }]]) as DropdownMenuItem[][]
const toolbar = computed(() => [[{ icon: 'i-lucide-heading', content: { align: 'start' }, items: [[{ type: 'label', label: 'Headings' }, { kind: 'heading', level: 1 }]] }]] satisfies EditorToolbarItem[][])
</script>

<template>
  <USlideover
    v-model:open="open"
    title="Panel"
  />
  <UNavigationMenu :collapsed="collapsed" :items="links[0]" orientation="vertical" popover />
  <UContentNavigation :navigation="navigation" />
  <UCommandPalette :groups="groups" />
  <UButton class="group"><UIcon name="i-lucide-chevron-down" class="group-data-[state=open]:rotate-180" /></UButton>
  <div :class="appConfig.ui.colors.primary" />
</template>
`)
    expect(code).toBe(`<script setup lang="ts">
import type { MenuItem, NavigationMenuItem, EditorToolbarItem } from '@nuxt/ui'
import { mapEditorItems } from '@nuxt/ui/utils/editor'
import { mapContentNavigation } from '@nuxt/ui/utils/content'

const links = [[{ label: 'Home', to: '/' }], [{ label: 'Docs', to: '/docs' }]] satisfies NavigationMenuItem[][]
const groups = computed(() => [{
  type: 'group',
  label: 'Go to',
  items: links.flat()
}])
const menu = (): MenuItem[] => [{ label: 'Copy' }, { type: 'separator' }, {
  label: 'Theme',
  type: 'submenu',
  items: [{ label: 'Dark', type: 'checkbox', onCheckedChange: (v: boolean) => {} }]
}]
const rows = (editor: Editor) => mapEditorItems(editor, [{ kind: 'duplicate', label: 'Duplicate' }, { type: 'separator' }, { kind: 'delete', label: 'Delete' }]) as MenuItem[]
const toolbar = computed(() => [{ icon: 'i-lucide-heading', menu: { content: { align: 'start' } }, items: [{ type: 'group', label: 'Headings', items: [{ kind: 'heading', level: 1 }] }] }] satisfies EditorToolbarItem[])
</script>

<template>
  <UDrawer
    v-model:open="open"
    title="Panel"
    side="end"
    size="sm"
    close
  />
  <UNavigationMenu :collapsed="collapsed" :items="links[0]" orientation="vertical" />
  <UNavigationAccordion :items="mapContentNavigation(navigation ?? [])" />
  <UCommand :items="groups" />
  <UButton class="group"><UIcon name="i-lucide-chevron-down" class="group-data-open:rotate-180" /></UButton>
  <div :class="appConfig.ui.colors.primary" />
</template>
`)
    expect(reports.map(report => report.section)).toEqual(['items', 'navigationmenu-and-navigationaccordion', 'command', 'uicolors-option'])
  })

  it('flattens nested item arrays and turns labels into groups', () => {
    const { code, reports } = migrate(`<script setup lang="ts">
import type { SelectItem } from '@nuxt/ui'
const items: SelectItem[][] = [[{ type: 'label', label: 'Fruits' }, { label: 'Apple' }], [{ label: 'Carrot' }]]
const groups = computed<SelectItem[][]>(() => props.groups)
</script>

<template>
  <UDropdownMenu :items="[[{ label: 'Edit' }], [{ label: 'Delete' }]]" />
  <USelect :items="items" />
  <USelect :items="groups" />
</template>
`, 'app/components/Lists.vue')
    expect(code).toBe(`<script setup lang="ts">
import type { SelectItem } from '@nuxt/ui'
const items: SelectItem[] = [{ type: 'group', label: 'Fruits', items: [{ label: 'Apple' }] }, { type: 'separator' }, { label: 'Carrot' }]
const groups = computed<SelectItem[][]>(() => props.groups)
</script>

<template>
  <UMenu :items="[{ label: 'Edit' }, { type: 'separator' }, { label: 'Delete' }]" />
  <USelect :items="items" />
  <USelect :items="groups" />
</template>
`)
    expect(reports.filter(report => report.section === 'items').map(report => report.line)).toEqual([4])
  })

  it('renames menu `kbds` to `shortcut`, and reports that it runs the item now', () => {
    const { code, reports } = run(`<template>
  <UDropdownMenu :items="[{ label: 'Delete', kbds: ['delete'] }, { label: 'Copy', kbds: ['meta', 'c'] }]" />
  <UCommandPalette :groups="[{ id: 'a', items: [{ label: 'Open', kbds: ['meta', 'o'] }] }]" />
</template>
`)
    expect(code).toContain(`<UMenu :items="[{ label: 'Delete', shortcut: 'delete' }, { label: 'Copy', shortcut: 'mod+c' }]" />`)
    expect(code).toContain(`{ label: 'Open', shortcut: 'mod+o' }`)
    expect(reports.filter(report => report.message.startsWith('`kbds`')).map(report => [report.line, report.column])).toEqual([[2, 38], [2, 77]])
  })

  it('keeps the `virtualize` options of Table that UI SDK takes, `estimateSize` as `estimate`', () => {
    const { code, reports } = migrate(`<template>
  <UTable :data="data" :virtualize="{ estimateSize: 65, overscan: 12, measureElement, getItemKey, onChange }" />
  <UTable :data="data" :virtualize="options" />
  <UTable :data="data" :virtualize="true" />
</template>
`, 'app/pages/table.vue')
    expect(code).toBe(`<template>
  <UTable :data="data" :virtualize="{ estimate: () => 65, overscan: 12 }" />
  <UTable :data="data" :virtualize="options" />
  <UTable :data="data" :virtualize="true" />
</template>
`)
    expect(reports.filter(report => report.section === 'table').map(report => report.line)).toEqual([2, 3])
  })

  it('renames `virtualize.estimateSize` to UI SDK\'s `estimate` on the lists, a number in a function', () => {
    const { code, reports } = migrate(`<template>
  <USelectMenu :items="items" :virtualize="{ estimateSize: 32, overscan: 4 }" />
  <UInputMenu :items="items" :virtualize="{ estimateSize: (index) => index ? 32 : 48 }" />
  <UCommandPalette :groups="groups" :virtualize="{ estimateSize: rowHeight }" />
  <UTree :items="items" :virtualize="{ estimateSize }" />
  <UTable :data="data" :virtualize="{ estimateSize: getHeight }" />
</template>
`, 'app/pages/lists.vue')
    expect(code).toContain('<USelect :items="items" :virtualize="{ estimate: () => 32, overscan: 4 }" input />')
    expect(code).toContain(':virtualize="{ estimate: (index) => index ? 32 : 48 }"')
    expect(code).toContain(':virtualize="{ estimate: rowHeight }"')
    expect(code).toContain('<UTree :items="items" :virtualize="{ estimate: estimateSize }" />')
    expect(code).toContain('<UTable :data="data" :virtualize="{ estimate: getHeight }" />')
    expect(reports.filter(report => report.message.includes('`virtualize.estimate`')).map(report => report.line)).toEqual([4, 5, 6])
  })

  it('reports a bound `virtualize` on the lists, which can hold `estimateSize`', () => {
    const { reports } = migrate(`<template>
  <USelectMenu :items="items" :virtualize="options" />
  <UInputMenu :items="items" :virtualize="options" />
  <UInputMenu :items="items" mode="autocomplete" :virtualize="options" />
  <UCommandPalette :items="items" :virtualize="options" />
  <UListbox :items="items" :virtualize />
  <UTree :items="items" :virtualize="getOptions()" />
  <UTree :items="items" :virtualize="big ? { overscan: 2 } : false" />
  <USelect :items="items" :virtualize="true" />
</template>
`, 'app/pages/lists.vue')
    expect(reports.filter(report => report.message.startsWith('`:virtualize`')).map(report => [report.section, report.line])).toEqual([
      ['select', 2], ['combobox', 3], ['autocomplete', 4], ['command', 5], ['listbox', 6], ['tree', 7]
    ])
  })

  it('renames the checkbox slot of CheckboxGroup', () => {
    const { code } = run(`<template>
  <UCheckboxGroup :items="items" :ui="{ base: 'rounded-full', item: 'p-1' }" />
  <UTheme :ui="{ checkboxGroup: { base: 'rounded-full' } }" />
</template>
`)
    expect(code).toBe(`<template>
  <UCheckboxGroup :items="items" :ui="{ checkbox: 'rounded-full', item: 'p-1' }" />
  <UTheme :ui="{ checkboxGroup: { checkbox: 'rounded-full' } }" />
</template>
`)
  })

  it('renames the locale namespaces v5 has, and reports the removed ones', () => {
    const { code, reports } = migrate(`export default defineLocale({
  name: 'Mine',
  code: 'mi',
  messages: {
    modal: { close: 'Close' },
    inputDate: { day: 'day' },
    inputTime: { hour: 'hour' },
    pinInput: { input: 'pin {index}' }
  }
})
`, 'app/locales/mine.ts')
    expect(code).toBe(`export default defineLocale({
  name: 'Mine',
  code: 'mi',
  messages: {
    dialog: { close: 'Close' },
    inputDate: { day: 'day' },
    inputTime: { hour: 'hour' },
    pinInput: { input: 'pin {index}' }
  }
})
`)
    expect(reports.map(report => [report.line, report.message])).toEqual([
      [6, '`inputDate` is removed from the locale messages'],
      [7, '`inputTime` is removed from the locale messages'],
      [8, '`pinInput` is removed from the locale messages']
    ])
  })

  it('renames exposed members on the refs of their component only, and reports the ones it can\'t trace', () => {
    const { code, reports } = run(`<script setup lang="ts">
const menu = useTemplateRef('picker')
const scroll = ref()
const panels = ref()
menu.value?.viewportRef
scroll.value?.viewportRef
panels.value.panelsRef
other.viewportRef
</script>

<template>
  <USelectMenu ref="picker" :items="items" />
  <UScrollArea ref="scroll" />
  <USplitter ref="panels" />
</template>
`)
    expect(code).toContain(`menu.value?.listRef
scroll.value?.viewportRef
panels.value.controller
other.viewportRef`)
    expect(reports.map(report => [report.section, report.line])).toEqual([['combobox', 8], ['select', 8]])
  })

  it('renames Timeline item `date` to `time`, and reports the items it can\'t trace', () => {
    const { code, reports } = migrate(`<script setup lang="ts">
import type { TimelineItem } from '@nuxt/ui'
const steps = [{ title: 'Placed', date: 'Mar 1' }, { title: 'Shipped', date }]
const typed: TimelineItem[] = [{ title: 'Paid', date: 'Mar 2' }]
const events = computed(() => data.map(event => ({ title: event.name, date: event.at })))
</script>

<template>
  <UTimeline :items="steps" />
  <UTimeline :items="[{ title: 'Done', date: 'Apr 1' }, ...more]" />
  <UTimeline :items="events" />
</template>
`, 'app/pages/order.vue')
    expect(code).toBe(`<script setup lang="ts">
import type { TimelineItem } from '@nuxt/ui'
const steps = [{ title: 'Placed', time: 'Mar 1' }, { title: 'Shipped', time: date }]
const typed: TimelineItem[] = [{ title: 'Paid', time: 'Mar 2' }]
const events = computed(() => data.map(event => ({ title: event.name, date: event.at })))
</script>

<template>
  <UTimeline :items="steps" />
  <UTimeline :items="[{ title: 'Done', time: 'Apr 1' }, ...more]" />
  <UTimeline :items="events" />
</template>
`)
    expect(reports.map(report => [report.line, report.message.split(':')[0]])).toEqual([[10, 'a UTimeline item'], [11, '`items` on UTimeline']])
  })

  it('renames theme imports of renamed components, and reports merged and removed ones', () => {
    const { code, reports } = migrate(`import modal from '#build/ui/modal'
import toc from '#build/ui/content/content-toc'
import navigation from '#build/ui/content/content-navigation'
import pin from '#build/ui/pin-input.ts'
import dropdownMenu from '#build/ui/dropdown-menu'
import emojiMenu from '#build/ui/editor-emoji-menu'
import button from '#build/ui/button'
`, 'app/theme.ts')
    expect(code).toBe(`import modal from '#build/ui/dialog'
import toc from '#build/ui/page-toc'
import navigation from '#build/ui/navigation-accordion'
import pin from '#build/ui/otp-input.ts'
import dropdownMenu from '#build/ui/dropdown-menu'
import emojiMenu from '#build/ui/editor-emoji-menu'
import button from '#build/ui/button'
`)
    expect(reports.map(report => [report.section, report.line, report.message])).toEqual([
      ['merged-and-removed-components', 5, '`#build/ui/dropdown-menu`: UDropdownMenu is now UMenu, import `#build/ui/menu` and check it against its section'],
      ['editor-menus', 6, '`#build/ui/editor-emoji-menu` is removed, the editor menus use `#build/ui/trigger-menu`']
    ])
  })

  it('counts Carousel pages from 1 in `@select` handlers', () => {
    const { code, reports } = run(`<template>
  <UCarousel :items="items" @select="i => current = i" />
  <UCarousel :items="items" @select="(index) => { current = index; log(index.toFixed()) }" />
  <UCarousel :items="items" @select="current = $event" />
  <UCarousel :items="items" @select="onSelect" />
</template>
`)
    expect(code).toBe(`<template>
  <UCarousel :items="items" @update:page="page => current = page - 1" />
  <UCarousel :items="items" @update:page="(page) => { current = page - 1; log((page - 1).toFixed()) }" />
  <UCarousel :items="items" @update:page="current = $event - 1" />
  <UCarousel :items="items" @update:page="onSelect" />
</template>
`)
    expect(reports.map(report => report.line)).toEqual([5])
  })
  it('keeps the attributes it adds when a later migration removes or rewrites the last attribute', () => {
    const { code, reports } = run(`<template>
  <USelectMenu v-model:search-term="query" :items="results" ignore-filter />
  <USelectMenu v-model="v" :items="items" :portal="false" />
  <USlideover title="A" :unmount-on-hide="false" />
  <USlideover title="B" :portal="false" />
  <UFormField label="C" required><USelectMenu v-model="v" :items="i" :reset-search-term-on-blur="false" /></UFormField>
  <UFormField label="D" required><UInputNumber v-model="n" :step-snapping="false" /></UFormField>
  <UFormField label="E" required><UTextarea v-model="t" autoresize /></UFormField>
  <UFormField label="F" required><UInput v-model="x" readonly /></UFormField>
</template>
`)
    expect(code).toBe(`<template>
  <USelect v-model:query="query" :items="results" :filter="false" input />
  <USelect v-model="v" :items="items" input />
  <UDrawer title="A" :content="{ keepMounted: true }" side="end" size="sm" close />
  <UDrawer title="B" side="end" size="sm" close />
  <UField label="C"><USelect v-model="v" :items="i" input required /></UField>
  <UField label="D"><UNumberInput v-model="n" required /></UField>
  <UField label="E"><UTextarea v-model="t" auto-resize required /></UField>
  <UField label="F"><UInput v-model="x" read-only required /></UField>
</template>
`)
    expect(reports.map(report => report.section)).toEqual(['items', 'items', 'select'])
    expect(run(code).code).toBe(code)
  })

  it('reads a plain `v-model` as `modelValue`', () => {
    const { code, reports } = run(`<template>
  <UCommandPalette v-model="selected" :groups="groups" />
  <UTimeline v-model="active" :items="items" />
  <UProgress v-model="value" />
</template>
`)
    expect(code).toBe(`<template>
  <UCommand v-model="selected" :items="groups" />
  <UTimeline v-model="active" :items="items" />
  <UProgress :value="value" />
</template>
`)
    expect(reports.filter(report => report.message.startsWith('`v-model`')).map(report => [report.section, report.line])).toEqual([['command', 2], ['timeline', 3]])
  })

  it('migrates PinInput events and its `type`', () => {
    const { code, reports } = run(`<template>
  <UPinInput v-model="code" :length="6" type="number" @complete="verify" />
  <UPinInput v-model="code" type="text" />
</template>
`)
    expect(code).toBe(`<template>
  <UOtpInput v-model="code" :max-length="6" @value-commit="verify" />
  <UOtpInput v-model="code" pattern="alphanumeric" />
</template>
`)
    expect(reports.map(report => report.message.split(':')[0])).toEqual(['`v-model` on UPinInput', '`@complete` on UPinInput', '`v-model` on UPinInput'])
  })

  it('migrates components imported from their file, and keeps their tags', () => {
    const { code, reports } = run(`<template>
  <Modal :overlay="false" @close:prevent="x" />
  <select-menu v-model="v" :items="items" search-term="a" />
  <UInputMenu v-model="v" :items="items" mode="autocomplete" />
  <NavigationMenu orientation="vertical" :items="links" />
</template>
<script setup lang="ts">
import Modal from '@nuxt/ui/components/Modal.vue'
import SelectMenu from '@nuxt/ui/components/SelectMenu.vue'
import UInputMenu from '@nuxt/ui/runtime/components/InputMenu.vue'
import NavigationMenu from '@nuxt/ui/components/NavigationMenu.vue'
</script>
`)
    expect(code).toBe(`<template>
  <Modal :backdrop="false" @dismiss-attempt="x" />
  <select-menu v-model="v" :items="items" query="a" input />
  <UInputMenu v-model="v" :items="items" mode="autocomplete" />
  <NavigationMenu orientation="vertical" :items="links" />
</template>
<script setup lang="ts">
import Modal from '@nuxt/ui/components/Dialog.vue'
import SelectMenu from '@nuxt/ui/components/Select.vue'
import UInputMenu from '@nuxt/ui/runtime/components/Combobox.vue'
import NavigationMenu from '@nuxt/ui/components/NavigationMenu.vue'
</script>
`)
    expect(reports.map(report => [report.line, report.message.split(':')[0]])).toEqual([
      [3, 'the value of USelectMenu was the whole item without `value-key`. With items that are objects, it is the item\'s `value` now, and `null` without one'],
      [4, 'UInputMenu with `mode="autocomplete"` is now UAutocomplete'],
      [5, 'UNavigationMenu with `orientation="vertical"` is now UNavigationAccordion']
    ])
  })

  it('renames JSX tags with their import, and reports their props', () => {
    const { code, reports } = migrate(`import { UModal, USelectMenu as Picker } from '#components'
export default () => <div><UModal overlay={false} title="x"></UModal><Picker items={[]} /></div>
`, 'app/components/Panel.tsx')
    expect(code).toBe(`import { UDialog, USelect as Picker } from '#components'
export default () => <div><UDialog overlay={false} title="x"></UDialog><Picker items={[]} /></div>
`)
    expect(reports.map(report => report.message.split(':')[0])).toEqual(['`<UModal>` in JSX', '`<Picker>` in JSX'])
  })

  it('opens a Slideover from `useOverlay` as v4 drew it', () => {
    const { code, reports } = migrate(`<script setup lang="ts">
import { USlideover, LazyUSlideover } from '#components'
import Panel from '@nuxt/ui/components/Slideover.vue'
const overlay = useOverlay()
const a = overlay.create(USlideover)
const b = overlay.create(LazyUSlideover, { props: { title: 'B', side: 'start' } })
const c = overlay.create(Panel, { destroyOnClose: true })
const d = overlay.create(USlideover, { props: defaults })
const e = h(USlideover, { title: 'E' })
</script>
`, 'app/components/Panels.vue')
    expect(code).toBe(`<script setup lang="ts">
import { UDrawer, LazyUDrawer } from '#components'
import Panel from '@nuxt/ui/components/Drawer.vue'
const overlay = useOverlay()
const a = overlay.create(UDrawer, { props: { side: 'end', size: 'sm', close: true } })
const b = overlay.create(LazyUDrawer, { props: { title: 'B', side: 'start', size: 'sm', close: true } })
const c = overlay.create(Panel, { destroyOnClose: true, props: { side: 'end', size: 'sm', close: true } })
const d = overlay.create(UDrawer, { props: defaults })
const e = h(UDrawer, { title: 'E' })
</script>
`)
    expect(reports.filter(report => report.section === 'merged-and-removed-components').map(report => report.line)).toEqual([8, 9])
  })

  it('moves `required` to the control of a field, and keeps row fields as rows', () => {
    const { code, reports } = run(`<template>
  <UFormField label="Name" required class="flex justify-between gap-4">
    <UInput v-model="name" />
  </UFormField>
  <UFormField label="Avatar" required>
    <div><UInput /></div>
  </UFormField>
</template>
`)
    expect(code).toBe(`<template>
  <UField label="Name" class="flex justify-between gap-4 flex-row">
    <UInput v-model="name" required />
  </UField>
  <UField label="Avatar" required>
    <div><UInput /></div>
  </UField>
</template>
`)
    expect(reports.map(report => report.line)).toEqual([5])
  })

  it('reports the lists that held the whole item', () => {
    const { reports } = run(`<template>
  <USelectMenu v-model="user" :items="users" />
  <UInputMenu :model-value="user" :items="users" />
  <UListbox v-model="user" :items="users" />
  <USelectMenu v-model="id" :items="users" value-key="id" />
  <USelectMenu v-model="fruit" :items="fruits" />
  <USelectMenu v-model="fruit" :items="['Apple', 'Pear']" />
  <UInputMenu v-model="text" mode="autocomplete" :items="users" />
  <USelect v-model="id" :items="users" />
  <USelectMenu :items="users" />
</template>
<script setup lang="ts">
const fruits = ref(['Apple', 'Pear'])
const users = ref([{ id: 1, label: 'Ada' }])
</script>
`)
    expect(reports.filter(report => report.message.includes('was the whole item')).map(report => report.line)).toEqual([2, 3, 4])
  })

  it('reads `disabled` from the state in the default slot of a Field', () => {
    const { code, reports } = run(`<template>
  <UFormField v-slot="{ disabled }" label="A"><MyInput :disabled="disabled" /></UFormField>
  <UFormField label="B"><template #default="{ error, disabled: off }"><MyInput :disabled="off" :error="error" /></template></UFormField>
  <UFormField v-slot="field" label="C"><MyInput :disabled="field.disabled" /></UFormField>
  <UFormField v-slot="{ error }" label="D"><MyInput :error="error" /></UFormField>
</template>
`)
    expect(code).toBe(`<template>
  <UField v-slot="{ state: { disabled } }" label="A"><MyInput :disabled="disabled" /></UField>
  <UField label="B"><template #default="{ error, state: { disabled: off } }"><MyInput :disabled="off" :error="error" /></template></UField>
  <UField v-slot="field" label="C"><MyInput :disabled="field.disabled" /></UField>
  <UField v-slot="{ error }" label="D"><MyInput :error="error" /></UField>
</template>
`)
    expect(reports.map(report => report.message)).toEqual([expect.stringContaining('read `field.state.disabled`')])
  })

  it('reports the removed props that did something', () => {
    const { code, reports } = run(`<template>
  <USwitch v-model="on" :loading="saving" loading-icon="i-lucide-loader" />
  <UCheckboxGroup v-model="picked" :items="items" :max="2" />
  <UInputTags v-model="tags" delimiter="," add-on-paste :max-length="10" duplicate />
  <UInputMenu v-model:open="open" :items="items" :reset-search-term-on-blur="false" :reset-search-term-on-select="false" />
  <UEditorSuggestionMenu :editor="editor" :items="items" :limit="5" />
</template>
`)
    expect(code).toBe(`<template>
  <USwitch v-model="on" />
  <UCheckboxGroup v-model="picked" :items="items" />
  <UCombobox v-model="tags" multiple allow-custom-value />
  <UCombobox v-model:open="open" :items="items" />
  <UEditorSuggestionMenu :editor="editor" :items="items" />
</template>
`)
    expect(reports.map(report => /`([^`]+)`/.exec(report.message)?.[1])).toEqual(expect.arrayContaining(['loading', 'max', 'delimiter', 'addOnPaste', 'maxLength', 'duplicate', 'resetSearchTermOnBlur', 'resetSearchTermOnSelect', 'limit']))
  })
})
