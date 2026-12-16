import { Fragment, createSSRApp, h } from 'vue'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderToString } from 'vue/server-renderer'
import { renderEach } from '../component-render'
import HoverCard from '../../src/runtime/components/HoverCard.vue'
import type { HoverCardSlots } from '../../src/runtime/components/HoverCard.vue'

type ContentSlotProps<P = unknown> = Parameters<NonNullable<HoverCardSlots<P>['content']>>[0]

const anchor = { getBoundingClientRect: () => ({ x: 0, y: 0, top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0, toJSON: () => ({}) }) as DOMRect }

function hover(element: Element) {
  element.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse', bubbles: true }))
  element.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', bubbles: true }))
}

describe('HoverCard', () => {
  const props = { open: true }

  renderEach(HoverCard, [
    // Props
    ['with open', { props }],
    ['with arrow', { props: { ...props, arrow: true } }],
    ['with content', { props: { ...props, content: { side: 'top' as const, align: 'start' as const } } }],
    ['with content anchor', { props: { ...props, content: { anchor } }, slots: { content: () => 'Content slot' } }],
    ['with content keepMounted', { props: { open: false, content: { keepMounted: true } }, slots: { content: () => 'Content slot' } }],
    ['with disabled', { props: { ...props, disabled: true }, slots: { default: () => 'Link' } }],
    ['with to', { props, attrs: { to: '/people/hollis' }, slots: { default: () => '@hollis' } }],
    ['with class', { props: { ...props, class: 'w-64' } }],
    ['with ui', { props: { ...props, arrow: true, ui: { content: 'w-64', arrow: 'bg-elevated' } } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with default slot element', { props, slots: { default: () => h('a', { href: '#' }, 'Default slot') } }],
    ['with content slot', { props, slots: { content: () => 'Content slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(HoverCard, {
      props: { open: true, arrow: true },
      attrs: { href: '/people/hollis' },
      slots: { default: () => '@hollis', content: () => h('p', 'Hollis Grant') }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('data-slot', () => {
    it('follows the UI SDK parts', async () => {
      const wrapper = await mountSuspended(HoverCard, {
        props: { open: true, arrow: true },
        slots: { default: () => h('a', { href: '#' }, 'Open'), content: () => 'Content' }
      })

      expect(wrapper.findAll('[data-slot]').map(el => el.attributes('data-slot'))).toEqual(['hover-card-trigger', 'hover-card-content', 'hover-card-arrow'])
    })
  })

  describe('trigger', () => {
    it('renders a link around a bare text, with `to` from the attributes', async () => {
      const wrapper = await mountSuspended(HoverCard, { attrs: { to: '/people/hollis' }, slots: { default: () => '@hollis' } })

      const trigger = wrapper.find('[data-slot="hover-card-trigger"]')
      expect(trigger.element.tagName).toBe('A')
      expect(trigger.attributes('href')).toBe('/people/hollis')
      expect(trigger.text()).toBe('@hollis')
    })

    it('renders a link around text forwarded through a slot', async () => {
      // A forwarded `<slot>` can hand over a fragment holding a raw string
      const wrapper = await mountSuspended(HoverCard, { attrs: { to: '/people/hollis' }, slots: { default: () => [h(Fragment, null, ['@hollis'])] } })

      const trigger = wrapper.find('[data-slot="hover-card-trigger"]')
      expect(trigger.element.tagName).toBe('A')
      expect(trigger.text()).toBe('@hollis')
    })

    it('binds to the element of the default slot', async () => {
      const wrapper = await mountSuspended(HoverCard, { slots: { default: () => h('a', { href: '/people/hollis', id: 'link' }, '@hollis') } })

      expect(wrapper.find('#link').attributes('data-slot')).toBe('hover-card-trigger')
    })

    it('puts `class` and the other attributes on the trigger', async () => {
      const wrapper = await mountSuspended(HoverCard, {
        props: { open: true, class: 'font-medium' },
        attrs: { 'href': '/people/hollis', 'data-agent-confirm': '' },
        slots: { default: () => '@hollis' }
      })

      const trigger = wrapper.find('[data-slot="hover-card-trigger"]')
      expect(trigger.classes()).toContain('font-medium')
      expect(trigger.attributes('data-agent-confirm')).toBe('')
      expect(wrapper.find('[data-slot="hover-card-content"]').classes()).not.toContain('font-medium')
    })

    it('puts `class` and the other attributes on the content without a trigger', async () => {
      const wrapper = await mountSuspended(HoverCard, { props: { open: true, class: 'w-64' }, attrs: { id: 'card' } })

      const content = wrapper.find('[data-slot="hover-card-content"]')
      expect(content.classes()).toContain('w-64')
      expect(content.attributes('id')).toBe('card')
    })

    it('gives the default slot the open state', async () => {
      const wrapper = await mountSuspended(HoverCard, { props: { open: true }, slots: { default: ({ open }: { open: boolean }) => h('a', { href: '#' }, open ? 'Opened' : 'Closed') } })

      expect(wrapper.find('[data-slot="hover-card-trigger"]').text()).toBe('Opened')
      expect(wrapper.find('[data-slot="hover-card-trigger"]').attributes()).toHaveProperty('data-open')
    })
  })

  describe('content', () => {
    it.each([[undefined, 8], [{ sideOffset: 4 }, 4]])('keeps the gap of `content.sideOffset` to the tip of the arrow (%o)', async (content, gap) => {
      // happy-dom doesn't place popups, so the offset is read from the props UI SDK's content receives
      const { HoverCardContent } = await import('@ui-sdk/vue/hover-card')
      const wrapper = await mountSuspended(HoverCard, { props: { open: true, arrow: true, content } })

      expect(wrapper.findComponent(HoverCardContent as any).props('sideOffset')).toBe(gap + 7)
    })

    it('keeps the content mounted and hidden when closed with `content.keepMounted`', async () => {
      const wrapper = await mountSuspended(HoverCard, { props: { open: true, content: { keepMounted: true } }, slots: { content: () => 'Content slot' } })

      await wrapper.setProps({ open: false })

      await vi.waitFor(() => {
        const content = wrapper.find('[data-slot="hover-card-content"]')
        expect(content.exists()).toBe(true)
        expect(content.attributes()).toHaveProperty('hidden')
      })
    })
  })

  describe('emits', () => {
    it('opens on hover with its reason', async () => {
      const wrapper = await mountSuspended(HoverCard, {
        props: { delay: 0 },
        attrs: { href: '/people/hollis' },
        slots: { default: () => '@hollis', content: () => h('p', 'Hollis Grant') },
        attachTo: document.body
      })

      hover(wrapper.find('[data-slot="hover-card-trigger"]').element)

      await vi.waitFor(() => expect(wrapper.find('[data-slot="hover-card-content"]').exists()).toBe(true))
      expect(wrapper.emitted('update:open')).toEqual([[true]])
      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string }]
      expect(open).toBe(true)
      expect(details.reason).toBe('trigger-hover')
      wrapper.unmount()
    })

    it('does not open when `disabled`', async () => {
      const wrapper = await mountSuspended(HoverCard, {
        props: { delay: 0, disabled: true },
        attrs: { href: '/people/hollis' },
        slots: { default: () => '@hollis', content: () => h('p', 'Hollis Grant') },
        attachTo: document.body
      })

      hover(wrapper.find('[data-slot="hover-card-trigger"]').element)
      await new Promise(resolve => setTimeout(resolve, 20))

      expect(wrapper.find('[data-slot="hover-card-content"]').exists()).toBe(false)
      wrapper.unmount()
    })

    it('does not update when the change is canceled', async () => {
      const wrapper = await mountSuspended(HoverCard, {
        props: { 'delay': 0, 'onOpenChange': (_open: boolean, details: { cancel: () => void }) => details.cancel(), 'onUpdate:open': () => {} },
        attrs: { href: '/people/hollis' },
        slots: { default: () => '@hollis', content: () => 'Content' },
        attachTo: document.body
      })

      hover(wrapper.find('[data-slot="hover-card-trigger"]').element)

      await vi.waitFor(() => expect(wrapper.emitted('openChange')).toHaveLength(1))
      expect(wrapper.emitted('update:open')).toBeUndefined()
      expect(wrapper.find('[data-slot="hover-card-content"]').exists()).toBe(false)
      wrapper.unmount()
    })
  })

  describe('state and controller', () => {
    it('gives the content slot the state of the content', async () => {
      const wrapper = await mountSuspended(HoverCard, {
        props: { open: true },
        slots: { content: ({ state }: ContentSlotProps) => `${state.open}` }
      })

      expect(wrapper.find('[data-slot="hover-card-content"]').text()).toBe('true')
    })

    it('exposes its controller, which opens with a payload the content slot reads', async () => {
      const wrapper = await mountSuspended(HoverCard, {
        slots: { content: ({ state }: ContentSlotProps) => `${(state.payload as { name: string } | undefined)?.name}` }
      })

      ;(wrapper.vm as any).controller.open({ payload: { name: 'Hollis Grant' }, anchor })
      await flushPromises()

      expect(wrapper.find('[data-slot="hover-card-content"]').text()).toBe('Hollis Grant')
      expect((wrapper.vm as any).controller.isOpen()).toBe(true)
    })

    it('takes a controller that detached links share, each with its payload', async () => {
      const { createHoverCardController } = await import('@ui-sdk/vue/hover-card')
      const { HoverCardTrigger } = await import('../../src/runtime/parts/hover-card')
      const controller = createHoverCardController<{ name: string }>()

      const wrapper = await mountSuspended({
        setup: () => () => [
          h(HoverCardTrigger, { id: 'first', controller, payload: { name: 'Hollis Grant' }, href: '/people/hollis' }, () => '@hollis'),
          h(HoverCardTrigger, { id: 'second', controller, payload: { name: 'Inès Moreau' }, href: '/people/ines' }, () => '@ines'),
          // `mountSuspended` can't infer the payload the component is generic over
          h(HoverCard as any, { controller, delay: 0 }, { content: ({ state }: ContentSlotProps<{ name: string }>) => state.payload?.name })
        ]
      }, { attachTo: document.body })

      hover(wrapper.find('#second').element)

      await vi.waitFor(() => expect(wrapper.find('[data-slot="hover-card-content"]').text()).toBe('Inès Moreau'))
      expect(wrapper.find('#second').attributes()).toHaveProperty('data-open')
      expect(wrapper.find('#first').attributes()).not.toHaveProperty('data-open')
      wrapper.unmount()
    })
  })

  describe('SSR', () => {
    const TEXT = 'SSR HoverCard Content'

    async function renderSSR(props: Record<string, any>) {
      return await renderToString(createSSRApp(() => h(HoverCard as any, props, { content: () => TEXT })))
    }

    it('renders an open card on the server', async () => {
      expect(await renderSSR({ open: true })).toContain(TEXT)
    })

    it('does not render a closed card on the server by default', async () => {
      expect(await renderSSR({})).not.toContain(TEXT)
    })
  })
})
