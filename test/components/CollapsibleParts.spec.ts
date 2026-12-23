import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import UCollapsible from '../../src/runtime/components/Collapsible.vue'
import { Collapsible, CollapsibleTrigger, CollapsiblePanel, unstyled } from '../../src/runtime/parts/collapsible'

describe('Collapsible parts', () => {
  // A card: the trigger sits in a heading next to a summary that always shows
  const Card = defineComponent({
    setup: () => () => h(Collapsible, { defaultOpen: true }, () => [
      h('h3', h(CollapsibleTrigger, () => 'Order #4189')),
      h('p', { class: 'summary' }, '3 items'),
      h(CollapsiblePanel, () => 'Linen shirt')
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Card)

    expect(wrapper.find('[data-slot="collapsible"] > h3 > [data-slot="collapsible-trigger"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UCollapsible gives it', async () => {
    const parts = await mountSuspended(Card)
    const collapsible = await mountSuspended(UCollapsible, { props: { defaultOpen: true }, slots: { default: () => 'Order #4189', panel: () => 'Linen shirt' } })

    for (const slot of ['collapsible', 'collapsible-panel']) {
      expect(classes(parts, slot), slot).toEqual(classes(collapsible, slot))
    }
  })

  it('closes the panel', async () => {
    const wrapper = await mountSuspended(Card)
    const trigger = wrapper.find('[data-slot="collapsible-trigger"]')

    await trigger.trigger('click')
    await flushPromises()

    expect(trigger.attributes('aria-expanded')).toBe('false')
  })

  it('takes `ui`, `class` and `as`', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Collapsible, { defaultOpen: true, as: 'section', class: 'w-48', ui: { panel: 'bg-soft' } }, () => [
        h(CollapsibleTrigger, () => 'Open'),
        h(CollapsiblePanel, { as: 'article', class: 'p-2' }, () => 'Panel')
      ])
    }))

    expect(wrapper.find('section[data-slot="collapsible"]').classes()).toContain('w-48')
    const panel = wrapper.find('article[data-slot="collapsible-panel"]')
    expect(panel.classes()).toContain('bg-soft')
    expect(panel.classes()).toContain('p-2')
  })

  it('exports the unstyled parts', () => {
    expect(Object.keys(unstyled)).toEqual(['Root', 'Trigger', 'Panel'])
  })
})
