import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createCollapsibleController } from '@ui-sdk/vue/collapsible'
import { renderEach } from '../component-render'
import Collapsible from '../../src/runtime/components/Collapsible.vue'
import UButton from '../../src/runtime/components/Button.vue'

describe('Collapsible', () => {
  const props = { open: true }

  renderEach(Collapsible, [
    // Props
    ['with open', { props }],
    ['with defaultOpen', { props: { defaultOpen: true } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with as panel', { props: { ...props, as: { panel: 'section' } } }],
    ['with keepMounted', { props: { keepMounted: true }, slots: { panel: () => 'Panel slot' } }],
    ['with hiddenUntilFound', { props: { hiddenUntilFound: true }, slots: { panel: () => 'Panel slot' } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with class', { props: { ...props, class: 'flex flex-col gap-2 w-48' } }],
    ['with ui', { props: { ...props, ui: { panel: 'bg-soft' } } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with panel slot', { props, slots: { panel: () => 'Panel slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Collapsible, {
      props: { open: true },
      slots: { default: () => h(UButton, { label: 'Open' }), panel: () => 'Panel' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  // The trigger is the element of the default slot, bound to UI SDK's trigger
  const WithButton = (props: Record<string, unknown> = {}, attrs: Record<string, unknown> = {}) => defineComponent({
    setup: () => () => h(Collapsible, { ...props, ...attrs }, {
      default: ({ open }: { open: boolean }) => h(UButton, { label: open ? 'Close' : 'Open' }),
      panel: () => h('p', 'Panel')
    })
  })

  describe('trigger', () => {
    it('binds the trigger to the element of the default slot', async () => {
      const wrapper = await mountSuspended(WithButton())
      const trigger = wrapper.find('button')

      expect(trigger.attributes('data-slot')).toBe('collapsible-trigger')
      expect(trigger.attributes('aria-expanded')).toBe('false')
      expect(trigger.classes()).toContain('inline-flex')
      expect(wrapper.findAll('button')).toHaveLength(1)
    })

    it('renders a button for a bare text', async () => {
      const wrapper = await mountSuspended(Collapsible, { slots: { default: () => 'Toggle' } })
      const trigger = wrapper.find('[data-slot="collapsible-trigger"]')

      expect(trigger.element.tagName).toBe('BUTTON')
      expect(trigger.attributes('type')).toBe('button')
      expect(trigger.text()).toBe('Toggle')
    })

    it('renders no trigger without a default slot', async () => {
      const wrapper = await mountSuspended(Collapsible, { props: { open: true }, slots: { panel: () => 'Panel' } })

      expect(wrapper.find('[data-slot="collapsible-trigger"]').exists()).toBe(false)
      expect(wrapper.find('[data-slot="collapsible-panel"]').text()).toBe('Panel')
    })

    it('links the trigger and its panel', async () => {
      const wrapper = await mountSuspended(WithButton({ defaultOpen: true }))
      const trigger = wrapper.find('[data-slot="collapsible-trigger"]')
      const panel = wrapper.find('[data-slot="collapsible-panel"]')

      expect(trigger.attributes('aria-controls')).toBe(panel.attributes('id'))
    })

    it('gives the default slot the open state', async () => {
      const wrapper = await mountSuspended(WithButton())

      expect(wrapper.find('button').text()).toBe('Open')
      await wrapper.find('button').trigger('click')
      await flushPromises()
      expect(wrapper.find('button').text()).toBe('Close')
    })
  })

  describe('open state', () => {
    it('opens and closes on a press', async () => {
      const wrapper = await mountSuspended(WithButton())
      const trigger = wrapper.find('button')

      expect(wrapper.find('[data-slot="collapsible-panel"]').exists()).toBe(false)

      await trigger.trigger('click')
      await flushPromises()
      expect(trigger.attributes('aria-expanded')).toBe('true')
      expect(wrapper.find('[data-slot="collapsible"]').attributes()).toHaveProperty('data-open')
      expect(wrapper.find('[data-slot="collapsible-panel"]').text()).toBe('Panel')

      await trigger.trigger('click')
      await flushPromises()
      expect(trigger.attributes('aria-expanded')).toBe('false')
      expect(wrapper.find('[data-slot="collapsible"]').attributes()).toHaveProperty('data-closed')
    })

    it('reports a change with its reason, then `update:open`', async () => {
      const wrapper = await mountSuspended(Collapsible, { slots: { default: () => h(UButton, { label: 'Open' }) } })

      await wrapper.find('button').trigger('click')
      await flushPromises()

      const [open, details] = wrapper.emitted('openChange')![0] as [boolean, { reason: string }]
      expect(open).toBe(true)
      expect(details.reason).toBe('trigger-press')
      expect(wrapper.emitted('update:open')).toEqual([[true]])
    })

    it('reports once the panel has finished opening', async () => {
      const wrapper = await mountSuspended(Collapsible, { slots: { default: () => h(UButton, { label: 'Open' }) } })

      await wrapper.find('button').trigger('click')
      await flushPromises()
      await new Promise(resolve => setTimeout(resolve, 50))
      await flushPromises()

      expect(wrapper.emitted('openChangeComplete')).toEqual([[true]])
    })

    it('does not open when the change is canceled', async () => {
      const wrapper = await mountSuspended(Collapsible, {
        props: { onOpenChange: (_open: boolean, details: { cancel: () => void }) => details.cancel() },
        slots: { default: () => h(UButton, { label: 'Open' }) }
      })

      await wrapper.find('button').trigger('click')
      await flushPromises()

      expect(wrapper.find('button').attributes('aria-expanded')).toBe('false')
      expect(wrapper.emitted('update:open')).toBeUndefined()
    })

    it('follows a controlled `open`', async () => {
      const wrapper = await mountSuspended(Collapsible, { props: { open: false }, slots: { default: () => h(UButton, { label: 'Open' }) } })

      await wrapper.find('button').trigger('click')
      await flushPromises()
      expect(wrapper.find('button').attributes('aria-expanded')).toBe('false')

      await wrapper.setProps({ open: true })
      await flushPromises()
      expect(wrapper.find('button').attributes('aria-expanded')).toBe('true')
    })

    it('keeps a disabled trigger focusable and closed', async () => {
      const wrapper = await mountSuspended(WithButton({ disabled: true }))
      const trigger = wrapper.find('button')

      expect(trigger.attributes('aria-disabled')).toBe('true')
      expect(trigger.attributes('disabled')).toBeUndefined()

      await trigger.trigger('click')
      await flushPromises()
      expect(trigger.attributes('aria-expanded')).toBe('false')
    })
  })

  describe('controller', () => {
    it('opens, closes and reads the panel from outside', async () => {
      const controller = createCollapsibleController()
      const wrapper = await mountSuspended(Collapsible, { props: { controller }, slots: { default: () => h(UButton, { label: 'Open' }) } })

      controller.open()
      await flushPromises()
      expect(controller.isOpen()).toBe(true)
      expect(wrapper.find('button').attributes('aria-expanded')).toBe('true')
      expect((wrapper.emitted('openChange')![0] as [boolean, { reason: string }])[1].reason).toBe('imperative')

      controller.close()
      await flushPromises()
      expect(controller.isOpen()).toBe(false)
    })

    it('exposes a controller without one passed', async () => {
      const wrapper = await mountSuspended(Collapsible, { slots: { default: () => h(UButton, { label: 'Open' }) } })

      ;(wrapper.vm as unknown as { controller: ReturnType<typeof createCollapsibleController> }).controller.toggle()
      await flushPromises()

      expect(wrapper.find('button').attributes('aria-expanded')).toBe('true')
    })
  })

  describe('panel', () => {
    it('unmounts the closed panel by default', async () => {
      const wrapper = await mountSuspended(Collapsible, { slots: { panel: () => 'Panel' } })

      expect(wrapper.find('[data-slot="collapsible-panel"]').exists()).toBe(false)
    })

    it('keeps the closed panel in the page, hidden, with `keepMounted`', async () => {
      const wrapper = await mountSuspended(Collapsible, { props: { keepMounted: true }, slots: { panel: () => 'Panel' } })
      const panel = wrapper.find('[data-slot="collapsible-panel"]')

      expect(panel.attributes('hidden')).toBeDefined()
      expect(panel.text()).toBe('Panel')
    })

    it('keeps the closed panel findable with `hiddenUntilFound`', async () => {
      const wrapper = await mountSuspended(Collapsible, { props: { hiddenUntilFound: true }, slots: { panel: () => 'Panel' } })

      expect(wrapper.find('[data-slot="collapsible-panel"]').attributes('hidden')).toBe('until-found')
    })

    it('gives the panel slot the open state', async () => {
      const wrapper = await mountSuspended(Collapsible, { props: { open: true, disabled: true }, slots: { panel: ({ open, disabled }: { open: boolean, disabled: boolean }) => `${open} ${disabled}` } })

      expect(wrapper.find('[data-slot="collapsible-panel"]').text()).toBe('true true')
    })
  })

  describe('rendering', () => {
    it('renders the root and the panel as other elements with `as`', async () => {
      const wrapper = await mountSuspended(WithButton({ defaultOpen: true, as: { root: 'section', panel: 'article' } }))

      expect(wrapper.find('[data-slot="collapsible"]').element.tagName).toBe('SECTION')
      expect(wrapper.find('[data-slot="collapsible-panel"]').element.tagName).toBe('ARTICLE')
      expect(wrapper.find('button').attributes('aria-controls')).toBe(wrapper.find('article').attributes('id'))
    })

    it('passes the attributes to the root', async () => {
      const wrapper = await mountSuspended(WithButton({}, { 'id': 'faq', 'aria-label': 'FAQ' }))

      expect(wrapper.find('[data-slot="collapsible"]').attributes('id')).toBe('faq')
      expect(wrapper.find('[data-slot="collapsible"]').attributes('aria-label')).toBe('FAQ')
    })

    it('renders the open panel on the server', async () => {
      const html = await renderToString(createSSRApp({ render: () => h(Collapsible, { defaultOpen: true }, { default: () => h('button', 'Open'), panel: () => 'Panel' }) }))

      expect(html).toContain('aria-expanded="true"')
      expect(html).toContain('Panel')
    })

    it('renders the closed panel findable on the server with `hiddenUntilFound`', async () => {
      const html = await renderToString(createSSRApp({ render: () => h(Collapsible, { hiddenUntilFound: true }, { default: () => h('button', 'Open'), panel: () => 'Panel' }) }))

      expect(html).toContain('hidden="until-found"')
      expect(html).toContain('Panel')
    })
  })
})
