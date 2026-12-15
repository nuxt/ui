import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { renderEach } from '../component-render'
import Dialog from '../../src/runtime/components/Dialog.vue'
import type { DialogSlotProps } from '../../src/runtime/components/Dialog.vue'
import theme from '#build/ui/dialog'

describe('Dialog', () => {
  const sizes = Object.keys(theme.variants.size) as any

  const props = { open: true }

  renderEach(Dialog, [
    // Props
    ['with open', { props }],
    ['with title', { props: { ...props, title: 'Title' } }],
    ['with description', { props: { ...props, title: 'Title', description: 'Description' } }],
    ['with as', { props: { ...props, title: 'Title', as: { title: 'h3' } } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size, title: 'Title' } }]),
    ['with fullscreen', { props: { ...props, fullscreen: true, title: 'Title', description: 'Description' } }],
    ['with scrollable', { props: { ...props, scrollable: true, title: 'Title', description: 'Description' } }],
    ['without backdrop', { props: { ...props, backdrop: false, title: 'Title', description: 'Description' } }],
    ['without transition', { props: { ...props, transition: false, title: 'Title', description: 'Description' } }],
    ['with modal trap-focus', { props: { ...props, modal: 'trap-focus' as const, title: 'Title', description: 'Description' } }],
    ['without modal', { props: { ...props, modal: false, title: 'Title', description: 'Description' } }],
    ['without close', { props: { ...props, close: false, title: 'Title', description: 'Description' } }],
    ['with close', { props: { ...props, close: { color: 'primary' as const, variant: 'solid' as const, label: 'Dismiss' } } }],
    ['with closeIcon', { props: { ...props, closeIcon: 'i-lucide-trash' } }],
    ['with content', { props: { ...props, content: { keepMounted: true }, title: 'Title' } }],
    ['with content inline', { props: { ...props, modal: 'trap-focus' as const, backdrop: true, content: { inline: true }, title: 'Title' } }],
    ['with trigger', { props: { ...props, trigger: { shortcut: 'mod+j', disabled: true } }, slots: { default: () => h('button', 'Open') } }],
    ['with presentation sheet', { props: { ...props, presentation: 'sheet' as const, title: 'Title' } }],
    ['with class', { props: { ...props, class: 'bg-soft' } }],
    ['with ui', { props: { ...props, ui: { close: 'end-2' } } }],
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
    const wrapper = await mountSuspended(Dialog, {
      props: {
        open: true,
        title: 'Dialog Title',
        description: 'This is a dialog description'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('data-slot', () => {
    it('follows the UI SDK parts, with our own elements under the dialog namespace', async () => {
      const wrapper = await mountSuspended(Dialog, {
        props: { open: true, title: 'Title', description: 'Description' },
        slots: { default: () => h('button', 'Open'), body: () => 'Body', footer: () => 'Footer' }
      })

      const slots = wrapper.findAll('[data-slot]').map(el => el.attributes('data-slot'))

      // The close is a `UButton`, which takes the `data-slot` of the part
      expect(slots).toEqual(['dialog-trigger', 'dialog-backdrop', 'dialog-content', 'dialog-header', 'dialog-wrapper', 'dialog-title', 'dialog-description', 'dialog-actions', 'dialog-close', 'button-leading-icon', 'dialog-body', 'dialog-footer'])
    })
  })

  describe('attributes', () => {
    it('puts `class` on the trigger when there is one', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, class: 'w-48' }, slots: { default: () => h('button', 'Open') } })

      expect(wrapper.find('[data-slot="dialog-trigger"]').classes()).toContain('w-48')
      expect(wrapper.find('[data-slot="dialog-content"]').classes()).not.toContain('w-48')
    })

    it('puts `class` on the content without a trigger', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, class: 'w-48' } })

      expect(wrapper.find('[data-slot="dialog-content"]').classes()).toContain('w-48')
    })

    it('puts the other attributes on the content', async () => {
      const wrapper = await mountSuspended(Dialog, {
        props: { open: true },
        attrs: { 'id': 'settings', 'aria-label': 'Settings', 'data-agent-confirm': '' },
        slots: { default: () => h('button', 'Open') }
      })

      const content = wrapper.find('[data-slot="dialog-content"]')
      expect(content.attributes('id')).toBe('settings')
      expect(content.attributes('aria-label')).toBe('Settings')
      expect(content.attributes('data-agent-confirm')).toBe('')
      expect(wrapper.find('[data-slot="dialog-trigger"]').attributes('aria-label')).toBeUndefined()
    })

    it('names the dialog by its title and describes it by its description', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, title: 'Title', description: 'Description' } })

      const content = wrapper.find('[data-slot="dialog-content"]')
      expect(wrapper.find(`#${content.attributes('aria-labelledby')}`).text()).toBe('Title')
      expect(wrapper.find(`#${content.attributes('aria-describedby')}`).text()).toBe('Description')
    })

    it('renders the title as a level 2 heading by default', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, title: 'Title' } })

      expect(wrapper.find('[data-slot="dialog-title"]').element.tagName).toBe('H2')
    })

    it.each([['props', {}], ['content slot', { content: () => 'Content' }]])('renders the title as the `as.title` element and still names the dialog (%s)', async (_name, slots) => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, title: 'Title', as: { title: 'h3' } }, slots })

      const title = wrapper.find('[data-slot="dialog-title"]')
      expect(title.element.tagName).toBe('H3')
      expect(title.text()).toBe('Title')
      expect(wrapper.find('[data-slot="dialog-content"]').attributes('aria-labelledby')).toBe(title.attributes('id'))
    })

    it('follows the `as.title` element when it changes', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, title: 'Title', as: { title: 'h3' } } })

      await wrapper.setProps({ as: { title: 'h4' } })

      const title = wrapper.find('[data-slot="dialog-title"]')
      expect(title.element.tagName).toBe('H4')
      expect(wrapper.find('[data-slot="dialog-content"]').attributes('aria-labelledby')).toBe(title.attributes('id'))
    })

    it('keeps the `h2` for an element that runs or loads code', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, title: 'Title', as: { title: 'script' as any } } })

      expect(wrapper.find('[data-slot="dialog-title"]').element.tagName).toBe('H2')
    })

    it('renders the description as the `as.description` element and still describes the dialog', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, title: 'Title', description: 'Description', as: { description: 'div' } } })

      const description = wrapper.find('[data-slot="dialog-description"]')
      expect(description.element.tagName).toBe('DIV')
      expect(wrapper.find('[data-slot="dialog-content"]').attributes('aria-describedby')).toBe(description.attributes('id'))
    })

    it('keeps the title and description for assistive technology with the content slot', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, title: 'Title', description: 'Description' }, slots: { content: () => 'Content' } })

      expect(wrapper.find('[data-slot="dialog-title"]').classes()).toContain('sr-only')
      expect(wrapper.find('[data-slot="dialog-description"]').classes()).toContain('sr-only')
      expect(wrapper.find('[data-slot="dialog-header"]').exists()).toBe(false)
    })
  })

  describe('backdrop', () => {
    it('renders for a modal dialog by default', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true } })

      expect(wrapper.find('[data-slot="dialog-backdrop"]').exists()).toBe(true)
    })

    it.each([['trap-focus' as const], [false]])('does not render with modal %s by default', async (modal) => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, modal } })

      expect(wrapper.find('[data-slot="dialog-backdrop"]').exists()).toBe(false)
    })

    it('renders when asked for, whatever the modal', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, modal: 'trap-focus', backdrop: true } })

      expect(wrapper.find('[data-slot="dialog-backdrop"]').exists()).toBe(true)
    })

    it('does not render with backdrop false', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, backdrop: false } })

      expect(wrapper.find('[data-slot="dialog-backdrop"]').exists()).toBe(false)
    })
  })

  describe('scrollable', () => {
    it('puts the content in a viewport that scrolls over the page', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, scrollable: true, title: 'Title' } })

      const viewport = wrapper.find('[data-slot="dialog-viewport"]')
      expect(viewport.exists()).toBe(true)
      expect(viewport.find('[data-slot="dialog-content"]').attributes()).toHaveProperty('data-viewport')
      expect(viewport.classes()).toContain('data-[presentation=dialog]:overflow-y-auto')
    })

    it.each([
      ['without scrollable', {}],
      ['with fullscreen', { scrollable: true, fullscreen: true }]
    ])('renders no viewport %s', async (_, extra) => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, title: 'Title', ...extra } })

      expect(wrapper.find('[data-slot="dialog-viewport"]').exists()).toBe(false)
      expect(wrapper.find('[data-slot="dialog-content"]').attributes()).not.toHaveProperty('data-viewport')
    })

    it('keeps the viewport mounted with content.keepMounted', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: false, scrollable: true, content: { keepMounted: true }, title: 'Title' } })

      const viewport = wrapper.find('[data-slot="dialog-viewport"]')
      expect(viewport.exists()).toBe(true)
      expect(viewport.attributes()).toHaveProperty('data-closed')
    })

    it('takes the ui.viewport classes', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, scrollable: true, ui: { viewport: 'bg-tint' } } })

      expect(wrapper.find('[data-slot="dialog-viewport"]').classes()).toContain('bg-tint')
    })
  })

  describe('trigger', () => {
    it('binds to the element of the default slot', async () => {
      const wrapper = await mountSuspended(Dialog, { slots: { default: () => h('a', { href: '#' }, 'Open') } })

      const trigger = wrapper.find('a')
      expect(trigger.attributes('data-slot')).toBe('dialog-trigger')
      expect(trigger.attributes('aria-haspopup')).toBe('dialog')
    })

    it('renders a button around a bare text', async () => {
      const wrapper = await mountSuspended(Dialog, { slots: { default: () => 'Open' } })

      const trigger = wrapper.find('button')
      expect(trigger.attributes('data-slot')).toBe('dialog-trigger')
      expect(trigger.text()).toBe('Open')
    })

    it('passes the `trigger` props to the trigger', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { trigger: { shortcut: 'mod+j' } }, slots: { default: () => h('button', 'Open') } })

      expect(wrapper.find('[data-slot="dialog-trigger"]').attributes('aria-keyshortcuts')).toBeTruthy()
    })

    it('does not open from a disabled trigger', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { trigger: { disabled: true } }, slots: { default: () => h('button', 'Open') } })

      await wrapper.find('[data-slot="dialog-trigger"]').trigger('click')
      await flushPromises()

      expect(wrapper.find('[data-slot="dialog-content"]').exists()).toBe(false)
    })

    it('gives the default slot the open state', async () => {
      const wrapper = await mountSuspended(Dialog, { slots: { default: ({ open }: { open: boolean }) => h('button', open ? 'Opened' : 'Closed') } })

      expect(wrapper.find('button').text()).toBe('Closed')
      await wrapper.find('button').trigger('click')
      await flushPromises()
      expect(wrapper.find('[data-slot="dialog-trigger"]').text()).toBe('Opened')
    })
  })

  describe('emits', () => {
    it('opens from the trigger with its reason', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { title: 'Title' }, slots: { default: () => h('button', 'Open') } })

      expect(wrapper.find('[data-slot="dialog-content"]').exists()).toBe(false)

      await wrapper.find('[data-slot="dialog-trigger"]').trigger('click')
      await flushPromises()

      expect(wrapper.find('[data-slot="dialog-content"]').exists()).toBe(true)
      expect(wrapper.emitted('update:open')).toEqual([[true]])
      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string }]
      expect(open).toBe(true)
      expect(details.reason).toBe('trigger-press')
    })

    it('closes from the close button with its reason', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { defaultOpen: true, title: 'Title' } })

      await wrapper.find('button[aria-label="Close"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toEqual([[false]])
      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string }]
      expect(open).toBe(false)
      expect(details.reason).toBe('close-press')
    })

    it('does not update when the change is canceled', async () => {
      const wrapper = await mountSuspended(Dialog, {
        props: { 'title': 'Title', 'onOpenChange': (_open: boolean, details: { cancel: () => void }) => details.cancel(), 'onUpdate:open': () => {} },
        slots: { default: () => h('button', 'Open') }
      })

      await wrapper.find('[data-slot="dialog-trigger"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('openChange')).toHaveLength(1)
      expect(wrapper.emitted('update:open')).toBeUndefined()
      expect(wrapper.find('[data-slot="dialog-content"]').exists()).toBe(false)
    })
  })

  describe('close', () => {
    it('closes from the `close` function of the slots', async () => {
      const wrapper = await mountSuspended(Dialog, {
        props: { defaultOpen: true, title: 'Title' },
        slots: { footer: ({ close }: { close: () => void }) => h('button', { id: 'done', onClick: close }, 'Done') }
      })

      await wrapper.find('#done').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toEqual([[false]])
    })

    it('reports a string passed to `close` as the return value', async () => {
      const wrapper = await mountSuspended(Dialog, {
        props: { defaultOpen: true, title: 'Title' },
        slots: { footer: ({ close }: { close: (value?: unknown) => void }) => [h('button', { id: 'decline', onClick: close }, 'Decline'), h('button', { id: 'accept', onClick: () => close('accept') }, 'Accept')] }
      })

      await wrapper.find('#accept').trigger('click')
      await flushPromises()

      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string, returnValue?: string }]
      expect(open).toBe(false)
      expect(details.reason).toBe('close-press')
      expect(details.returnValue).toBe('accept')
    })

    it('does not report the click event as the return value', async () => {
      const wrapper = await mountSuspended(Dialog, {
        props: { defaultOpen: true, title: 'Title' },
        slots: { footer: ({ close }: { close: (value?: unknown) => void }) => h('button', { id: 'decline', onClick: close }, 'Decline') }
      })

      await wrapper.find('#decline').trigger('click')
      await flushPromises()

      const [, details] = wrapper.emitted('openChange')![0] as [boolean, { returnValue?: string }]
      expect(details.returnValue).toBeUndefined()
    })

    it('binds the close to the element of the close slot', async () => {
      const wrapper = await mountSuspended(Dialog, {
        props: { defaultOpen: true, title: 'Title' },
        slots: { close: () => h('button', { id: 'custom' }, 'Custom') }
      })

      expect(wrapper.find('#custom').attributes('data-slot')).toBe('dialog-close')

      await wrapper.find('#custom').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toEqual([[false]])
    })

    it('passes the `close` props to the button', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, close: { label: 'Dismiss', variant: 'link' as const } } })

      const close = wrapper.find('[data-slot="dialog-actions"] button')
      expect(close.text()).toBe('Dismiss')
      expect(close.classes()).toContain('text-accent-muted')
    })

    it('keeps the dialog open and the close button pending while the `close` `onClick` runs', async () => {
      let resolve!: () => void
      const onClick = () => new Promise<void>((done) => {
        resolve = done
      })
      const wrapper = await mountSuspended(Dialog, { props: { defaultOpen: true, title: 'Title', close: { onClick } } })

      await wrapper.find('[data-slot="dialog-close"]').trigger('click')
      await flushPromises()

      const close = wrapper.find('[data-slot="dialog-close"]')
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
      const wrapper = await mountSuspended(Dialog, {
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
      const wrapper = await mountSuspended(Dialog, {
        props: { open: true },
        slots: {
          title: ({ state }: Pick<DialogSlotProps, 'state'>) => `${state.open} ${state.presentation}`,
          body: ({ state }: DialogSlotProps) => `${state.modal} ${state.nested}`
        }
      })

      expect(wrapper.find('[data-slot="dialog-title"]').text()).toBe('true dialog')
      expect(wrapper.find('[data-slot="dialog-body"]').text()).toBe('true false')
    })

    it('exposes its controller, which opens with a payload the slots read', async () => {
      const wrapper = await mountSuspended(Dialog, {
        slots: { title: ({ state }: Pick<DialogSlotProps, 'state'>) => `Remind ${(state.payload as { name: string } | undefined)?.name}` }
      })

      const result = (wrapper.vm as any).controller.open({ payload: { name: 'Acme' } })
      await flushPromises()

      expect(wrapper.find('[data-slot="dialog-title"]').text()).toBe('Remind Acme')
      expect((wrapper.vm as any).controller.isOpen()).toBe(true)

      ;(wrapper.vm as any).controller.close({ returnValue: 'send' })
      await flushPromises()

      expect((await result).returnValue).toBe('send')
    })

    it('takes a controller', async () => {
      const { createDialogController } = await import('@ui-sdk/vue/dialog')
      const controller = createDialogController<{ name: string }>()
      // `mountSuspended` can't infer the payload the component is generic over
      const wrapper = await mountSuspended(Dialog, { props: { controller: controller as any, title: 'Title' } })

      controller.open({ payload: { name: 'Acme' } })
      await flushPromises()

      expect(wrapper.find('[data-slot="dialog-content"]').exists()).toBe(true)
      expect(controller.getPayload()).toEqual({ name: 'Acme' })
    })

    it('keeps the dialog in its frame with `content.inline`', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, modal: 'trap-focus', backdrop: true, content: { inline: true } } })

      expect(wrapper.find('[data-slot="dialog-content"]').classes()).toContain('absolute')
      expect(wrapper.find('[data-slot="dialog-backdrop"]').classes()).toContain('absolute')
    })
  })

  describe('SSR', () => {
    const TITLE = 'SSR Dialog Content'

    async function renderSSR(props: Record<string, any>) {
      return await renderToString(createSSRApp(() => h(Dialog as any, props)))
    }

    it('renders an open dialog on the server', async () => {
      expect(await renderSSR({ open: true, title: TITLE })).toContain(TITLE)
    })

    it('does not render a closed dialog on the server by default', async () => {
      expect(await renderSSR({ title: TITLE })).not.toContain(TITLE)
    })

    it('keeps a closed dialog in the SSR output with `content.keepMounted` (SEO)', async () => {
      const html = await renderSSR({ title: TITLE, content: { keepMounted: true } })

      expect(html).toContain(TITLE)
      expect(html).toContain('hidden')
    })
  })
})
