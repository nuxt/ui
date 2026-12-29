import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import Timeline from '../../src/runtime/components/Timeline.vue'
import theme from '#build/ui/timeline'

describe('Timeline', () => {
  const sizes = Object.keys(theme.variants.size) as any

  const items = [{
    date: 'Mar 15, 2025',
    title: 'Project Kickoff',
    description: 'Kicked off the project with team alignment. Set up project milestones and allocated resources.',
    icon: 'i-lucide-rocket',
    value: 'kickoff'
  }, {
    date: 'Mar 22, 2025',
    title: 'Design Phase',
    description: 'User research and design workshops. Created wireframes and prototypes for user testing',
    icon: 'i-lucide-palette',
    value: 'design'
  }, {
    slot: 'custom',
    date: 'Mar 29, 2025',
    title: 'Development Sprint',
    description: 'Frontend and backend development. Implemented core features and integrated with APIs.',
    icon: 'i-lucide-code',
    value: 'development'
  }, {
    date: 'Apr 5, 2025',
    title: 'Testing & Deployment',
    description: 'QA testing and performance optimization. Deployed the application to production.',
    icon: 'i-lucide-check-circle',
    value: 'testing-and-deployment'
  }]

  const props = { items }

  renderEach(Timeline, [
    // Props
    ['with items', { props }],
    ['with modelValue', { props: { ...props, modelValue: 'design' } }],
    ['with defaultValue', { props: { ...props, defaultValue: 'design' } }],
    ['with valueKey', { props: { ...props, valueKey: 'title', defaultValue: 'Design Phase' } }],
    ['with neutral color', { props: { ...props, color: 'neutral' } }],
    ...sizes.map((size: string) => [`with size ${size} horizontal`, { props: { ...props, size } }]),
    ...sizes.map((size: string) => [`with size ${size} vertical`, { props: { ...props, size, orientation: 'vertical' } }]),
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'gap-8' } }],
    ['with ui', { props: { ...props, ui: { title: 'font-bold' } } }],
    ['with reverse', { props: { ...props, reverse: true } }],
    ['with reverse and modelValue', { props: { ...props, reverse: true, modelValue: 'design' } }],
    ['with reverse and defaultValue', { props: { ...props, reverse: true, defaultValue: 'design' } }],
    // Slots
    ['with indicator slot', { props, slots: { indicator: () => 'Indicator slot' } }],
    ['with wrapper slot', { props, slots: { wrapper: () => 'Wrapper slot' } }],
    ['with date slot', { props, slots: { date: () => 'Date slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with custom-wrapper slot', { props, slots: { 'custom-wrapper': () => 'Custom wrapper slot' } }]
  ])

  it.each([
    [false, ['active', undefined, undefined, undefined]],
    [true, ['active', 'completed', 'completed', 'completed']]
  ])('matches a numeric modelValue with the value of the items when reverse is %s', async (reverse, states) => {
    const numericItems = items.map((item, index) => ({ ...item, value: index + 1 }))
    const wrapper = await mountSuspended(Timeline, { props: { items: numericItems, modelValue: 1, reverse } })

    expect(wrapper.findAll('[data-slot="item"]').map(item => item.attributes('data-state'))).toEqual(states)
  })

  it.each([
    [false, ['completed', 'active', undefined, undefined]],
    [true, [undefined, undefined, 'active', 'completed']]
  ])('uses a numeric modelValue as the index without values when reverse is %s', async (reverse, states) => {
    const indexItems = items.map(({ value, ...item }) => item)
    const wrapper = await mountSuspended(Timeline, { props: { items: indexItems, modelValue: 1, reverse } })

    expect(wrapper.findAll('[data-slot="item"]').map(item => item.attributes('data-state'))).toEqual(states)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Timeline, {
      props: {
        items,
        modelValue: 'design'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
