import { describe, it, expect, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createCollapsibleController } from '@ui-sdk/vue/collapsible'
import ChatTool from '../../src/runtime/components/ChatTool.vue'
import Collapsible from '../../src/runtime/components/Collapsible.vue'
import { renderEach } from '../component-render'

describe('ChatTool', () => {
  const props = {
    text: 'Searching components'
  }

  renderEach(ChatTool, [
    // Props
    ['with text', { props }],
    ['with suffix', { props: { ...props, suffix: 'Button' } }],
    ['with streaming', { props: { ...props, streaming: true } }],
    ['with icon', { props: { ...props, icon: 'i-lucide-search' } }],
    ['with loading', { props: { ...props, loading: true } }],
    ['with loading and loadingIcon', { props: { ...props, loading: true, loadingIcon: 'i-lucide-loader' } }],
    ['with error', { props: { ...props, error: true } }],
    ['with error and errorIcon', { props: { ...props, error: true, errorIcon: 'i-lucide-circle-alert' } }],
    ['with variant inline', { props: { ...props, variant: 'inline' } }],
    ['with variant card', { props: { ...props, variant: 'card' } }],
    ['with defaultOpen', { props: { ...props, defaultOpen: true } }],
    ['with chevron leading', { props: { ...props, chevron: 'leading' } }],
    ['with chevron leading and icon', { props: { ...props, chevron: 'leading', icon: 'i-lucide-search' } }],
    ['with chevron leading, icon and content', { props: { ...props, chevron: 'leading', icon: 'i-lucide-search' }, slots: { default: () => 'Tool output content' } }],
    ['with chevronIcon', { props: { ...props, chevronIcon: 'i-lucide-arrow-down' } }],
    ['with class', { props: { ...props, class: 'my-5' } }],
    ['with ui', { props: { ...props, ui: { body: 'text-muted' } } }],
    ['with actions', { props: { ...props, actions: [{ label: 'Approve' }, { label: 'Deny', color: 'neutral' as const, variant: 'soft' as const }] } }],
    ['with actions variant card', { props: { ...props, variant: 'card' as const, actions: [{ label: 'Approve' }, { label: 'Deny' }] } }],
    ['with actions and content', { props: { ...props, actions: [{ label: 'Approve' }, { label: 'Deny' }] }, slots: { default: () => 'Tool output content' } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Tool output content' } }],
    ['with actions slot', { props, slots: { actions: () => 'Custom actions' } }]
  ])

  it('auto-opens when actions and content are present', async () => {
    const wrapper = await mountSuspended(ChatTool, {
      props: { ...props, actions: [{ label: 'Approve' }] },
      slots: { default: () => 'Tool output content' }
    })

    expect(wrapper.find('[data-slot="collapsible"]').attributes('data-open')).toBeDefined()
  })

  it('does not auto-open when there is no content', async () => {
    const wrapper = await mountSuspended(ChatTool, {
      props: { ...props, actions: [{ label: 'Approve' }] }
    })

    expect(wrapper.find('[data-slot="collapsible"]').attributes('data-closed')).toBeDefined()
  })

  it('does not auto-open when defaultOpen is explicitly set', async () => {
    const wrapper = await mountSuspended(ChatTool, {
      props: { ...props, actions: [{ label: 'Approve' }], defaultOpen: false },
      slots: { default: () => 'Tool output content' }
    })

    expect(wrapper.find('[data-slot="collapsible"]').attributes('data-closed')).toBeDefined()
  })

  it('calls the action onClick when the action button is clicked', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(ChatTool, {
      props: { ...props, actions: [{ label: 'Approve', onClick }] }
    })

    await wrapper.find('[data-slot="chat-tool-actions"] button').trigger('click')

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not render the actions without actions', async () => {
    const wrapper = await mountSuspended(ChatTool, {
      props
    })

    expect(wrapper.find('[data-slot="chat-tool-actions"]').exists()).toBe(false)
  })

  it('becomes collapsible when a conditional default slot appears', async () => {
    const ready = ref(false)
    const Parent = defineComponent({
      setup() {
        return () => h(ChatTool, { text: 'Searched the web' }, ready.value ? { default: () => 'Output' } : {})
      }
    })

    const wrapper = await mountSuspended(Parent)
    expect(wrapper.find('[data-slot="chat-tool-trailing-icon"]').exists()).toBe(false)

    ready.value = true
    await nextTick()

    expect(wrapper.find('[data-slot="chat-tool-trailing-icon"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="collapsible-trigger"]').attributes('aria-disabled')).toBeUndefined()
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(ChatTool, {
      props
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('opens through the collapsible when actions appear', async () => {
    const actions = ref<{ label: string }[]>([])
    const onOpenChange = vi.fn()
    const Parent = defineComponent({
      setup() {
        return () => h(ChatTool, { ...props, actions: actions.value, onOpenChange }, { default: () => 'Tool output content' })
      }
    })

    const wrapper = await mountSuspended(Parent)
    expect(wrapper.find('[data-slot="collapsible"]').attributes('data-closed')).toBeDefined()

    actions.value = [{ label: 'Approve' }]
    await nextTick()
    await nextTick()

    expect(onOpenChange).toHaveBeenCalledWith(true, expect.objectContaining({ reason: 'imperative' }))
    expect(wrapper.find('[data-slot="collapsible"]').attributes('data-open')).toBeDefined()
  })

  it('opens on a press and emits `openChange` with its reason', async () => {
    const onOpenChange = vi.fn()
    const wrapper = await mountSuspended(ChatTool, {
      props: { ...props, onOpenChange },
      slots: { default: () => 'Tool output content' }
    })

    await wrapper.find('[data-slot="collapsible-trigger"]').trigger('click')

    expect(onOpenChange).toHaveBeenCalledWith(true, expect.objectContaining({ reason: 'trigger-press' }))
    expect(wrapper.find('[data-slot="chat-tool-body"]').text()).toBe('Tool output content')
  })

  it('does not open without content', async () => {
    const wrapper = await mountSuspended(ChatTool, {
      props
    })

    const trigger = wrapper.find('[data-slot="collapsible-trigger"]')
    expect(trigger.attributes('aria-disabled')).toBe('true')

    await trigger.trigger('click')
    expect(wrapper.find('[data-slot="collapsible"]').attributes('data-closed')).toBeDefined()
  })

  it('keeps the closed panel findable by default', async () => {
    const wrapper = await mountSuspended(ChatTool, {
      props,
      slots: { default: () => 'Tool output content' }
    })

    expect(wrapper.find('[data-slot="collapsible-panel"]').attributes('hidden')).toBe('until-found')
    expect(wrapper.find('[data-slot="collapsible-panel"]').attributes('style') ?? '').not.toContain('display: none')
  })

  it('unmounts the closed panel with `hiddenUntilFound: false`', async () => {
    const wrapper = await mountSuspended(ChatTool, {
      props: { ...props, hiddenUntilFound: false },
      slots: { default: () => 'Tool output content' }
    })

    expect(wrapper.find('[data-slot="collapsible-panel"]').exists()).toBe(false)
  })

  it('opens and closes from a controller passed in', async () => {
    const controller = createCollapsibleController()
    const wrapper = await mountSuspended(ChatTool, { props: { ...props, controller }, slots: { default: () => 'Tool output content' } })

    controller.open()
    await flushPromises()
    expect(controller.isOpen()).toBe(true)
    expect(wrapper.find('[data-slot="collapsible-trigger"]').attributes('aria-expanded')).toBe('true')
    expect((wrapper.emitted('openChange')![0] as [boolean, { reason: string }])[1].reason).toBe('imperative')

    controller.close()
    await flushPromises()
    expect(controller.isOpen()).toBe(false)
  })

  it('exposes its controller', async () => {
    const wrapper = await mountSuspended(ChatTool, { props, slots: { default: () => 'Tool output content' } })

    ;(wrapper.vm as unknown as { controller: ReturnType<typeof createCollapsibleController> }).controller.toggle()
    await flushPromises()

    expect(wrapper.find('[data-slot="collapsible-trigger"]').attributes('aria-expanded')).toBe('true')
  })

  it('keeps the closed panel mounted with `keepMounted`', async () => {
    const wrapper = await mountSuspended(ChatTool, {
      props: { ...props, keepMounted: true, hiddenUntilFound: false },
      slots: { default: () => 'Tool output content' }
    })

    const panel = wrapper.find('[data-slot="collapsible-panel"]')
    expect(panel.exists()).toBe(true)
    expect(panel.attributes('hidden')).toBeDefined()
  })

  it('passes accessibility tests when open with actions', async () => {
    const wrapper = await mountSuspended(ChatTool, {
      props: { ...props, variant: 'card', actions: [{ label: 'Approve' }, { label: 'Deny' }] },
      slots: { default: () => 'Tool output content' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('takes no classes from a Collapsible around it', async () => {
    const alone = await mountSuspended(ChatTool, { props: { text: 'Label', defaultOpen: true }, slots: { default: () => 'Content' } })
    const nested = await mountSuspended(Collapsible, {
      props: { defaultOpen: true, ui: { panel: 'outer-panel' } },
      slots: { panel: () => h(ChatTool, { text: 'Label', defaultOpen: true }, { default: () => 'Content' }) }
    })

    const inner = nested.findComponent(ChatTool)
    for (const slot of ['collapsible-trigger', 'collapsible-panel']) {
      expect(inner.find(`[data-slot="${slot}"]`).classes()).toEqual(alone.find(`[data-slot="${slot}"]`).classes())
    }
  })
})
