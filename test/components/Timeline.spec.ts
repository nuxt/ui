import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import type { TimelineController } from '@ui-sdk/vue/timeline'
import Timeline from '../../src/runtime/components/Timeline.vue'
import type { TimelineItem } from '../../src/runtime/components/Timeline.vue'

describe('Timeline', () => {
  const items: TimelineItem[] = [{
    time: 'Mar 15, 2025',
    datetime: '2025-03-15',
    title: 'Project Kickoff',
    description: 'Kicked off the project with team alignment. Set up project milestones and allocated resources.',
    icon: 'i-lucide-rocket',
    value: 'kickoff'
  }, {
    time: 'Mar 22, 2025',
    datetime: '2025-03-22',
    title: 'Design Phase',
    description: 'User research and design workshops. Created wireframes and prototypes for user testing',
    icon: 'i-lucide-palette',
    value: 'design'
  }, {
    slot: 'custom',
    time: 'Mar 29, 2025',
    datetime: '2025-03-29',
    title: 'Development Sprint',
    description: 'Frontend and backend development. Implemented core features and integrated with APIs.',
    icon: 'i-lucide-code',
    value: 'development'
  }, {
    time: 'Apr 5, 2025',
    datetime: '2025-04-05',
    title: 'Testing & Deployment',
    description: 'QA testing and performance optimization. Deployed the application to production.',
    icon: 'i-lucide-check-circle',
    value: 'testing-and-deployment'
  }]

  // The second event in progress, the first done
  const statuses = ['complete', 'current', 'upcoming', 'upcoming'] as const
  const withStatus = items.map((item, index) => ({ ...item, status: statuses[index] }))

  const props = { items }

  renderEach(Timeline, [
    // Props
    ['with items', { props }],
    ['with status', { props: { items: withStatus } }],
    ['with status reversed', { props: { items: [...withStatus].reverse() } }],
    ['with neutral color', { props: { items: withStatus, color: 'neutral' } }],
    ['with avatar', { props: { items: [{ title: 'Commented', avatar: { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac' } }] } }],
    ['with feed', { props: { ...props, feed: true } }],
    ['with feed busy', { props: { ...props, feed: true, busy: true } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with as title', { props: { ...props, as: { title: 'h3' } } }],
    ['with class', { props: { ...props, class: 'gap-8' } }],
    ['with ui', { props: { ...props, ui: { title: 'font-bold' } } }],
    // Slots
    ['with marker slot', { props, slots: { marker: () => 'Marker slot' } }],
    ['with wrapper slot', { props, slots: { wrapper: () => 'Wrapper slot' } }],
    ['with time slot', { props, slots: { time: () => 'Time slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with custom-wrapper slot', { props, slots: { 'custom-wrapper': () => 'Custom wrapper slot' } }]
  ])

  describe('data-slot', () => {
    it('follows the UI SDK parts, with our own elements in kebab case', async () => {
      const wrapper = await mountSuspended(Timeline, { props })

      expect([...new Set(wrapper.findAll('[data-slot^="timeline"]').map(el => el.attributes('data-slot')))]).toEqual([
        'timeline',
        'timeline-item',
        'timeline-container',
        'timeline-marker',
        'timeline-connector',
        'timeline-wrapper',
        'timeline-time',
        'timeline-title',
        'timeline-description'
      ])
    })
  })

  describe('accessibility', () => {
    it('is a list of events, each named by its title and described by its time and description', async () => {
      const wrapper = await mountSuspended(Timeline, { props, attrs: { 'aria-label': 'Activity' } })

      const root = wrapper.find('[data-slot="timeline"]')
      expect(root.attributes('role')).toBe('list')
      expect(root.attributes('aria-label')).toBe('Activity')

      const item = wrapper.find('[role="listitem"]')
      expect(item.attributes('aria-labelledby')).toBe(item.find('[data-slot="timeline-title"]').attributes('id'))
      expect(item.attributes('aria-describedby')!.split(' ')).toEqual(expect.arrayContaining([
        item.find('[data-slot="timeline-time"]').attributes('id'),
        item.find('[data-slot="timeline-description"]').attributes('id')
      ]))
    })

    it('renders the time as a `<time>` with its datetime', async () => {
      const wrapper = await mountSuspended(Timeline, { props })

      const time = wrapper.find('[data-slot="timeline-time"]')
      expect(time.element.tagName).toBe('TIME')
      expect(time.attributes('datetime')).toBe('2025-03-15')
      expect(time.text()).toBe('Mar 15, 2025')
    })

    it('hides the markers and the connectors, and leaves the connector out after the last event', async () => {
      const wrapper = await mountSuspended(Timeline, { props })

      expect(wrapper.findAll('[data-slot="timeline-connector"]')).toHaveLength(items.length - 1)
      expect(wrapper.findAll('[data-slot="timeline-connector"]').every(connector => connector.attributes('aria-hidden') === 'true')).toBe(true)
      expect(wrapper.findAll('[data-slot="timeline-marker"]').every(marker => marker.find('[aria-hidden="true"]').exists())).toBe(true)
    })

    it('becomes a feed of articles, busy while it loads', async () => {
      const wrapper = await mountSuspended(Timeline, { props: { ...props, feed: true, busy: true } })

      expect(wrapper.find('[data-slot="timeline"]').attributes('role')).toBe('feed')
      expect(wrapper.find('[data-slot="timeline"]').attributes('aria-busy')).toBe('true')
      expect(wrapper.findAll('[role="article"]')).toHaveLength(items.length)
    })
  })

  describe('status', () => {
    it('shows each event status on the item and its parts', async () => {
      const wrapper = await mountSuspended(Timeline, { props: { items: withStatus } })

      const [first, second, third] = wrapper.findAll('[data-slot="timeline-item"]')
      expect(first!.attributes()).toHaveProperty('data-complete')
      expect(second!.attributes()).toHaveProperty('data-current')
      expect(third!.attributes()).toHaveProperty('data-upcoming')
      expect(second!.attributes('aria-current')).toBe('step')
      expect(first!.find('[data-slot="timeline-connector"]').attributes()).toHaveProperty('data-complete')
      expect(second!.find('[data-slot="timeline-title"]').attributes()).toHaveProperty('data-current')
    })

    it('gives the tab stop to the current event', async () => {
      const wrapper = await mountSuspended(Timeline, { props: { items: withStatus }, attachTo: document.body })
      await flushPromises()

      expect(wrapper.findAll('[data-slot="timeline-item"]').map(item => item.attributes('tabindex'))).toEqual(['-1', '0', '-1', '-1'])

      wrapper.unmount()
    })

    it('shows no status without one', async () => {
      const wrapper = await mountSuspended(Timeline, { props })

      const item = wrapper.find('[data-slot="timeline-item"]')
      expect(item.attributes()).not.toHaveProperty('data-complete')
      expect(item.attributes()).not.toHaveProperty('data-current')
      expect(item.attributes()).not.toHaveProperty('data-upcoming')
    })
  })

  describe('keyboard', () => {
    it('moves between events with the arrow keys and wraps', async () => {
      const wrapper = await mountSuspended(Timeline, { props, attachTo: document.body })

      const events = wrapper.findAll('[data-slot="timeline-item"]')
      ;(events[0]!.element as HTMLElement).focus()
      await events[0]!.trigger('keydown', { key: 'ArrowDown' })
      expect(document.activeElement).toBe(events[1]!.element)

      await events[1]!.trigger('keydown', { key: 'End' })
      expect(document.activeElement).toBe(events[3]!.element)

      await events[3]!.trigger('keydown', { key: 'ArrowDown' })
      expect(document.activeElement).toBe(events[0]!.element)

      wrapper.unmount()
    })

    it('stops at the ends without loop, and uses left and right when horizontal', async () => {
      const wrapper = await mountSuspended(Timeline, { props: { ...props, orientation: 'horizontal', loop: false }, attachTo: document.body })

      const events = wrapper.findAll('[data-slot="timeline-item"]')
      ;(events[0]!.element as HTMLElement).focus()
      await events[0]!.trigger('keydown', { key: 'ArrowDown' })
      expect(document.activeElement).toBe(events[0]!.element)

      await events[0]!.trigger('keydown', { key: 'ArrowRight' })
      expect(document.activeElement).toBe(events[1]!.element)

      await events[1]!.trigger('keydown', { key: 'Home' })
      await events[0]!.trigger('keydown', { key: 'ArrowLeft' })
      expect(document.activeElement).toBe(events[0]!.element)

      wrapper.unmount()
    })
  })

  describe('as', () => {
    it('renders the root and the titles as other elements', async () => {
      const wrapper = await mountSuspended(Timeline, { props: { ...props, as: { root: 'section', title: 'h3' } } })

      expect(wrapper.find('[data-slot="timeline"]').element.tagName).toBe('SECTION')
      expect(wrapper.find('[data-slot="timeline"]').attributes('role')).toBe('list')

      const item = wrapper.find('[role="listitem"]')
      expect(item.find('[data-slot="timeline-title"]').element.tagName).toBe('H3')
      expect(item.attributes('aria-labelledby')).toBe(item.find('h3').attributes('id'))
    })
  })

  describe('avatar', () => {
    it('keeps the `class` and `ui` of the item avatar on the marker', async () => {
      const wrapper = await mountSuspended(Timeline, { props: { items: [{ title: 'A', icon: 'i-lucide-rocket', avatar: { class: 'custom-avatar', ui: { icon: 'custom-icon' } } }] } })
      const marker = wrapper.find('[data-slot="timeline-marker"]')

      expect(marker.classes()).toContain('custom-avatar')
      expect(marker.find('[data-slot="avatar-icon"]').classes()).toEqual(expect.arrayContaining(['text-inherit', 'custom-icon']))
    })
  })

  describe('slots', () => {
    it('passes the item and its index to the slots', async () => {
      const wrapper = await mountSuspended(Timeline, {
        props: { items: items.map(({ slot: _slot, ...item }) => item) },
        slots: { title: ({ item, index }: { item: TimelineItem, index: number }) => `${index}:${item.title}` }
      })

      expect(wrapper.findAll('[data-slot="timeline-title"]').map(title => title.text())).toEqual(items.map((item, index) => `${index}:${item.title}`))
    })
  })

  describe('expose', () => {
    it('exposes its controller on the template ref', async () => {
      const wrapper = await mountSuspended(Timeline, { props, attachTo: document.body })
      const controller = (wrapper.vm as unknown as { controller: TimelineController }).controller

      controller.focus('development')
      await nextTick()
      expect(document.activeElement).toBe(wrapper.findAll('[data-slot="timeline-item"]')[2]!.element)

      wrapper.unmount()
    })

    it('uses a controller passed as a prop', async () => {
      const { createTimelineController } = await import('@ui-sdk/vue/timeline')
      const controller = createTimelineController()
      const wrapper = await mountSuspended(Timeline, { props: { ...props, controller }, attachTo: document.body })

      controller.focus('design')
      await nextTick()
      expect(document.activeElement).toBe(wrapper.findAll('[data-slot="timeline-item"]')[1]!.element)

      wrapper.unmount()
    })
  })

  describe('SSR', () => {
    const render = async (timelineProps: Record<string, unknown>) => (await renderToString(createSSRApp({ render: () => h(Timeline as any, timelineProps) }))).replace(/<!--.*?-->/g, '')

    it('renders the events with the tab stop on the current one', async () => {
      const html = await render({ items: withStatus })

      expect(html.match(/role="listitem"/g)).toHaveLength(items.length)
      expect(html.match(/data-slot="timeline-connector"/g)).toHaveLength(items.length - 1)
      expect(html).toContain('aria-current="step"')
    })
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Timeline, {
      props: { items: withStatus },
      attrs: { 'aria-label': 'Project' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('passes accessibility tests as a feed', async () => {
    const wrapper = await mountSuspended(Timeline, {
      props: { items: withStatus, feed: true },
      attrs: { 'aria-label': 'Project' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
