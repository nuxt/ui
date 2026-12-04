import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import Combobox from '../../src/runtime/components/Combobox.vue'
import { ComboboxRoot, ComboboxInput, ComboboxClear, ComboboxTrigger, ComboboxTrailingIcon, ComboboxContent, ComboboxList, ComboboxItem, ComboboxItemWrapper, ComboboxItemText, ComboboxItemIndicator } from '../../src/runtime/parts/combobox'
import { expectSameClasses } from '../utils/parts'

describe('Combobox parts', () => {
  const items = ['Apple', 'Banana']

  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(ComboboxRoot, { items, trailing: true, ...props.root }, () => [
      h(ComboboxInput, { 'aria-label': 'Fruit' }),
      h(ComboboxTrigger, () => h(ComboboxTrailingIcon, { name: 'i-lucide-chevron-down' })),
      h(ComboboxContent, () => [
        h('p', { class: 'hint' }, 'Pick one'),
        h(ComboboxList, () => items.map(item => h(ComboboxItem, { key: item, value: item, label: item }, () => [
          h(ComboboxItemWrapper, () => h(ComboboxItemText)),
          h(ComboboxItemIndicator)
        ])))
      ])
    ])
  })

  it.each([
    ['the defaults', {}],
    ['a size, a color and a variant', { size: 'xs', color: 'neutral', variant: 'soft' }]
  ])('gives each part the classes UCombobox gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: { defaultOpen: true, defaultValue: 'Apple', ...variants } } })
    const combobox = await mountSuspended(Combobox, { props: { 'items': items as any, 'defaultOpen': true, 'defaultValue': 'Apple', 'aria-label': 'Fruit', ...variants } as any })
    await flushPromises()

    expectSameClasses(parts, combobox, ['combobox', 'combobox-input', 'combobox-trigger', 'combobox-trailing-icon', 'combobox-content', 'combobox-list', 'combobox-item', 'combobox-item-wrapper', 'combobox-item-text', 'combobox-item-indicator'])
  })

  it('renders the clear part as a Button of the size of its root', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(ComboboxRoot, { items, defaultValue: 'Apple', size: 'xs' }, () => [
        h(ComboboxInput, { 'aria-label': 'Fruit' }),
        h(ComboboxClear)
      ])
    }))

    const clear = wrapper.find('[data-slot="combobox-clear"]')
    expect(clear.attributes('aria-label')).toBe('Clear')
    expect(clear.classes()).toContain('[--ui-control-px:var(--ui-control-px-xs)]')
    expect(clear.find('[data-slot="button-leading-icon"]').exists()).toBe(true)

    await clear.trigger('click')
    await flushPromises()

    expect((wrapper.find('[data-slot="combobox-input"]').element as HTMLInputElement).value).toBe('')
  })

  it('renders one content, the app\'s, with the root given items', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { defaultOpen: true } } })

    expect(wrapper.findAll('[data-slot="combobox-content"]')).toHaveLength(1)
    expect(wrapper.find('[data-slot="combobox-content"] > .hint').exists()).toBe(true)

    const html = await renderToString(createSSRApp({ render: () => h(Composed, { root: { defaultOpen: true } }) }))
    expect(html.match(/data-slot="combobox-content"/g)).toHaveLength(1)
  })

  it('chooses an item', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { defaultOpen: true } } })

    await wrapper.findAll('[role="option"]')[1]!.trigger('click')
    await flushPromises()

    expect((wrapper.find('[data-slot="combobox-input"]').element as HTMLInputElement).value).toBe('Banana')
  })
})
