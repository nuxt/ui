import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import UHoverCard from '../../src/runtime/components/HoverCard.vue'
import { HoverCard, HoverCardTrigger, HoverCardContent, HoverCardArrow } from '../../src/runtime/parts/hover-card'
import { expectSameClasses } from '../utils/parts'

describe('HoverCard parts', () => {
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(HoverCard, props.root, () => [
      h(HoverCardTrigger, { href: '/people/hollis' }, () => '@hollis'),
      h(HoverCardContent, () => [
        h('p', 'Hollis Grant'),
        h(HoverCardArrow)
      ])
    ])
  })

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { open: true } } })

    expect(wrapper.find('a[data-slot="hover-card-trigger"]').attributes('href')).toBe('/people/hollis')
    expect(wrapper.find('[data-slot="hover-card-content"] > [data-slot="hover-card-arrow"]').exists()).toBe(true)
  })

  it('renders the trigger as a Link, which takes `to`', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(HoverCard, () => h(HoverCardTrigger, { to: '/people/hollis' }, () => '@hollis'))
    }))
    const trigger = wrapper.find('[data-slot="hover-card-trigger"]')

    expect(trigger.element.tagName).toBe('A')
    expect(trigger.attributes('href')).toBe('/people/hollis')
    expect(trigger.classes()).toContain('transition-colors')
  })

  it('gives each part the classes UHoverCard gives it', async () => {
    const parts = await mountSuspended(Composed, { props: { root: { open: true } } })
    const card = await mountSuspended(UHoverCard, { props: { open: true, arrow: true } })
    await flushPromises()

    expectSameClasses(parts, card, ['hover-card-content', 'hover-card-arrow'])
  })
})
