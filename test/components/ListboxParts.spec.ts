import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import Listbox from '../../src/runtime/components/Listbox.vue'
import { ListboxRoot, ListboxGroup, ListboxGroupLabel, ListboxSeparator, ListboxItem, ListboxItemIcon, ListboxItemWrapper, ListboxItemLabel, ListboxItemDescription, ListboxItemTrailing, ListboxItemIndicator } from '../../src/runtime/parts/listbox'
import { expectSameClasses } from '../utils/parts'

describe('Listbox parts', () => {
  const items = [{ value: 'apple', label: 'Apple', description: 'Red', icon: 'i-lucide-apple' }, { value: 'banana', label: 'Banana', description: 'Yellow', icon: 'i-lucide-banana' }]
  const groups = [{ type: 'group' as const, label: 'Fruits', items: [items[0]!] }, { type: 'separator' as const }, items[1]!]

  const option = (item: typeof items[number]) => h(ListboxItem, { key: item.value, value: item.value, label: item.label }, () => [
    h(ListboxItemIcon, () => h('span', { class: item.icon })),
    h(ListboxItemWrapper, () => [h(ListboxItemLabel, () => item.label), h(ListboxItemDescription, () => item.description)]),
    h(ListboxItemTrailing, () => h(ListboxItemIndicator, () => h('span', { class: 'i-lucide-check' })))
  ])

  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(ListboxRoot, { 'items': groups, 'aria-label': 'Fruit', ...props.root }, () => [
      h(ListboxGroup, () => [h(ListboxGroupLabel, () => 'Fruits'), option(items[0]!)]),
      h(ListboxSeparator),
      option(items[1]!)
    ])
  })

  it.each([
    ['the defaults', {}],
    ['a size, a color and a highlight', { size: 'xs', color: 'neutral', highlight: true }]
  ])('gives each part the classes UListbox gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: { defaultValue: 'apple', ...variants } } })
    const listbox = await mountSuspended(Listbox, { props: { 'items': groups as any, 'defaultValue': 'apple', 'aria-label': 'Fruit', ...variants } as any })
    await flushPromises()

    expectSameClasses(parts, listbox, ['listbox', 'listbox-group', 'listbox-group-label', 'listbox-separator', 'listbox-item', 'listbox-item-icon', 'listbox-item-wrapper', 'listbox-item-label', 'listbox-item-description', 'listbox-item-trailing', 'listbox-item-indicator'])
  })

  it('chooses an item', async () => {
    const wrapper = await mountSuspended(Composed)

    await wrapper.findAll('[role="option"]')[1]!.trigger('click')
    await flushPromises()

    expect(wrapper.findAll('[role="option"]')[1]!.attributes('aria-selected')).toBe('true')
  })
})
