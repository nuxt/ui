import { describe, it, expect, vi } from 'vitest'
import { h } from 'vue'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createCollapsibleController } from '@ui-sdk/vue/collapsible'
import ChatReasoning from '../../src/runtime/components/ChatReasoning.vue'
import Collapsible from '../../src/runtime/components/Collapsible.vue'
import { renderEach } from '../component-render'

describe('ChatReasoning', () => {
  const props = {
    text: 'The user is asking about Vue components...'
  }

  renderEach(ChatReasoning, [
    // Props
    ['with text', { props }],
    ['with streaming', { props: { streaming: true } }],
    ['with streaming and autoOpen false', { props: { streaming: true, autoOpen: false } }],
    ['with duration', { props: { ...props, duration: 5 } }],
    ['with icon', { props: { ...props, icon: 'i-lucide-brain' } }],
    ['with defaultOpen', { props: { ...props, defaultOpen: true } }],
    ['with chevron leading', { props: { ...props, chevron: 'leading' } }],
    ['with chevronIcon', { props: { ...props, chevronIcon: 'i-lucide-arrow-down' } }],
    ['with class', { props: { ...props, class: 'my-5' } }],
    ['with ui', { props: { ...props, ui: { body: 'text-muted' } } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Custom reasoning content' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(ChatReasoning, {
      props
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('auto-opens when streaming starts and auto-closes when it ends', async () => {
    const wrapper = await mountSuspended(ChatReasoning, {
      props: { text: 'Thinking...', streaming: false }
    })

    const root = wrapper.find('[data-slot="collapsible"]')
    expect(root.attributes('data-closed')).toBeDefined()

    await wrapper.setProps({ streaming: true })
    expect(root.attributes('data-open')).toBeDefined()

    vi.useFakeTimers()
    await wrapper.setProps({ streaming: false })
    vi.advanceTimersByTime(500)
    vi.useRealTimers()
    await wrapper.vm.$nextTick()
    expect(root.attributes('data-closed')).toBeDefined()
  })

  it('does not auto-open when streaming starts with autoOpen false', async () => {
    const wrapper = await mountSuspended(ChatReasoning, {
      props: { text: 'Thinking...', streaming: false, autoOpen: false }
    })

    const root = wrapper.find('[data-slot="collapsible"]')
    expect(root.attributes('data-closed')).toBeDefined()

    await wrapper.setProps({ streaming: true })
    expect(root.attributes('data-closed')).toBeDefined()
  })

  it('stays open when opened by the user while streaming', async () => {
    const wrapper = await mountSuspended(ChatReasoning, {
      props: { text: 'Thinking...', streaming: true, autoOpen: false }
    })

    const root = wrapper.find('[data-slot="collapsible"]')
    await wrapper.find('[data-slot="collapsible-trigger"]').trigger('click')
    expect(root.attributes('data-open')).toBeDefined()

    vi.useFakeTimers()
    await wrapper.setProps({ streaming: false })
    vi.advanceTimersByTime(500)
    vi.useRealTimers()
    await wrapper.vm.$nextTick()
    expect(root.attributes('data-open')).toBeDefined()
  })

  it('opens through the collapsible when streaming starts', async () => {
    const onOpenChange = vi.fn()
    const onUpdateOpen = vi.fn()
    const wrapper = await mountSuspended(ChatReasoning, {
      props: { 'text': 'Thinking...', 'streaming': false, onOpenChange, 'onUpdate:open': onUpdateOpen }
    })

    await wrapper.setProps({ streaming: true })

    expect(onOpenChange).toHaveBeenCalledWith(true, expect.objectContaining({ reason: 'imperative' }))
    expect(onUpdateOpen).toHaveBeenCalledWith(true)
  })

  it('stays closed when `openChange` is canceled', async () => {
    const wrapper = await mountSuspended(ChatReasoning, {
      props: { ...props, onOpenChange: (_: boolean, details: { cancel: () => void }) => details.cancel() }
    })

    await wrapper.find('[data-slot="collapsible-trigger"]').trigger('click')

    expect(wrapper.find('[data-slot="collapsible"]').attributes('data-closed')).toBeDefined()
    expect(wrapper.find('[data-slot="collapsible-panel"]').attributes('hidden')).toBe('until-found')
  })

  it('keeps the closed panel findable by default', async () => {
    const wrapper = await mountSuspended(ChatReasoning, {
      props
    })

    expect(wrapper.find('[data-slot="collapsible-panel"]').attributes('hidden')).toBe('until-found')
    expect(wrapper.find('[data-slot="collapsible-panel"]').attributes('style') ?? '').not.toContain('display: none')
  })

  it('unmounts the closed panel with `hiddenUntilFound: false`', async () => {
    const wrapper = await mountSuspended(ChatReasoning, {
      props: { ...props, hiddenUntilFound: false }
    })

    expect(wrapper.find('[data-slot="collapsible-panel"]').exists()).toBe(false)
  })

  it('opens and closes from a controller passed in', async () => {
    const controller = createCollapsibleController()
    const wrapper = await mountSuspended(ChatReasoning, { props: { ...props, controller } })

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
    const wrapper = await mountSuspended(ChatReasoning, { props })

    ;(wrapper.vm as unknown as { controller: ReturnType<typeof createCollapsibleController> }).controller.toggle()
    await flushPromises()

    expect(wrapper.find('[data-slot="collapsible-trigger"]').attributes('aria-expanded')).toBe('true')
  })

  it('keeps the closed panel mounted with `keepMounted`', async () => {
    const wrapper = await mountSuspended(ChatReasoning, {
      props: { ...props, keepMounted: true, hiddenUntilFound: false }
    })

    const panel = wrapper.find('[data-slot="collapsible-panel"]')
    expect(panel.exists()).toBe(true)
    expect(panel.attributes('hidden')).toBeDefined()
  })

  it('passes accessibility tests when open', async () => {
    const wrapper = await mountSuspended(ChatReasoning, {
      props: { ...props, defaultOpen: true }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('takes no classes from a Collapsible around it', async () => {
    const alone = await mountSuspended(ChatReasoning, { props: { text: 'Label', defaultOpen: true }, slots: { default: () => 'Content' } })
    const nested = await mountSuspended(Collapsible, {
      props: { defaultOpen: true, ui: { panel: 'outer-panel' } },
      slots: { panel: () => h(ChatReasoning, { text: 'Label', defaultOpen: true }, { default: () => 'Content' }) }
    })

    const inner = nested.findComponent(ChatReasoning)
    for (const slot of ['collapsible-trigger', 'collapsible-panel']) {
      expect(inner.find(`[data-slot="${slot}"]`).classes()).toEqual(alone.find(`[data-slot="${slot}"]`).classes())
    }
  })
})
