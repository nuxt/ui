import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import USelect from '../../src/runtime/components/Select.vue'
import { Select, SelectTrigger, SelectValue, SelectClear, SelectTrailing, SelectTrailingIcon, SelectContent, SelectList, SelectItem, SelectItemWrapper, SelectItemText, SelectItemIndicator, SelectLabel, SelectItems } from '../../src/runtime/parts/select'
import { expectSameClasses } from '../utils/parts'

describe('Select parts', () => {
  const items = ['Apple', 'Banana']

  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Select, { items, trailing: true, ...props.root }, () => [
      h(SelectTrigger, { 'aria-label': 'Fruit' }, () => [
        h(SelectValue),
        h(SelectTrailing, () => h(SelectTrailingIcon, { name: 'i-lucide-chevron-down' }))
      ]),
      h(SelectContent, () => [
        h('p', { class: 'hint' }, 'Pick one'),
        h(SelectList, () => items.map(item => h(SelectItem, { key: item, value: item, label: item }, () => [
          h(SelectItemWrapper, () => h(SelectItemText)),
          h(SelectItemIndicator)
        ])))
      ])
    ])
  })

  it.each([
    ['the defaults', {}],
    ['a size, a color and a variant', { size: 'xs', color: 'neutral', variant: 'soft' }]
  ])('gives each part the classes USelect gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: { defaultOpen: true, defaultValue: 'Apple', ...variants } } })
    const select = await mountSuspended(USelect, { props: { 'items': items as any, 'defaultOpen': true, 'defaultValue': 'Apple', 'aria-label': 'Fruit', ...variants } as any })
    await flushPromises()

    expectSameClasses(parts, select, ['select', 'select-trigger', 'select-value', 'select-trailing', 'select-trailing-icon', 'select-content', 'select-list', 'select-item', 'select-item-wrapper', 'select-item-text', 'select-item-indicator'])
  })

  it('renders the clear part as a Button of the size of its root', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Select, { items, defaultValue: 'Apple', size: 'xs' }, () => [
        h(SelectTrigger, { 'aria-label': 'Fruit' }, () => h(SelectValue)),
        h(SelectClear)
      ])
    }))

    const clear = wrapper.find('[data-slot="select-clear"]')
    expect(clear.attributes('aria-label')).toBe('Clear')
    expect(clear.classes()).toContain('[--ui-control-px:var(--ui-control-px-xs)]')
    expect(clear.find('[data-slot="button-leading-icon"]').exists()).toBe(true)

    await clear.trigger('click')
    await flushPromises()

    expect(wrapper.find('[data-slot="select-trigger"]').attributes('data-placeholder')).toBeDefined()
  })

  it('gives a kebab-case prop to the clear part, not to its button', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Select, { items }, () => [
        h(SelectTrigger, { 'aria-label': 'Fruit' }, () => h(SelectValue)),
        h(SelectClear, { 'keep-mounted': true })
      ])
    }))

    const clear = wrapper.find('[data-slot="select-clear"]')
    expect(clear.exists()).toBe(true)
    expect(clear.attributes('keep-mounted')).toBeUndefined()
  })

  it('renders one content, the app\'s, with the root given items', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { defaultOpen: true } } })

    expect(wrapper.findAll('[data-slot="select-content"]')).toHaveLength(1)
    expect(wrapper.find('[data-slot="select-content"] > .hint').exists()).toBe(true)

    const html = await renderToString(createSSRApp({ render: () => h(Composed, { root: { defaultOpen: true } }) }))
    expect(html.match(/data-slot="select-content"/g)).toHaveLength(1)
  })

  it('chooses an item', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { defaultOpen: true } } })

    await wrapper.findAll('[role="option"]')[1]!.trigger('click')
    await flushPromises()

    expect(wrapper.find('[data-slot="select-value"]').text()).toBe('Banana')
  })

  it('names the trigger with the label and renders a list of items', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Select, { defaultValue: 'Banana', defaultOpen: true }, () => [
        h(SelectLabel, () => 'Fruit'),
        h(SelectTrigger, () => h(SelectValue)),
        h(SelectContent, () => h(SelectList, () => h(SelectItems, { items })))
      ])
    }), { attachTo: document.body })
    await flushPromises()

    const label = wrapper.find('[data-slot="select-label"]')
    expect(wrapper.find('[data-slot="select-trigger"]').attributes('aria-labelledby')).toContain(label.attributes('id'))
    expect(document.querySelectorAll('[data-slot="select-item"]')).toHaveLength(2)
    wrapper.unmount()
  })
})
