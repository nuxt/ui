import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UTimeline from '../../src/runtime/components/Timeline.vue'
import { Timeline, TimelineItem, TimelineMarker, TimelineConnector, TimelineTime, TimelineTitle, TimelineDescription, TimelineContainer, TimelineWrapper, unstyled } from '../../src/runtime/parts/timeline'

describe('Timeline parts', () => {
  const items = [
    { value: 'placed', title: 'Order placed', time: 'Nov 1', datetime: '2026-11-01', description: 'We received your order.', icon: 'i-lucide-check', status: 'complete' },
    { value: 'shipped', title: 'Shipped', time: 'Nov 3', datetime: '2026-11-03', description: 'On its way.', icon: 'i-lucide-truck', status: 'current' }
  ] as const

  // An event with a link under its description, which `UTimeline` puts in a slot
  const Order = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Timeline, { 'aria-label': 'Order', ...props.root }, () => items.map((item, index) => h(TimelineItem, { key: item.value, value: item.value, status: item.status }, () => [
      h(TimelineContainer, () => [
        h(TimelineMarker, { icon: item.icon }),
        index < items.length - 1 ? h(TimelineConnector) : null
      ]),
      h(TimelineWrapper, () => [
        h(TimelineTime, { datetime: item.datetime }, () => item.time),
        h(TimelineTitle, () => item.title),
        h(TimelineDescription, () => item.description),
        h('a', { href: `#${item.value}` }, 'Details')
      ])
    ])))
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Order)

    expect(wrapper.find('[data-slot="timeline"]').attributes('role')).toBe('list')
    expect(wrapper.find('[data-slot="timeline-wrapper"] > a').exists()).toBe(true)
    expect(wrapper.findAll('[role="listitem"]')[1]!.attributes('aria-current')).toBe('step')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a size and a color', { size: 'xs', color: 'neutral' }],
    ['a horizontal orientation', { orientation: 'horizontal' }]
  ])('gives each part the classes UTimeline gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Order, { props: { root: variants } })
    const timeline = await mountSuspended(UTimeline, { props: { items: [...items], ...variants } as any })

    for (const slot of ['timeline', 'timeline-item', 'timeline-container', 'timeline-marker', 'timeline-connector', 'timeline-wrapper', 'timeline-time', 'timeline-title', 'timeline-description']) {
      expect(classes(parts, slot), slot).toEqual(classes(timeline, slot))
    }
  })

  it('takes `ui`, `class` and `as` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Timeline, { as: 'ol', class: 'w-96', ui: { title: 'font-bold' } }, () => h(TimelineItem, () => h(TimelineTitle, { as: 'h3', class: 'text-lg' }, () => 'Shipped')))
    }))

    expect(wrapper.find('[data-slot="timeline"]').element.tagName).toBe('OL')
    expect(wrapper.find('[data-slot="timeline"]').classes()).toContain('w-96')
    const title = wrapper.find('[data-slot="timeline-title"]')
    expect(title.element.tagName).toBe('H3')
    expect(title.classes()).toEqual(expect.arrayContaining(['font-bold', 'text-lg']))
  })

  it('renders the marker as an avatar, or what its `#render` slot renders', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Timeline, () => [
        h(TimelineItem, () => h(TimelineMarker, { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac' })),
        h(TimelineItem, () => h(TimelineMarker, null, { render: ({ props }: { props: Record<string, unknown> }) => h('i', props) }))
      ])
    }))

    const [avatar, own] = wrapper.findAll('[data-slot="timeline-marker"]')
    expect(avatar!.find('img').attributes('src')).toBe('https://github.com/benjamincanac.png')
    expect(own!.element.tagName).toBe('I')
    expect(own!.attributes('aria-hidden')).toBe('true')
  })

  it('refuses a part outside its root', async () => {
    await expect(mountSuspended(defineComponent({ setup: () => () => h(TimelineWrapper, () => 'Shipped') }))).rejects.toThrow('<TimelineWrapper> must be used inside <Timeline>.')
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, () => h(unstyled.Item, { status: 'current' }, () => h(unstyled.Title, () => 'Shipped')))
    }))

    expect(wrapper.find('[data-slot="timeline-item"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[data-slot="timeline-item"]').attributes('aria-current')).toBe('step')
  })

  it('types the root with the variants and the options of UI SDK, and the marker with the props of the Avatar', () => {
    type RootProps = ComponentProps<typeof Timeline>

    expectTypeOf<RootProps['orientation']>().toEqualTypeOf<'horizontal' | 'vertical' | undefined>()
    expectTypeOf<RootProps>().toHaveProperty('feed')
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof TimelineItem>>().toHaveProperty('status')
    expectTypeOf<ComponentProps<typeof TimelineMarker>>().toHaveProperty('src')
  })
})
