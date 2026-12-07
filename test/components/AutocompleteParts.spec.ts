import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import Autocomplete from '../../src/runtime/components/Autocomplete.vue'
import { AutocompleteRoot, AutocompleteInput, AutocompleteClear, AutocompleteTrigger, AutocompleteTrailingIcon, AutocompleteContent, AutocompleteList, AutocompleteItem, AutocompleteItemWrapper, AutocompleteItemText } from '../../src/runtime/parts/autocomplete'
import { expectSameClasses } from '../utils/parts'

describe('Autocomplete parts', () => {
  const items = ['Apple', 'Banana']

  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(AutocompleteRoot, { items, trailing: true, ...props.root }, () => [
      h(AutocompleteInput, { 'aria-label': 'Fruit' }),
      h(AutocompleteTrigger, () => h(AutocompleteTrailingIcon, { name: 'i-lucide-chevron-down' })),
      h(AutocompleteContent, () => [
        h('p', { class: 'hint' }, 'Pick one'),
        h(AutocompleteList, () => items.map(item => h(AutocompleteItem, { key: item, value: item, label: item }, () => [
          h(AutocompleteItemWrapper, () => h(AutocompleteItemText))
        ])))
      ])
    ])
  })

  it.each([
    ['the defaults', {}],
    ['a size, a color and a variant', { size: 'xs', color: 'neutral', variant: 'soft' }]
  ])('gives each part the classes UAutocomplete gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: { defaultOpen: true, ...variants } } })
    const autocomplete = await mountSuspended(Autocomplete, { props: { 'items': items as any, 'defaultOpen': true, 'aria-label': 'Fruit', ...variants } as any })
    await flushPromises()

    expectSameClasses(parts, autocomplete, ['autocomplete', 'autocomplete-input', 'autocomplete-trigger', 'autocomplete-trailing-icon', 'autocomplete-content', 'autocomplete-list', 'autocomplete-item', 'autocomplete-item-wrapper', 'autocomplete-item-text'])
  })

  it('renders the clear part as a Button of the size of its root', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(AutocompleteRoot, { items, defaultValue: 'Apple', size: 'xs' }, () => [
        h(AutocompleteInput, { 'aria-label': 'Fruit' }),
        h(AutocompleteClear)
      ])
    }))

    const clear = wrapper.find('[data-slot="autocomplete-clear"]')
    expect(clear.attributes('aria-label')).toBe('Clear')
    expect(clear.classes()).toContain('[--ui-control-px:var(--ui-control-px-xs)]')
    expect(clear.find('[data-slot="button-leading-icon"]').exists()).toBe(true)

    await clear.trigger('click')
    await flushPromises()

    expect((wrapper.find('[data-slot="autocomplete-input"]').element as HTMLInputElement).value).toBe('')
  })

  it('renders one content, the app\'s, with the root given items', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { defaultOpen: true } } })

    expect(wrapper.findAll('[data-slot="autocomplete-content"]')).toHaveLength(1)
    expect(wrapper.find('[data-slot="autocomplete-content"] > .hint').exists()).toBe(true)

    const html = await renderToString(createSSRApp({ render: () => h(Composed, { root: { defaultOpen: true } }) }))
    expect(html.match(/data-slot="autocomplete-content"/g)).toHaveLength(1)
  })

  it('chooses a suggestion', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { defaultOpen: true } } })

    await wrapper.findAll('[role="option"]')[1]!.trigger('click')
    await flushPromises()

    expect((wrapper.find('[data-slot="autocomplete-input"]').element as HTMLInputElement).value).toBe('Banana')
  })
})
