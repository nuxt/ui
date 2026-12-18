import type { Component } from 'vue'
import { defineComponent, h, nextTick } from 'vue'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import Tooltip from '../../src/runtime/components/Tooltip.vue'
import Checkbox from '../../src/runtime/components/Checkbox.vue'
import Switch from '../../src/runtime/components/Switch.vue'
import Button from '../../src/runtime/components/Button.vue'

describe('Tooltip', () => {
  const props = { text: 'Tooltip', open: true }

  renderEach(Tooltip, [
    // Props
    ['with text', { props }],
    ['with arrow', { props: { ...props, arrow: true } }],
    ['with kbds', { props: { ...props, kbds: ['mod', 'K'] } }],
    ['with class', { props: { ...props, class: 'text-sm' } }],
    ['with ui', { props: { ...props, ui: { content: 'text-sm' } } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with content slot', { props, slots: { content: () => 'Content slot' } }]
  ])

  it('labels the trigger with the text and gives it the kbds as shortcut', async () => {
    const wrapper = await mountSuspended(Tooltip, {
      props: { ...props, kbds: ['mod', 'K'] },
      slots: { default: () => h('button', { type: 'button' }) }
    })

    const trigger = wrapper.find('button')
    expect(trigger.attributes('aria-keyshortcuts')).toBeTruthy()
    expect(wrapper.find('[role="tooltip"] [data-slot="tooltip-text"]').text()).toBe('Tooltip')
  })

  it.each([
    ['Checkbox', Checkbox],
    ['Switch', Switch]
  ])('opens when hovering the %s label', async (_name, component) => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Tooltip, { text: 'Help', delay: 0 }, {
        default: () => h(component as Component, { label: 'Accept terms' })
      })
    }), { attachTo: document.body })

    await wrapper.find('[data-slot="field-label"]').trigger('pointermove', { pointerType: 'mouse' })

    await vi.waitFor(() => expect(wrapper.find('[role="tooltip"]').exists()).toBe(true))
    wrapper.unmount()
  })

  it('keeps the trigger\'s own description next to the tooltip\'s', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Tooltip, { ...props, 'aria-describedby': 'caller' }, {
        default: () => h(Button, { 'label': 'Save', 'aria-describedby': 'own' })
      })
    }))

    const tooltip = wrapper.find('[role="tooltip"]').attributes('id')
    expect(tooltip).toBeTruthy()
    expect(wrapper.find('button').attributes('aria-describedby')).toBe(`own caller ${tooltip}`)
  })

  it('shows a shortcut string and gives it to the trigger', async () => {
    const wrapper = await mountSuspended(Tooltip, {
      props: { text: 'Save', shortcut: 'mod+s', open: true },
      slots: { default: () => h('button', { type: 'button' }, 'Save') }
    })

    expect(wrapper.find('button').attributes('aria-keyshortcuts')).toBeTruthy()
    expect(wrapper.find('[data-slot="tooltip-shortcut"]').text()).not.toBe('')
  })

  it('renders a shared tooltip with the payload of the trigger that opened it', async () => {
    const { createTooltipController, TooltipTrigger } = await import('@ui-sdk/vue/tooltip')
    const controller = createTooltipController()
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => [
        h(TooltipTrigger, { 'controller': controller, 'payload': 'Bold', 'aria-label': 'Bold' }),
        h(Tooltip, { controller }, { content: ({ state }: { state: { payload?: unknown } }) => String(state.payload ?? '') })
      ]
    }))

    controller.open({ payload: 'Bold' })
    await nextTick()

    expect(wrapper.find('[role="tooltip"]').text()).toBe('Bold')
  })

  it('opens on the top side by default', async () => {
    const wrapper = await mountSuspended(Tooltip, {
      props,
      slots: { default: () => h('button', { type: 'button' }, 'Save') },
      attachTo: document.body
    })

    await vi.waitFor(() => expect(wrapper.find('[role="tooltip"]').attributes('data-side')).toBe('top'))
    wrapper.unmount()
  })

  it('exposes its controller', async () => {
    const wrapper = await mountSuspended(Tooltip, {
      props: { text: 'Save' },
      slots: { default: () => h('button', { type: 'button' }, 'Save') }
    })

    const { controller } = wrapper.vm as unknown as { controller: { open: () => void, isOpen: () => boolean } }
    expect(controller.isOpen()).toBe(false)

    controller.open()
    await nextTick()

    expect(controller.isOpen()).toBe(true)
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([true])
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Tooltip, {
      props: {
        ...props,
        arrow: true,
        kbds: ['mod', 'K']
      },
      slots: { default: () => h('button', { type: 'button' }) }
    })
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
