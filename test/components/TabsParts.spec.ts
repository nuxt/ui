import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import Tabs from '../../src/runtime/components/Tabs.vue'
import { TabsRoot, TabsList, TabsTab, TabsIndicator, TabsPanel, TabsLabel, unstyled } from '../../src/runtime/parts/tabs'

describe('Tabs parts', () => {
  const items = [{ value: 'one', label: 'One', content: 'First' }, { value: 'two', label: 'Two', content: 'Second' }]

  // A card: the list sits in a header with a title, the panels in the body. `UTabs` keeps them siblings.
  const Card = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(TabsRoot, props.root, () => [
      h('header', [
        h('h3', 'Files'),
        h(TabsList, { 'aria-label': 'Files' }, () => [
          h(TabsIndicator),
          ...items.map(item => h(TabsTab, { value: item.value }, () => h(TabsLabel, () => item.label)))
        ])
      ]),
      ...items.map(item => h(TabsPanel, { value: item.value }, () => item.content))
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Card)

    expect(wrapper.find('[data-slot="tabs"] > header > [data-slot="tabs-list"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="tabs"] > [data-slot="tabs-panel"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a variant, a size and a color', { variant: 'link', size: 'xs', color: 'neutral' }],
    ['a vertical orientation', { orientation: 'vertical', variant: 'link' }]
  ])('gives each part the classes UTabs gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Card, { props: { root: variants } })
    const tabs = await mountSuspended(Tabs, { props: { items, ...variants } as any })

    for (const slot of ['tabs', 'tabs-list', 'tabs-indicator', 'tabs-tab', 'tabs-label', 'tabs-panel']) {
      expect(classes(parts, slot), slot).toEqual(classes(tabs, slot))
    }
  })

  it('selects a tab and updates the value', async () => {
    const wrapper = await mountSuspended(Card)

    await wrapper.findAll('[role="tab"]')[1]!.trigger('click')
    await flushPromises()

    expect(wrapper.findAll('[role="tab"]')[1]!.attributes('aria-selected')).toBe('true')
    expect(wrapper.find('[role="tabpanel"]').text()).toBe('Second')
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(TabsRoot, { class: 'w-96', ui: { list: 'gap-4' } }, () => h(TabsList, { class: 'px-2' }))
    }))

    expect(wrapper.find('[data-slot="tabs"]').classes()).toContain('w-96')
    expect(wrapper.find('[data-slot="tabs-list"]').classes()).toEqual(expect.arrayContaining(['gap-4', 'px-2']))
  })

  it('refuses a part outside its root', async () => {
    await expect(mountSuspended(defineComponent({ setup: () => () => h(TabsLabel, () => 'One') }))).rejects.toThrow('<TabsLabel> must be used inside <TabsRoot>.')
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, () => h(unstyled.List, () => h(unstyled.Tab, { value: 'one' }, () => 'One')))
    }))

    expect(wrapper.find('[data-slot="tabs-list"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[role="tab"]').text()).toBe('One')
  })

  it('types the root with the variants and the options of UI SDK, and a part with its UI SDK props and the variants', () => {
    type RootProps = ComponentProps<typeof TabsRoot>

    expectTypeOf<RootProps['variant']>().toEqualTypeOf<'pill' | 'link' | undefined>()
    expectTypeOf<RootProps>().toHaveProperty('value')
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof TabsTab>>().toHaveProperty('value')
    expectTypeOf<ComponentProps<typeof TabsTab>>().toHaveProperty('disabled')
    expectTypeOf<ComponentProps<typeof TabsTab>>().toHaveProperty('color')
  })
})
