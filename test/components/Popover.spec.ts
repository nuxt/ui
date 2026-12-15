import type { Component } from 'vue'
import { createSSRApp, h } from 'vue'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderToString } from 'vue/server-renderer'
import { renderEach } from '../component-render'
import Popover from '../../src/runtime/components/Popover.vue'
import type { PopoverSlotProps } from '../../src/runtime/components/Popover.vue'
import Checkbox from '../../src/runtime/components/Checkbox.vue'
import Switch from '../../src/runtime/components/Switch.vue'

const anchor = { getBoundingClientRect: () => ({ x: 0, y: 0, top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0, toJSON: () => ({}) }) as DOMRect }

describe('Popover', () => {
  const props = { open: true }

  renderEach(Popover, [
    // Props
    ['with open', { props }],
    ['with arrow', { props: { ...props, arrow: true } }],
    ['with title', { props: { ...props, title: 'Title' } }],
    ['with description', { props: { ...props, title: 'Title', description: 'Description' } }],
    ['with as', { props: { ...props, title: 'Title', description: 'Description', as: { title: 'h3', description: 'div' } } }],
    ['with close', { props: { ...props, title: 'Title', close: true } }],
    ['with close props', { props: { ...props, close: { color: 'primary' as const, variant: 'solid' as const, label: 'Dismiss' } } }],
    ['with closeIcon', { props: { ...props, close: true, closeIcon: 'i-lucide-trash' } }],
    ['with content', { props: { ...props, content: { side: 'top' as const, align: 'start' as const, initialFocus: 'none' } } }],
    ['with content anchor', { props: { ...props, content: { anchor } }, slots: { content: () => 'Content slot' } }],
    ['with content keepMounted', { props: { open: false, content: { keepMounted: true } }, slots: { content: () => 'Content slot' } }],
    ['with trigger', { props: { ...props, trigger: { shortcut: 'mod+j', disabled: true } }, slots: { default: () => h('button', 'Open') } }],
    ['with modal', { props: { ...props, modal: true } }],
    ['with modal trap-focus', { props: { ...props, modal: 'trap-focus' as const } }],
    ['with presentation sheet', { props: { ...props, presentation: 'sheet' as const, title: 'Title' } }],
    ['with class', { props: { ...props, class: 'shadow-xl' } }],
    ['with ui', { props: { ...props, title: 'Title', ui: { content: 'shadow-xl', title: 'text-lg' } } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with default slot element', { props, slots: { default: () => h('a', { href: '#' }, 'Default slot') } }],
    ['with content slot', { props, slots: { content: () => 'Content slot' } }],
    ['with content slot and title', { props: { ...props, title: 'Title', description: 'Description', close: true }, slots: { content: () => 'Content slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with close slot', { props, slots: { close: () => 'Close slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Popover, {
      props: { open: true, arrow: true, title: 'Popover Title', description: 'Popover description', close: true },
      slots: { default: () => h('button', 'Open'), content: () => 'Content Slot' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('attributes', () => {
    it('puts `class` on the trigger when there is one', async () => {
      const wrapper = await mountSuspended(Popover, { props: { open: true, class: 'w-48' }, slots: { default: () => h('button', 'Open') } })

      expect(wrapper.find('[data-slot="popover-trigger"]').classes()).toContain('w-48')
      expect(wrapper.find('[data-slot="popover-content"]').classes()).not.toContain('w-48')
    })

    it('puts the other attributes on the trigger', async () => {
      const wrapper = await mountSuspended(Popover, {
        props: { open: true },
        attrs: { 'aria-current': 'page', 'data-agent-confirm': '' },
        slots: { default: () => h('button', 'Open') }
      })

      const trigger = wrapper.find('[data-slot="popover-trigger"]')
      expect(trigger.attributes('aria-current')).toBe('page')
      expect(trigger.attributes('data-agent-confirm')).toBe('')
      expect(wrapper.find('[data-slot="popover-content"]').attributes('aria-current')).toBeUndefined()
    })

    it('puts the other attributes on the content without a trigger', async () => {
      const wrapper = await mountSuspended(Popover, {
        props: { open: true },
        attrs: { 'id': 'share', 'aria-label': 'Share' }
      })

      const content = wrapper.find('[data-slot="popover-content"]')
      expect(content.attributes('id')).toBe('share')
      expect(content.attributes('aria-label')).toBe('Share')
    })
  })

  describe('content', () => {
    it('renders the trigger and anchors to `content.anchor` when both are provided', async () => {
      const wrapper = await mountSuspended(Popover, {
        props: { open: true, content: { anchor } },
        slots: { default: () => 'Trigger', content: () => 'Anchored content' }
      })

      expect(wrapper.find('[data-slot="popover-trigger"]').text()).toBe('Trigger')
      expect(wrapper.text()).toContain('Anchored content')
    })

    it.each([[undefined, 8], [{ sideOffset: 4 }, 4]])('keeps the gap of `content.sideOffset` to the tip of the arrow (%o)', async (content, gap) => {
      // happy-dom doesn't place popups, so the offset is read from the props UI SDK's content receives
      const { PopoverContent } = await import('@ui-sdk/vue/popover')
      const wrapper = await mountSuspended(Popover, { props: { open: true, arrow: true, content } })

      expect(wrapper.findComponent(PopoverContent as any).props('sideOffset')).toBe(gap + 7)
    })
  })

  describe('hover', () => {
    it.each([
      ['Checkbox', Checkbox],
      ['Switch', Switch]
    ])('opens with `openOnHover` when entering the %s', async (_name, component) => {
      const wrapper = await mountSuspended(Popover, {
        props: { openOnHover: true, delay: 0 },
        slots: {
          default: () => h(component as Component, { label: 'Accept terms' }),
          content: () => h('p', 'Help')
        },
        attachTo: document.body
      })

      // The trigger binds to the root of the control, a field that keeps its own `data-slot`
      wrapper.find('[data-slot="field"]').element.dispatchEvent(new PointerEvent('pointerenter', { pointerType: 'mouse', bubbles: true }))
      wrapper.find('[data-slot="field"]').element.dispatchEvent(new PointerEvent('pointermove', { pointerType: 'mouse', bubbles: true }))

      await vi.waitFor(() => expect(wrapper.find('[data-slot="popover-content"]').exists()).toBe(true))
      wrapper.unmount()
    })
  })

  describe('trigger', () => {
    it('binds to the element of the default slot', async () => {
      const wrapper = await mountSuspended(Popover, { slots: { default: () => h('a', { href: '#' }, 'Open') } })

      const trigger = wrapper.find('a')
      expect(trigger.attributes('data-slot')).toBe('popover-trigger')
      expect(trigger.attributes('aria-haspopup')).toBe('dialog')
    })

    it('gives the default slot the open state', async () => {
      const wrapper = await mountSuspended(Popover, { slots: { default: ({ open }: { open: boolean }) => h('button', open ? 'Opened' : 'Closed') } })

      expect(wrapper.find('button').text()).toBe('Closed')
      await wrapper.find('button').trigger('click')
      await flushPromises()
      expect(wrapper.find('[data-slot="popover-trigger"]').text()).toBe('Opened')
    })
  })

  describe('emits', () => {
    it('opens from the trigger with its reason', async () => {
      const wrapper = await mountSuspended(Popover, { slots: { default: () => h('button', 'Open') } })

      expect(wrapper.find('[data-slot="popover-content"]').exists()).toBe(false)

      await wrapper.find('[data-slot="popover-trigger"]').trigger('click')
      await flushPromises()

      expect(wrapper.find('[data-slot="popover-content"]').exists()).toBe(true)
      expect(wrapper.emitted('update:open')).toEqual([[true]])
      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string }]
      expect(open).toBe(true)
      expect(details.reason).toBe('trigger-press')
    })

    it('closes from the close button with its reason', async () => {
      const wrapper = await mountSuspended(Popover, { props: { defaultOpen: true, close: true } })

      await wrapper.find('button[aria-label="Close"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toEqual([[false]])
      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string }]
      expect(open).toBe(false)
      expect(details.reason).toBe('close-press')
    })
  })

  describe('close', () => {
    it('closes from the `close` function of the content slot', async () => {
      const wrapper = await mountSuspended(Popover, {
        props: { defaultOpen: true },
        slots: { content: ({ close }: PopoverSlotProps) => h('button', { id: 'done', onClick: close }, 'Done') }
      })

      await wrapper.find('#done').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toEqual([[false]])
      const [, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string }]
      expect(details.reason).toBe('close-press')
    })

    it('closes from the `close` function with `openOnHover` too', async () => {
      const wrapper = await mountSuspended(Popover, {
        props: { defaultOpen: true, openOnHover: true },
        slots: { content: ({ close }: PopoverSlotProps) => h('button', { id: 'done', onClick: close }, 'Done') }
      })

      await wrapper.find('#done').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toEqual([[false]])
    })

    it('binds the close to the element of the close slot', async () => {
      const wrapper = await mountSuspended(Popover, {
        props: { defaultOpen: true },
        slots: { close: () => h('button', { id: 'custom' }, 'Custom') }
      })

      expect(wrapper.find('#custom').attributes('data-slot')).toBe('popover-close')

      await wrapper.find('#custom').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toEqual([[false]])
    })
  })

  describe('state and controller', () => {
    it('gives the slots the state of the content', async () => {
      const wrapper = await mountSuspended(Popover, {
        props: { open: true },
        slots: {
          title: ({ state }: Pick<PopoverSlotProps, 'state'>) => `${state.open} ${state.presentation}`,
          content: ({ state }: PopoverSlotProps) => `${state.modal}`
        }
      })

      expect(wrapper.find('[data-slot="popover-title"]').text()).toBe('true popover')
      expect(wrapper.find('[data-slot="popover-content"]').text()).toContain('false')
    })

    it('exposes its controller, which opens with a payload the slots read', async () => {
      const wrapper = await mountSuspended(Popover, {
        slots: { content: ({ state }: PopoverSlotProps) => `Edit ${(state.payload as { name: string } | undefined)?.name}` }
      })

      const result = (wrapper.vm as any).controller.open({ payload: { name: 'Acme' }, anchor })
      await flushPromises()

      expect(wrapper.find('[data-slot="popover-content"]').text()).toBe('Edit Acme')
      expect((wrapper.vm as any).controller.isOpen()).toBe(true)

      ;(wrapper.vm as any).controller.close({ returnValue: 'save' })
      await flushPromises()

      expect((await result).returnValue).toBe('save')
    })

    it('takes a controller that detached triggers share, each with its payload', async () => {
      const { createPopoverController } = await import('@ui-sdk/vue/popover')
      const { PopoverTrigger } = await import('../../src/runtime/parts/popover')
      const controller = createPopoverController<{ name: string }>()

      const wrapper = await mountSuspended({
        setup: () => () => [
          h(PopoverTrigger, { id: 'first', controller, payload: { name: 'Hollis' }, label: 'Edit Hollis' }),
          h(PopoverTrigger, { id: 'second', controller, payload: { name: 'Kofi' }, label: 'Edit Kofi' }),
          // `mountSuspended` can't infer the payload the component is generic over
          h(Popover as any, { controller }, { content: ({ state }: PopoverSlotProps<{ name: string }>) => `Edit ${state.payload?.name}` })
        ]
      })

      await wrapper.find('#second').trigger('click')
      await flushPromises()

      expect(wrapper.find('[data-slot="popover-content"]').text()).toBe('Edit Kofi')
      expect(controller.getPayload()).toEqual({ name: 'Kofi' })
    })
  })

  describe('SSR', () => {
    const TEXT = 'SSR Popover Content'

    async function renderSSR(props: Record<string, any>) {
      return await renderToString(createSSRApp(() => h(Popover as any, props, { content: () => TEXT })))
    }

    it('renders an open popover on the server', async () => {
      expect(await renderSSR({ open: true })).toContain(TEXT)
    })

    it('does not render a closed popover on the server by default', async () => {
      expect(await renderSSR({})).not.toContain(TEXT)
    })
  })
})
