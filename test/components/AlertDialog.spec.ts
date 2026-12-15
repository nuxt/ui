import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { renderEach } from '../component-render'
import AlertDialog from '../../src/runtime/components/AlertDialog.vue'
import type { AlertDialogSlotProps } from '../../src/runtime/components/AlertDialog.vue'
import theme from '#build/ui/alert-dialog'

describe('AlertDialog', () => {
  const sizes = Object.keys(theme.variants.size) as any

  const props = { open: true, title: 'Title' }

  renderEach(AlertDialog, [
    // Props
    ['with open', { props }],
    ['with description', { props: { ...props, description: 'Description' } }],
    ['with as', { props: { ...props, as: { title: 'h3' } } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size } }]),
    ['without backdrop', { props: { ...props, backdrop: false } }],
    ['without transition', { props: { ...props, transition: false } }],
    ['without cancel', { props: { ...props, cancel: false } }],
    ['without confirm', { props: { ...props, confirm: false } }],
    ['with cancel', { props: { ...props, cancel: { label: 'Keep', variant: 'ghost' as const } } }],
    ['with confirm', { props: { ...props, confirm: { label: 'Delete', color: 'error' as const } } }],
    ['with content', { props: { ...props, content: { keepMounted: true } } }],
    ['with content inline', { props: { ...props, content: { inline: true } } }],
    ['with trigger', { props: { ...props, trigger: { shortcut: 'mod+j', disabled: true } }, slots: { default: () => h('button', 'Open') } }],
    ['with class', { props: { ...props, class: 'bg-soft' } }],
    ['with ui', { props: { ...props, ui: { footer: 'justify-between' } } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with content slot', { props: { ...props, description: 'Description' }, slots: { content: () => 'Content slot' } }],
    ['with header slot', { props, slots: { header: () => 'Header slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with actions slot', { props, slots: { actions: () => 'Actions slot' } }],
    ['with body slot', { props, slots: { body: () => 'Body slot' } }],
    ['with footer slot', { props, slots: { footer: () => 'Footer slot' } }],
    ['with cancel slot', { props, slots: { cancel: () => 'Cancel slot' } }],
    ['with confirm slot', { props, slots: { confirm: () => 'Confirm slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(AlertDialog, {
      props: { open: true, title: 'Delete this project?', description: 'The project and its files will be deleted.' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('data-slot', () => {
    it('follows the UI SDK parts, with our own elements under the alert-dialog namespace', async () => {
      const wrapper = await mountSuspended(AlertDialog, {
        props: { open: true, title: 'Title', description: 'Description' },
        slots: { default: () => h('button', 'Open'), body: () => 'Body' }
      })

      const slots = wrapper.findAll('[data-slot]').map(el => el.attributes('data-slot'))

      // The answers are a `UButton`, which takes the `data-slot` we give it
      expect(slots).toEqual(['alert-dialog-trigger', 'alert-dialog-backdrop', 'alert-dialog-content', 'alert-dialog-header', 'alert-dialog-wrapper', 'alert-dialog-title', 'alert-dialog-description', 'alert-dialog-body', 'alert-dialog-footer', 'alert-dialog-cancel', 'button-label', 'alert-dialog-confirm', 'button-label'])
    })
  })

  describe('attributes', () => {
    it('is an alertdialog named by its title and described by its description', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { open: true, title: 'Title', description: 'Description' } })

      const content = wrapper.find('[data-slot="alert-dialog-content"]')
      expect(content.attributes('role')).toBe('alertdialog')
      expect(wrapper.find(`#${content.attributes('aria-labelledby')}`).text()).toBe('Title')
      expect(wrapper.find(`#${content.attributes('aria-describedby')}`).text()).toBe('Description')
    })

    it('puts `class` on the trigger when there is one, and on the content without', async () => {
      const withTrigger = await mountSuspended(AlertDialog, { props: { open: true, class: 'w-48' }, slots: { default: () => h('button', 'Open') } })
      expect(withTrigger.find('[data-slot="alert-dialog-trigger"]').classes()).toContain('w-48')
      expect(withTrigger.find('[data-slot="alert-dialog-content"]').classes()).not.toContain('w-48')

      const without = await mountSuspended(AlertDialog, { props: { open: true, class: 'w-48' } })
      expect(without.find('[data-slot="alert-dialog-content"]').classes()).toContain('w-48')
    })

    it('puts the other attributes on the content', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { open: true }, attrs: { id: 'delete' }, slots: { default: () => h('button', 'Open') } })

      expect(wrapper.find('[data-slot="alert-dialog-content"]').attributes('id')).toBe('delete')
    })

    it('renders the title as the `as.title` element and still names the alert dialog', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { open: true, title: 'Title', as: { title: 'h3' } } })

      const title = wrapper.find('[data-slot="alert-dialog-title"]')
      expect(title.element.tagName).toBe('H3')
      expect(wrapper.find('[data-slot="alert-dialog-content"]').attributes('aria-labelledby')).toBe(title.attributes('id'))
    })

    it('keeps the title and description for assistive technology with the content slot', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { open: true, title: 'Title', description: 'Description' }, slots: { content: () => 'Content' } })

      expect(wrapper.find('[data-slot="alert-dialog-title"]').classes()).toContain('sr-only')
      expect(wrapper.find('[data-slot="alert-dialog-description"]').classes()).toContain('sr-only')
      expect(wrapper.find('[data-slot="alert-dialog-footer"]').exists()).toBe(false)
    })
  })

  describe('answers', () => {
    it('renders Cancel then Continue, labelled from the locale', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { open: true, title: 'Title' } })

      const buttons = wrapper.findAll('[data-slot="alert-dialog-footer"] button')
      expect(buttons.map(button => button.text())).toEqual(['Cancel', 'Continue'])
    })

    it('renders a backdrop by default', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { open: true } })

      expect(wrapper.find('[data-slot="alert-dialog-backdrop"]').exists()).toBe(true)
    })

    it('closes from Cancel with no return value', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { defaultOpen: true, title: 'Title' } })

      await wrapper.find('[data-slot="alert-dialog-cancel"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toEqual([[false]])
      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string, returnValue?: string }]
      expect(open).toBe(false)
      expect(details.reason).toBe('close-press')
      expect(details.returnValue).toBeUndefined()
    })

    it('closes from Continue with the return value `confirm`', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { defaultOpen: true, title: 'Title' } })

      await wrapper.find('[data-slot="alert-dialog-confirm"]').trigger('click')
      await flushPromises()

      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string, returnValue?: string }]
      expect(open).toBe(false)
      expect(details.returnValue).toBe('confirm')
    })

    it('passes the `cancel` and `confirm` props to the buttons', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { open: true, cancel: { label: 'Keep' }, confirm: { label: 'Delete', color: 'error' } } })

      expect(wrapper.find('[data-slot="alert-dialog-cancel"]').text()).toBe('Keep')
      const confirm = wrapper.find('[data-slot="alert-dialog-confirm"]')
      expect(confirm.text()).toBe('Delete')
      expect(confirm.classes()).toContain('[--ui-accent:var(--ui-error)]')
    })

    it('keeps the alert dialog open and pending while the confirm `onClick` runs', async () => {
      let resolve!: () => void
      const onClick = () => new Promise<void>((done) => {
        resolve = done
      })
      const wrapper = await mountSuspended(AlertDialog, { props: { defaultOpen: true, title: 'Title', confirm: { label: 'Delete', onClick } } })

      await wrapper.find('[data-slot="alert-dialog-confirm"]').trigger('click')
      await flushPromises()

      const confirm = wrapper.find('[data-slot="alert-dialog-confirm"]')
      expect(confirm.attributes('data-pending')).toBeDefined()
      expect(confirm.attributes('aria-busy')).toBe('true')
      expect(wrapper.emitted('update:open')).toBeUndefined()

      resolve()
      await flushPromises()

      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string, returnValue?: string }]
      expect(open).toBe(false)
      expect(details.reason).toBe('action')
      expect(details.returnValue).toBe('confirm')
    })

    it('stays open when the confirm `onClick` rejects', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { defaultOpen: true, title: 'Title', confirm: { onClick: () => Promise.reject(new Error('Failed')) } } })

      await wrapper.find('[data-slot="alert-dialog-confirm"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toBeUndefined()
      expect(wrapper.find('[data-slot="alert-dialog-content"]').exists()).toBe(true)
    })

    it('gives the confirm and cancel slots the pending state and the error of their button', async () => {
      let reject!: (error: Error) => void
      const onClick = () => new Promise<void>((_, fail) => {
        reject = fail
      })
      const label = (name: string) => ({ state }: { state?: { pending: boolean, error: unknown } }) => h('button', { id: name }, state?.pending ? 'Pending' : state?.error instanceof Error ? state.error.message : name)
      const wrapper = await mountSuspended(AlertDialog, {
        props: { defaultOpen: true, title: 'Title', confirm: { onClick } },
        slots: { cancel: label('cancel'), confirm: label('confirm') }
      })

      await wrapper.find('#confirm').trigger('click')
      await flushPromises()

      expect(wrapper.find('#confirm').text()).toBe('Pending')
      expect(wrapper.find('#cancel').text()).toBe('cancel')

      reject(new Error('Failed'))
      await flushPromises()

      expect(wrapper.find('#confirm').text()).toBe('Failed')
      expect(wrapper.emitted('update:open')).toBeUndefined()
    })

    it('binds the confirm to the element of the confirm slot', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { defaultOpen: true, title: 'Title' }, slots: { confirm: () => h('button', { id: 'custom' }, 'Delete') } })

      await wrapper.find('#custom').trigger('click')
      await flushPromises()

      const [, details] = wrapper.emitted('openChange')![0] as [boolean, { returnValue?: string }]
      expect(details.returnValue).toBe('confirm')
    })

    it('closes from the `close` function of the footer slot with a return value', async () => {
      const wrapper = await mountSuspended(AlertDialog, {
        props: { defaultOpen: true, title: 'Title' },
        slots: { footer: ({ close }: AlertDialogSlotProps) => h('button', { id: 'archive', onClick: () => close('archive') }, 'Archive') }
      })

      expect(wrapper.find('[data-slot="alert-dialog-cancel"]').exists()).toBe(false)

      await wrapper.find('#archive').trigger('click')
      await flushPromises()

      const [, details] = wrapper.emitted('openChange')![0] as [boolean, { returnValue?: string }]
      expect(details.returnValue).toBe('archive')
    })

    it('does not close from a backdrop press', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { defaultOpen: true, title: 'Title' } })

      await wrapper.find('[data-slot="alert-dialog-backdrop"]').trigger('pointerdown')
      await wrapper.find('[data-slot="alert-dialog-backdrop"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:open')).toBeUndefined()
    })
  })

  describe('trigger', () => {
    it('opens from the trigger with its reason', async () => {
      const wrapper = await mountSuspended(AlertDialog, { props: { title: 'Title' }, slots: { default: () => h('button', 'Open') } })

      await wrapper.find('[data-slot="alert-dialog-trigger"]').trigger('click')
      await flushPromises()

      expect(wrapper.find('[data-slot="alert-dialog-content"]').exists()).toBe(true)
      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string }]
      expect(open).toBe(true)
      expect(details.reason).toBe('trigger-press')
    })
  })

  describe('controller', () => {
    it('exposes its controller, which resolves with the answer', async () => {
      const wrapper = await mountSuspended(AlertDialog, {
        slots: { title: ({ state }: Pick<AlertDialogSlotProps, 'state'>) => `Delete ${(state.payload as { name: string } | undefined)?.name}?` }
      })

      const result = (wrapper.vm as any).controller.open({ payload: { name: 'Acme' } })
      await flushPromises()

      expect(wrapper.find('[data-slot="alert-dialog-title"]').text()).toBe('Delete Acme?')

      await wrapper.find('[data-slot="alert-dialog-confirm"]').trigger('click')
      await flushPromises()

      expect((await result).returnValue).toBe('confirm')
    })

    it('answers a `createConfirm` question', async () => {
      const { createConfirm } = await import('@ui-sdk/vue/alert-dialog')
      const confirm = createConfirm<{ name: string }>()
      const wrapper = await mountSuspended(AlertDialog, { props: { controller: confirm.controller as any, title: 'Title' } })

      const yes = confirm({ name: 'Acme' })
      await flushPromises()
      await wrapper.find('[data-slot="alert-dialog-confirm"]').trigger('click')
      await flushPromises()
      expect(await yes).toBe(true)

      const no = confirm({ name: 'Globex' })
      await flushPromises()
      await wrapper.find('[data-slot="alert-dialog-cancel"]').trigger('click')
      await flushPromises()
      expect(await no).toBe(false)
    })
  })

  describe('SSR', () => {
    const TITLE = 'SSR Alert Dialog'

    async function renderSSR(props: Record<string, any>) {
      return await renderToString(createSSRApp(() => h(AlertDialog as any, props)))
    }

    it('renders an open alert dialog on the server', async () => {
      expect(await renderSSR({ open: true, title: TITLE })).toContain(TITLE)
    })

    it('does not render a closed alert dialog on the server', async () => {
      expect(await renderSSR({ title: TITLE })).not.toContain(TITLE)
    })
  })
})
