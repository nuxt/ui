import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { renderEach } from '../component-render'
import Drawer from '../../src/runtime/components/Drawer.vue'
import type { DrawerSlotProps } from '../../src/runtime/components/Drawer.vue'
import theme from '#build/ui/drawer'

describe('Drawer', () => {
  const sides = ['top', 'right', 'bottom', 'left', 'start', 'end'] as const
  const sizes = Object.keys(theme.variants.size) as any

  const props = { open: true }

  renderEach(Drawer, [
    // Props
    ['with open', { props }],
    ['with title', { props: { ...props, title: 'Title' } }],
    ['with description', { props: { ...props, title: 'Title', description: 'Description' } }],
    ['with as', { props: { ...props, title: 'Title', as: { title: 'h3' } } }],
    ...sides.map(side => [`with side ${side}`, { props: { ...props, side, title: 'Title' } }]),
    ...sides.map(side => [`with side ${side} without inset`, { props: { ...props, side, inset: false, title: 'Title' } }]),
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, side: 'end', size, title: 'Title' } }]),
    ['with handle', { props: { ...props, handle: true, title: 'Title' } }],
    ['with handle and snap points', { props: { ...props, handle: true, snapPoints: [0.4, 1], title: 'Title' } }],
    ['without backdrop', { props: { ...props, backdrop: false, title: 'Title', description: 'Description' } }],
    ['with modal trap-focus', { props: { ...props, modal: 'trap-focus' as const, title: 'Title', description: 'Description' } }],
    ['with close', { props: { ...props, close: true, title: 'Title', description: 'Description' } }],
    ['with close props', { props: { ...props, close: { color: 'primary' as const, variant: 'solid' as const, label: 'Dismiss' } } }],
    ['with closeIcon', { props: { ...props, close: true, closeIcon: 'i-lucide-trash' } }],
    ['with content', { props: { ...props, content: { keepMounted: true }, title: 'Title' } }],
    ['with trigger', { props: { ...props, trigger: { shortcut: 'mod+j', disabled: true } }, slots: { default: () => h('button', 'Open') } }],
    ['with class', { props: { ...props, class: 'bg-soft' } }],
    ['with ui', { props: { ...props, close: true, ui: { close: 'end-2' } } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with default slot element', { props, slots: { default: () => h('a', { href: '#' }, 'Default slot') } }],
    ['with content slot', { props: { ...props, title: 'Title', description: 'Description' }, slots: { content: () => 'Content slot' } }],
    ['with header slot', { props, slots: { header: () => 'Header slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with actions slot', { props, slots: { actions: () => 'Actions slot' } }],
    ['with close slot', { props, slots: { close: () => 'Close slot' } }],
    ['with body slot', { props, slots: { body: () => 'Body slot' } }],
    ['with footer slot', { props, slots: { footer: () => 'Footer slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Drawer, {
      props: { open: true, title: 'Drawer Title', description: 'This is a drawer description' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('data-slot', () => {
    it('follows the UI SDK parts, with our own elements under the drawer namespace', async () => {
      const wrapper = await mountSuspended(Drawer, {
        props: { open: true, handle: true, close: true, title: 'Title', description: 'Description' },
        slots: { default: () => h('button', 'Open'), body: () => 'Body', footer: () => 'Footer' }
      })

      const slots = wrapper.findAll('[data-slot]').map(el => el.attributes('data-slot'))

      expect(slots).toEqual(['drawer-trigger', 'drawer-backdrop', 'drawer-viewport', 'drawer-content', 'drawer-handle', 'drawer-header', 'drawer-wrapper', 'drawer-title', 'drawer-description', 'drawer-actions', 'drawer-close', 'button-leading-icon', 'drawer-body', 'drawer-footer'])
    })
  })

  describe('attributes', () => {
    it('puts `class` on the trigger when there is one, and on the content without', async () => {
      const withTrigger = await mountSuspended(Drawer, { props: { open: true, class: 'w-48' }, slots: { default: () => h('button', 'Open') } })
      expect(withTrigger.find('[data-slot="drawer-trigger"]').classes()).toContain('w-48')
      expect(withTrigger.find('[data-slot="drawer-content"]').classes()).not.toContain('w-48')

      const without = await mountSuspended(Drawer, { props: { open: true, class: 'w-48' } })
      expect(without.find('[data-slot="drawer-content"]').classes()).toContain('w-48')
    })

    it('puts the other attributes on the content', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { open: true }, attrs: { 'id': 'cart', 'aria-label': 'Cart' }, slots: { default: () => h('button', 'Open') } })

      const content = wrapper.find('[data-slot="drawer-content"]')
      expect(content.attributes('id')).toBe('cart')
      expect(content.attributes('aria-label')).toBe('Cart')
    })

    it('names the drawer by its title and describes it by its description', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { open: true, title: 'Title', description: 'Description' } })

      const content = wrapper.find('[data-slot="drawer-content"]')
      expect(content.attributes('role')).toBe('dialog')
      expect(wrapper.find(`#${content.attributes('aria-labelledby')}`).text()).toBe('Title')
      expect(wrapper.find(`#${content.attributes('aria-describedby')}`).text()).toBe('Description')
    })

    it('renders the title as the `as.title` element and still names the drawer', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { open: true, title: 'Title', as: { title: 'h3' } } })

      const title = wrapper.find('[data-slot="drawer-title"]')
      expect(title.element.tagName).toBe('H3')
      expect(wrapper.find('[data-slot="drawer-content"]').attributes('aria-labelledby')).toBe(title.attributes('id'))
    })

    it('keeps the title and description for assistive technology with the content slot', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { open: true, title: 'Title', description: 'Description' }, slots: { content: () => 'Content' } })

      expect(wrapper.find('[data-slot="drawer-title"]').classes()).toContain('sr-only')
      expect(wrapper.find('[data-slot="drawer-description"]').classes()).toContain('sr-only')
      expect(wrapper.find('[data-slot="drawer-header"]').exists()).toBe(false)
    })
  })

  describe('side', () => {
    it('comes from the bottom by default', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { open: true } })

      expect(wrapper.find('[data-slot="drawer-content"]').attributes('data-side')).toBe('bottom')
    })

    it.each([['start', 'left'], ['end', 'right']] as const)('resolves %s to the physical %s side', async (side, physical) => {
      const wrapper = await mountSuspended(Drawer, { props: { open: true, side } })

      expect(wrapper.find('[data-slot="drawer-content"]').attributes('data-side')).toBe(physical)
      expect(wrapper.find('[data-slot="drawer-viewport"]').attributes('data-side')).toBe(physical)
    })
  })

  describe('handle', () => {
    it('renders a decorative grip with one snap point', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { open: true, handle: true } })

      const handle = wrapper.find('[data-slot="drawer-handle"]')
      expect(handle.element.tagName).toBe('DIV')
      expect(handle.attributes('aria-hidden')).toBe('true')
    })

    it('renders UI SDK\'s handle, a named button, with snap points', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { open: true, handle: true, snapPoints: [0.4, 1] } })

      const handle = wrapper.find('[data-slot="drawer-handle"]')
      expect(handle.element.tagName).toBe('BUTTON')
      expect(handle.attributes('aria-label')).toBe('Resize')
    })

    it.each([
      [undefined, true],
      ['top', true],
      ['bottom', true],
      ['start', false],
      ['end', false]
    ] as const)('renders by default from the %s side: %s', async (side, rendered) => {
      const wrapper = await mountSuspended(Drawer, { props: { open: true, side } })

      expect(wrapper.find('[data-slot="drawer-handle"]').exists()).toBe(rendered)
    })

    it('follows an explicit `handle` on any side', async () => {
      const bottom = await mountSuspended(Drawer, { props: { open: true, side: 'bottom', handle: false } })
      const end = await mountSuspended(Drawer, { props: { open: true, side: 'end', handle: true } })

      expect(bottom.find('[data-slot="drawer-handle"]').exists()).toBe(false)
      expect(end.find('[data-slot="drawer-handle"]').exists()).toBe(true)
    })
  })

  describe('backdrop', () => {
    it('renders for a modal drawer by default', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { open: true } })

      expect(wrapper.find('[data-slot="drawer-backdrop"]').exists()).toBe(true)
    })

    it.each([['trap-focus' as const], [false]])('does not render with modal %s by default', async (modal) => {
      const wrapper = await mountSuspended(Drawer, { props: { open: true, modal } })

      expect(wrapper.find('[data-slot="drawer-backdrop"]').exists()).toBe(false)
    })

    it('does not render with backdrop false', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { open: true, backdrop: false } })

      expect(wrapper.find('[data-slot="drawer-backdrop"]').exists()).toBe(false)
    })
  })

  describe('emits', () => {
    // UI SDK cancels its drag and snap animations when the drawer unmounts, and never reads their `finished`.
    // A browser rejects that promise only once it is read, happy-dom rejects it right away, unhandled.
    const animate = Element.prototype.animate
    beforeAll(() => {
      Element.prototype.animate = function (...args) {
        const animation = animate.apply(this, args)
        animation.finished.catch(() => {})
        return animation
      }
    })
    afterAll(() => {
      Element.prototype.animate = animate
    })

    it('opens from the trigger with its reason, then completes', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { title: 'Title' }, slots: { default: () => h('button', 'Open') }, attachTo: document.body })

      await wrapper.find('[data-slot="drawer-trigger"]').trigger('click')
      await flushPromises()

      expect(wrapper.find('[data-slot="drawer-content"]').exists()).toBe(true)
      expect(wrapper.emitted('update:open')).toEqual([[true]])
      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string }]
      expect(open).toBe(true)
      expect(details.reason).toBe('trigger-press')

      await vi.waitFor(() => expect(wrapper.emitted('openChangeComplete')).toEqual([[true]]))
      wrapper.unmount()
    })

    it('closes from the close button with its reason', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { defaultOpen: true, title: 'Title', close: true } })

      await wrapper.find('button[aria-label="Close"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toEqual([[false]])
      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string }]
      expect(open).toBe(false)
      expect(details.reason).toBe('close-press')
    })

    it('reports a refused dismissal when not dismissible', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { defaultOpen: true, dismissible: false, title: 'Title' }, attachTo: document.body })
      await flushPromises()

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
      await flushPromises()

      expect(wrapper.emitted('update:open')).toBeUndefined()
      expect((wrapper.emitted('dismissAttempt')![0] as [{ reason: string }])[0].reason).toBe('escape-key')
      wrapper.unmount()
    })

    it('moves to a snap point through its controller and reports it', async () => {
      const wrapper = await mountSuspended(Drawer, { props: { 'defaultOpen': true, 'snapPoints': [0.4, 1], 'onUpdate:snapPoint': () => {} } })
      await flushPromises()

      ;(wrapper.vm as any).controller.setSnapPoint(1)
      await flushPromises()

      expect(wrapper.emitted('update:snapPoint')).toEqual([[1]])
      const [snapPoint, details] = wrapper.emitted('snapPointChange')![0] as [number, { reason: string }]
      expect(snapPoint).toBe(1)
      expect(details.reason).toBe('imperative')
    })
  })

  describe('close', () => {
    it('closes from the `close` function of the slots with a return value', async () => {
      const wrapper = await mountSuspended(Drawer, {
        props: { defaultOpen: true, title: 'Title' },
        slots: { footer: ({ close }: DrawerSlotProps) => h('button', { id: 'done', onClick: () => close('done') }, 'Done') }
      })

      await wrapper.find('#done').trigger('click')
      await flushPromises()

      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string, returnValue?: string }]
      expect(open).toBe(false)
      expect(details.returnValue).toBe('done')
    })

    it('binds the close to the element of the close slot', async () => {
      const wrapper = await mountSuspended(Drawer, {
        props: { defaultOpen: true, title: 'Title' },
        slots: { close: () => h('button', { id: 'custom' }, 'Custom') }
      })

      expect(wrapper.find('#custom').attributes('data-slot')).toBe('drawer-close')

      await wrapper.find('#custom').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toEqual([[false]])
    })

    it('keeps the drawer open and the close button pending while the `close` `onClick` runs', async () => {
      let resolve!: () => void
      const onClick = () => new Promise<void>((done) => {
        resolve = done
      })
      const wrapper = await mountSuspended(Drawer, { props: { defaultOpen: true, title: 'Title', close: { onClick } } })

      await wrapper.find('[data-slot="drawer-close"]').trigger('click')
      await flushPromises()

      const close = wrapper.find('[data-slot="drawer-close"]')
      expect(close.attributes('data-pending')).toBeDefined()
      expect(close.attributes('aria-busy')).toBe('true')
      expect(wrapper.emitted('update:open')).toBeUndefined()

      resolve()
      await flushPromises()

      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string }]
      expect(open).toBe(false)
      expect(details.reason).toBe('action')
    })

    it('stays open and gives the close slot the error when the `close` `onClick` rejects', async () => {
      const error = new Error('Failed')
      const wrapper = await mountSuspended(Drawer, {
        props: { defaultOpen: true, title: 'Title', close: { onClick: () => Promise.reject(error) } },
        slots: { close: ({ state }: { state: { error: unknown } }) => h('button', { id: 'custom' }, state.error ? 'Retry' : 'Close') }
      })

      await wrapper.find('#custom').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toBeUndefined()
      expect(wrapper.find('#custom').text()).toBe('Retry')
    })
  })

  describe('state and controller', () => {
    it('gives the slots the state of the content', async () => {
      const wrapper = await mountSuspended(Drawer, {
        props: { open: true, side: 'end' },
        slots: {
          title: ({ state }: Pick<DrawerSlotProps, 'state'>) => `${state.open} ${state.side}`,
          body: ({ state }: DrawerSlotProps) => `${state.snapPoint} ${state.expanded}`
        }
      })

      expect(wrapper.find('[data-slot="drawer-title"]').text()).toBe('true right')
      // Expanded only means something with snap points: at the last one
      expect(wrapper.find('[data-slot="drawer-body"]').text()).toBe('content false')
    })

    it('exposes its controller, which opens with a payload the slots read', async () => {
      const wrapper = await mountSuspended(Drawer, {
        slots: { title: ({ state }: Pick<DrawerSlotProps, 'state'>) => `Edit ${(state.payload as { name: string } | undefined)?.name}` }
      })

      const result = (wrapper.vm as any).controller.open({ payload: { name: 'Acme' } })
      await flushPromises()

      expect(wrapper.find('[data-slot="drawer-title"]').text()).toBe('Edit Acme')

      ;(wrapper.vm as any).controller.close({ returnValue: 'save' })
      await flushPromises()

      expect((await result).returnValue).toBe('save')
    })

    it('takes a controller', async () => {
      const { createDrawerController } = await import('@ui-sdk/vue/drawer')
      const controller = createDrawerController<{ name: string }>()
      const wrapper = await mountSuspended(Drawer, { props: { controller: controller as any, title: 'Title' } })

      controller.open({ payload: { name: 'Acme' } })
      await flushPromises()

      expect(wrapper.find('[data-slot="drawer-content"]').exists()).toBe(true)
      expect(controller.getPayload()).toEqual({ name: 'Acme' })
    })
  })

  describe('SSR', () => {
    const TITLE = 'SSR Drawer Content'

    async function renderSSR(props: Record<string, any>) {
      return await renderToString(createSSRApp(() => h(Drawer as any, props)))
    }

    it('renders an open drawer on the server', async () => {
      expect(await renderSSR({ open: true, title: TITLE })).toContain(TITLE)
    })

    it('does not render a closed drawer on the server by default', async () => {
      expect(await renderSSR({ title: TITLE })).not.toContain(TITLE)
    })

    it('keeps a closed drawer in the server output with `content.keepMounted`', async () => {
      expect(await renderSSR({ open: false, content: { keepMounted: true }, title: TITLE })).toContain(TITLE)
    })
  })
})
