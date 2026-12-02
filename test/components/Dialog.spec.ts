import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { renderEach } from '../component-render'
import Dialog from '../../src/runtime/components/Dialog.vue'
import theme from '#build/ui/dialog'

describe('Dialog', () => {
  const sizes = Object.keys(theme.variants.size) as any

  const props = { open: true }

  renderEach(Dialog, [
    // Props
    ['with open', { props }],
    ['with title', { props: { ...props, title: 'Title' } }],
    ['with description', { props: { ...props, title: 'Title', description: 'Description' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size, title: 'Title' } }]),
    ['with fullscreen', { props: { ...props, fullscreen: true, title: 'Title', description: 'Description' } }],
    ['without backdrop', { props: { ...props, backdrop: false, title: 'Title', description: 'Description' } }],
    ['without transition', { props: { ...props, transition: false, title: 'Title', description: 'Description' } }],
    ['with modal trap-focus', { props: { ...props, modal: 'trap-focus' as const, title: 'Title', description: 'Description' } }],
    ['without modal', { props: { ...props, modal: false, title: 'Title', description: 'Description' } }],
    ['without close', { props: { ...props, close: false, title: 'Title', description: 'Description' } }],
    ['with close', { props: { ...props, close: { color: 'primary' as const, variant: 'solid' as const, label: 'Dismiss' } } }],
    ['with closeIcon', { props: { ...props, closeIcon: 'i-lucide-trash' } }],
    ['with content', { props: { ...props, content: { keepMounted: true }, title: 'Title' } }],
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

      // The close is a `UButton`, whose own `data-slot` wins over the part's
      expect(slots).toEqual(['dialog-trigger', 'dialog-backdrop', 'dialog-content', 'dialog-header', 'dialog-wrapper', 'dialog-title', 'dialog-description', 'dialog-actions', 'button', 'button-leading-icon', 'dialog-body', 'dialog-footer'])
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

    it('keeps the title and description for assistive technology with the content slot', async () => {
      const wrapper = await mountSuspended(Dialog, { props: { open: true, title: 'Title', description: 'Description' }, slots: { content: () => 'Content' } })

      expect(wrapper.find('[data-slot="dialog-title"]').classes()).toContain('sr-only')
      expect(wrapper.find('[data-slot="dialog-description"]').classes()).toContain('sr-only')
      expect(wrapper.find('[data-slot="dialog-header"]').exists()).toBe(false)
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
