import { defineComponent, h } from 'vue'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import Toolbar from '../../src/runtime/components/Toolbar.vue'
import type { ToolbarItem } from '../../src/runtime/components/Toolbar.vue'
import UToggleGroup from '../../src/runtime/components/ToggleGroup.vue'
import { createToolbarController } from '../../src/runtime/composables/controllers'

describe('Toolbar', () => {
  const items: ToolbarItem[] = [{
    icon: 'i-lucide-undo',
    tooltip: { text: 'Undo' }
  }, {
    'icon': 'i-lucide-redo',
    'aria-label': 'Redo',
    'disabled': true
  }, {
    type: 'separator'
  }, {
    type: 'group',
    label: 'Formatting',
    items: [{
      'type': 'toggle',
      'value': 'bold',
      'icon': 'i-lucide-bold',
      'aria-label': 'Bold',
      'defaultPressed': true
    }, {
      'type': 'toggle',
      'value': 'italic',
      'icon': 'i-lucide-italic',
      'aria-label': 'Italic'
    }]
  }, {
    type: 'separator'
  }, {
    label: 'Insert',
    trailingIcon: 'i-lucide-chevron-down',
    items: ['Image', 'Table']
  }, {
    label: 'Docs',
    to: 'https://ui.nuxt.com'
  }]

  const props = { 'items': items, 'aria-label': 'Formatting' }

  renderEach(Toolbar, [
    // Props
    ['with items', { props }],
    ['with orientation vertical', { props: { ...props, orientation: 'vertical' } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with color', { props: { ...props, color: 'primary' } }],
    ['with variant', { props: { ...props, variant: 'outline' } }],
    ['with activeColor', { props: { ...props, activeColor: 'neutral' } }],
    ['with activeVariant', { props: { ...props, activeVariant: 'solid' } }],
    ['with size', { props: { ...props, size: 'xl' } }],
    ['with as', { props: { ...props, as: 'nav' } }],
    ['with class', { props: { ...props, class: 'gap-2' } }],
    ['with ui', { props: { ...props, ui: { root: 'gap-2', group: 'gap-1', separator: 'bg-accented' } } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with item slot', { props, slots: { item: () => h('button', { type: 'button' }, 'Item slot') } }]
  ])

  it('keeps one tab stop and moves it with the arrow keys', async () => {
    const wrapper = await mountSuspended(Toolbar, { props, attachTo: document.body })
    const controls = () => wrapper.findAll('[data-slot="toolbar-button"], [data-slot="toggle"], [data-slot="toolbar-link"]')

    expect(controls().filter(control => control.attributes('tabindex') === '0')).toHaveLength(1)

    ;(controls()[0]!.element as HTMLElement).focus()
    await controls()[0]!.trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement?.getAttribute('aria-label')).toBe('Redo')
    await controls()[1]!.trigger('keydown', { key: 'End' })
    expect(document.activeElement?.textContent).toBe('Docs')

    wrapper.unmount()
  })

  it('keeps the custom fields of an item off the element', async () => {
    const wrapper = await mountSuspended(Toolbar, { props: { items: [{ 'label': 'Bold', 'id': 1, 'aria-describedby': 'hint' }, { type: 'toggle', label: 'Italic', id: 2 }] as ToolbarItem<{ id: number }>[] } })

    expect(wrapper.findAll('button').map(button => button.attributes('id'))).toEqual([undefined, undefined])
    expect(wrapper.find('[data-slot="toolbar-button"]').attributes('aria-describedby')).toBe('hint')
  })

  it.each([
    ['an enabled control', {}],
    ['a disabled control', { disabled: true }]
  ])('opens the tooltip of %s', async (_, item) => {
    const wrapper = await mountSuspended(Toolbar, { props: { items: [{ icon: 'i-lucide-redo', tooltip: { text: 'Nothing to redo', delay: 0 }, ...item }] }, attachTo: document.body })

    const button = wrapper.find('[data-slot="toolbar-button"]')
    ;(button.element as HTMLElement).focus()
    await button.trigger('pointerenter', { pointerType: 'mouse' })
    await button.trigger('pointermove', { pointerType: 'mouse' })
    await vi.waitFor(() => expect(wrapper.find('[data-slot="tooltip-content"]').attributes('hidden')).toBeUndefined())

    wrapper.unmount()
  })

  it('names an icon-only control by its tooltip', async () => {
    const wrapper = await mountSuspended(Toolbar, { props })

    expect(wrapper.find('[data-slot="toolbar-button"]').attributes('aria-label')).toBe('Undo')
  })

  it('names a group by its `aria-label` without a `label`', async () => {
    const wrapper = await mountSuspended(Toolbar, { props: { items: [{ 'type': 'group', 'aria-label': 'Format', 'items': [{ label: 'Bold' }] }] } })

    expect(wrapper.find('[data-slot="toolbar-group"]').attributes('aria-label')).toBe('Format')
  })

  it('keeps a disabled control focusable and refuses its click', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(Toolbar, { props: { items: [{ 'aria-label': 'Redo', 'disabled': true, onClick }] } })
    const button = wrapper.find('[data-slot="toolbar-button"]')

    expect(button.attributes('aria-disabled')).toBe('true')
    expect(button.attributes('disabled')).toBeUndefined()
    await button.trigger('click')
    expect(onClick).not.toHaveBeenCalled()
  })

  it('presses a toggle', async () => {
    const onPressedChange = vi.fn()
    const wrapper = await mountSuspended(Toolbar, { props: { items: [{ 'type': 'toggle', 'aria-label': 'Bold', onPressedChange }] } })
    const toggle = wrapper.find('[data-slot="toggle"]')

    expect(toggle.attributes('aria-pressed')).toBe('false')
    await toggle.trigger('click')
    expect(toggle.attributes('aria-pressed')).toBe('true')
    expect(onPressedChange).toHaveBeenCalledWith(true, expect.objectContaining({ reason: 'press' }))
  })

  it('names a group and disables its controls', async () => {
    const wrapper = await mountSuspended(Toolbar, { props: { items: [{ type: 'group', label: 'Formatting', disabled: true, items: [{ 'type': 'toggle', 'aria-label': 'Bold' }] }] } })

    expect(wrapper.find('[data-slot="toolbar-group"]').attributes()).toMatchObject({ 'role': 'group', 'aria-label': 'Formatting' })
    expect(wrapper.find('[data-slot="toggle"]').attributes('aria-disabled')).toBe('true')
  })

  it('opens the menu of an item with items', async () => {
    const wrapper = await mountSuspended(Toolbar, { props: { items: [{ label: 'Insert', items: ['Image', 'Table'] }] }, attachTo: document.body })
    const trigger = wrapper.find('[data-slot="toolbar-button"]')

    expect(trigger.attributes('aria-haspopup')).toBe('menu')
    await trigger.trigger('click')
    await flushPromises()
    expect(document.body.querySelectorAll('[role="menuitem"]')).toHaveLength(2)

    wrapper.unmount()
  })

  it('renders an item with `to` as a link', async () => {
    const wrapper = await mountSuspended(Toolbar, { props: { items: [{ label: 'Docs', to: 'https://ui.nuxt.com' }] } })

    expect(wrapper.find('a[data-slot="toolbar-link"]').attributes('href')).toBe('https://ui.nuxt.com')
  })

  it('takes toggles from its default slot', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Toolbar, { 'items': [{ 'aria-label': 'Undo' }], 'aria-label': 'Formatting' }, () => h(UToggleGroup, { 'items': [{ 'value': 'left', 'aria-label': 'Left' }, { 'value': 'right', 'aria-label': 'Right' }], 'aria-label': 'Alignment' }))
    }))

    // One tab stop for the whole toolbar, the toggles of the group included
    expect(wrapper.findAll('[tabindex="0"]')).toHaveLength(1)
    expect(wrapper.findAll('[data-slot="toggle"]').map(toggle => toggle.attributes('tabindex'))).toEqual(['-1', '-1'])
  })

  it('keeps one tab stop with `as`', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Toolbar, {
        'as': 'nav',
        'aria-label': 'Formatting',
        'items': [{ 'aria-label': 'Undo' }, { 'type': 'toggle', 'aria-label': 'Bold' }, { type: 'group', label: 'Marks', items: [{ 'type': 'toggle', 'aria-label': 'Italic' }] }]
      }, () => h(UToggleGroup, { 'items': [{ 'value': 'left', 'aria-label': 'Left' }], 'aria-label': 'Alignment' }))
    }), { attachTo: document.body })
    const buttons = wrapper.findAll('button')

    expect(wrapper.find('nav[data-slot="toolbar"]').exists()).toBe(true)
    expect(buttons.filter(button => button.attributes('tabindex') !== '-1').map(button => button.attributes('aria-label'))).toEqual(['Undo'])

    ;(buttons[0]!.element as HTMLElement).focus()
    await buttons[0]!.trigger('keydown', { key: 'ArrowRight' })
    expect(document.activeElement?.getAttribute('aria-label')).toBe('Bold')

    wrapper.unmount()
  })

  it('passes the item to a slot and binds what it renders to a toolbar button', async () => {
    const wrapper = await mountSuspended(Toolbar, {
      props: { items: [{ label: 'Undo' }, { label: 'Custom', slot: 'custom' as const }] },
      slots: { custom: ({ item, index }: any) => h('button', { type: 'button' }, `${item.label} ${index}`) }
    })
    const custom = wrapper.findAll('[data-slot="toolbar-button"]')[1]!

    expect(custom.text()).toBe('Custom 1')
    expect(custom.attributes('tabindex')).toBe('-1')
  })

  it('passes the state of its control to a slot', async () => {
    const wrapper = await mountSuspended(Toolbar, {
      props: {
        orientation: 'vertical',
        items: [
          { type: 'group', label: 'Marks', disabled: true, items: [{ label: 'Custom', slot: 'custom' as const }] },
          { type: 'toggle', label: 'Bold', slot: 'bold' as const, defaultPressed: true }
        ]
      },
      slots: {
        custom: ({ disabled, orientation }: any) => h('button', { type: 'button' }, `${disabled} ${orientation}`),
        bold: ({ pressed, orientation }: any) => h('button', { type: 'button' }, `${pressed} ${orientation}`)
      }
    })

    expect(wrapper.findAll('button').map(button => button.text())).toEqual(['true vertical', 'true vertical'])
  })

  it('is focused from a controller', async () => {
    const controller = createToolbarController()
    const wrapper = await mountSuspended(Toolbar, { props: { ...props, controller }, attachTo: document.body })

    controller.focus()
    expect(document.activeElement?.getAttribute('aria-label')).toBe('Undo')
    expect(wrapper.vm.controller).toBe(controller)

    wrapper.unmount()
  })

  it('follows a controller passed after the mount', async () => {
    const wrapper = await mountSuspended(Toolbar, { props, attachTo: document.body })
    const controller = createToolbarController()
    await wrapper.setProps({ controller })
    await flushPromises()

    controller.focus()
    expect(document.activeElement?.getAttribute('aria-label')).toBe('Undo')

    wrapper.unmount()
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Toolbar, { props })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
