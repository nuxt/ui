import { describe, it, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import type { Component } from 'vue'
import { defineComponent, h, ref } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { FocusScope } from 'reka-ui'
import SelectMenu from '../../src/runtime/components/SelectMenu.vue'
import theme from '#build/ui/input'
import { renderForm } from '../utils/form'
import { flushPromises, mount } from '@vue/test-utils'
import type { FormInputEvents } from '../../src/module'
import { expectEmitPayloadType } from '../utils/types'

describe('SelectMenu', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any

  const items = [{
    label: 'Backlog',
    value: 'backlog',
    icon: 'i-lucide-circle-help'
  }, {
    label: 'Todo',
    value: 'todo',
    icon: 'i-lucide-circle-plus'
  }, {
    label: 'In Progress',
    value: 'in_progress',
    icon: 'i-lucide-circle-arrow-up'
  }, {
    label: 'Done',
    value: 'done',
    icon: 'i-lucide-circle-check'
  }, {
    label: 'Canceled',
    value: 'canceled',
    icon: 'i-lucide-circle-x'
  }]

  const itemsWithDescription = [...items.map(item => ({ ...item, description: 'Description' }))]

  const props = { open: true, portal: false, items }

  renderEach(SelectMenu, [
    // Props
    ['with items', { props }],
    ['with items with description', { props: { ...props, items: itemsWithDescription } }],
    ['with modelValue', { props: { ...props, modelValue: items[0] } }],
    ['with defaultValue', { props: { ...props, defaultValue: items[0] } }],
    ['with valueKey', { props: { ...props, valueKey: 'label', defaultValue: 'Backlog' } }],
    ['with by', { props: { ...props, by: 'value', defaultValue: items[0] } }],
    ['with labelKey', { props: { ...props, labelKey: 'value' } }],
    ['with descriptionKey', { props: { ...props, descriptionKey: 'description' } }],
    ['with multiple', { props: { ...props, multiple: true } }],
    ['with multiple and modelValue', { props: { ...props, multiple: true, modelValue: [items[0], items[1]] } }],
    ['with id', { props: { ...props, id: 'id' } }],
    ['with name', { props: { ...props, name: 'name' } }],
    ['with placeholder', { props: { ...props, placeholder: 'Search...' } }],
    ['without searchInput', { props: { ...props, searchInput: false } }],
    ['with searchInput placeholder', { props: { ...props, searchInput: { placeholder: 'Filter items...' } } }],
    ['with searchInput icon', { props: { ...props, searchInput: { icon: 'i-lucide-search' } } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with required', { props: { ...props, required: true } }],
    ['with icon', { props: { icon: 'i-lucide-search' } }],
    ['with leading and icon', { props: { leading: true, icon: 'i-lucide-arrow-left' } }],
    ['with leadingIcon', { props: { leadingIcon: 'i-lucide-arrow-left' } }],
    ['with trailing and icon', { props: { trailing: true, icon: 'i-lucide-arrow-right' } }],
    ['with trailingIcon', { props: { trailingIcon: 'i-lucide-arrow-right' } }],
    ['with avatar', { props: { avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with avatar and leadingIcon', { props: { avatar: { src: 'https://github.com/benjamincanac.png' }, leadingIcon: 'i-lucide-arrow-left' } }],
    ['with avatar and trailingIcon', { props: { avatar: { src: 'https://github.com/benjamincanac.png' }, trailingIcon: 'i-lucide-arrow-right' } }],
    ['with loading', { props: { loading: true } }],
    ['with loading and avatar', { props: { loading: true, avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with loading trailing', { props: { loading: true, trailing: true } }],
    ['with loading trailing and avatar', { props: { loading: true, trailing: true, avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with loadingIcon', { props: { loading: true, loadingIcon: 'i-lucide-loader' } }],
    ['with trailingIcon', { props: { ...props, trailingIcon: 'i-lucide-chevron-down' } }],
    ['with selectedIcon', { props: { ...props, selectedIcon: 'i-lucide-check' } }],
    ['with clear', { props: { ...props, clear: true, modelValue: items[0] } }],
    ['with clear and clearIcon', { props: { ...props, clear: true, clearIcon: 'i-lucide-x', modelValue: items[0] } }],
    ['with arrow', { props: { ...props, arrow: true } }],
    ['with virtualize', { props: { ...props, virtualize: true } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { ...props, variant } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { ...props, variant, highlight: true } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { ...props, variant, color: 'neutral' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { ...props, variant, color: 'neutral', highlight: true } }]),
    ['with ariaLabel', { props, attrs: { 'aria-label': 'Aria label' } }],
    ['with class', { props: { ...props, class: 'rounded-full' } }],
    ['with ui', { props: { ...props, ui: { group: 'p-2' } } }],
    // Slots
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { props, slots: { trailing: () => 'Trailing slot' } }],
    ['with item slot', { props, slots: { item: () => 'Item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'Item leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'Item label slot' } }],
    ['with item-description slot', { props: { ...props, items: itemsWithDescription }, slots: { 'item-description': () => 'Item description slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Item trailing slot' } }],
    ['with create-item-label slot', { props: { ...props, searchTerm: 'New value', createItem: true }, slots: { 'create-item-label': () => 'Create item slot' } }]
  ])

  renderEach(
    SelectMenu,
    [
      ['with .trim modifier', { props: { modelModifiers: { trim: true } } }, { input: 'input  ', expected: 'input' }],
      ['with .number modifier', { props: { modelModifiers: { number: true } } }, { input: '42', expected: 42 }],
      ['with .nullable modifier', { props: { modelModifiers: { nullable: true } } }, { input: null, expected: null }],
      ['with .optional modifier', { props: { modelModifiers: { optional: true } } }, { input: undefined, expected: undefined }]
    ],
    '%s works', async (_, options, spec) => {
      const wrapper = mount(SelectMenu, {
        ...options
      })

      const selectMenu = wrapper.findComponent({ name: 'ComboboxRoot' })
      await selectMenu.setValue(spec.input)

      expect(wrapper.emitted()).toMatchObject({ 'update:modelValue': [[spec.expected]] })
    }
  )

  it('with trailing false should not render trailing section', () => {
    const wrapper = mount(SelectMenu, {
      props: {
        ...props,
        trailing: false
      }
    })

    expect(wrapper.find('[data-slot="trailing"]').exists()).toBe(false)
    expect(wrapper.find('[data-slot="trailingIcon"]').exists()).toBe(false)
  })

  describe('unmountOnHide false', () => {
    it('does not pause an outer focus trap while closed', async () => {
      const wrapper = mount(defineComponent({
        components: { FocusScope, SelectMenu },
        setup: () => ({ items, show: ref(false) }),
        template: `
          <div>
            <FocusScope trapped>
              <button id="inside" @click="show = true">Inside</button>
              <SelectMenu v-if="show" :items="items" :portal="false" :unmount-on-hide="false" />
            </FocusScope>
            <button id="outside">Outside</button>
          </div>
        `
      }), { attachTo: document.body })

      await flushPromises()

      // A select menu rendered after the trap is active, like one shown inside an open modal
      await wrapper.find('#inside').trigger('click')
      await flushPromises()

      const inside = wrapper.find('#inside').element as HTMLElement
      inside.focus()
      ;(wrapper.find('#outside').element as HTMLElement).focus()
      await flushPromises()

      expect(document.activeElement).toBe(inside)

      wrapper.unmount()
    })

    it('keeps the content mounted when closed', async () => {
      const wrapper = await mountSuspended(SelectMenu, { props: { items, portal: false, unmountOnHide: false } })

      expect(wrapper.findAll('[data-slot="item"]')).toHaveLength(items.length)
    })

    it('keeps the focus on the trigger when closed before the open focus runs', async () => {
      const wrapper = mount(SelectMenu, { attachTo: document.body, props: { items, portal: false, unmountOnHide: false, autofocusDelay: 50 } })
      const trigger = wrapper.find('[data-slot="base"]')

      await flushPromises()
      await new Promise(resolve => setTimeout(resolve, 60))

      await trigger.trigger('click')
      await wrapper.find('[data-slot="input"] input').trigger('keydown', { key: 'Escape' })
      await new Promise(resolve => setTimeout(resolve, 100))

      expect(document.activeElement).toBe(trigger.element)

      wrapper.unmount()
    })

    it('moves the focus on every open and close', async () => {
      const wrapper = mount(SelectMenu, { attachTo: document.body, props: { items, portal: false, unmountOnHide: false } })
      const trigger = wrapper.find('[data-slot="base"]')

      await flushPromises()
      const input = wrapper.find('[data-slot="input"] input')
      expect(document.activeElement).not.toBe(input.element)

      for (let i = 0; i < 2; i++) {
        await trigger.trigger('click')
        await vi.waitFor(() => expect(document.activeElement).toBe(input.element))

        await input.trigger('keydown', { key: 'Escape' })
        await vi.waitFor(() => expect(document.activeElement).toBe(trigger.element))
      }

      wrapper.unmount()
    })

    it.each([
      ['with search input', {}],
      ['without search input', { searchInput: false }]
    ])('moves the focus when the parent opens it %s', async (_, extraProps) => {
      const wrapper = mount(SelectMenu, { attachTo: document.body, props: { items, portal: false, unmountOnHide: false, open: false, ...extraProps } })

      await flushPromises()

      for (let i = 0; i < 2; i++) {
        await wrapper.setProps({ open: true })
        await vi.waitFor(() => expect(wrapper.find('[data-slot="focusScope"]').element.contains(document.activeElement)).toBe(true))

        await wrapper.setProps({ open: false })
        await flushPromises()
      }

      wrapper.unmount()
    })
  })

  describe('`item` slot prop', () => {
    const triggerSlots = ['leading', 'default', 'trailing'] as const

    function renderTriggerSlots(mountProps: Record<string, any>) {
      const received: Record<string, unknown> = {}

      mount(SelectMenu, {
        props: { items, ...mountProps },
        slots: Object.fromEntries(triggerSlots.map(name => [name, (slotProps: any) => {
          received[name] = slotProps.item
          return ''
        }]))
      })

      return received
    }

    test.each([
      ['with valueKey', { valueKey: 'value', modelValue: 'todo' }, items[1]],
      ['with object modelValue', { modelValue: items[1] }, items[1]],
      ['with by and a copied object', { by: 'value', modelValue: { ...items[1] } }, items[1]],
      ['with object modelValue missing from items', { items: [], modelValue: items[1] }, items[1]],
      ['with valueKey and modelValue missing from items', { items: [], valueKey: 'value', modelValue: 'todo' }, undefined],
      ['without modelValue', {}, undefined],
      ['with multiple and valueKey', { multiple: true, valueKey: 'value', modelValue: ['backlog', 'done'] }, [items[0], items[3]]],
      ['with multiple and no selection', { multiple: true, valueKey: 'value', modelValue: [] }, []]
    ])('%s', (_, mountProps, expected) => {
      expect(renderTriggerSlots(mountProps)).toStrictEqual({ leading: expected, default: expected, trailing: expected })
    })

    test('finds the item inside groups', () => {
      expect(renderTriggerSlots({ items: [[{ label: 'Status', type: 'label' }, ...items.slice(0, 2)], items.slice(2)], valueKey: 'value', modelValue: 'done' }).default).toStrictEqual(items[3])
    })
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(SelectMenu, {
      props: {
        ...props,
        modelValue: items[0]

      }
    })
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('listbox semantics', () => {
    it.each([
      { searchInput: true, multiple: false },
      { searchInput: false, multiple: false },
      { searchInput: true, multiple: true },
      { searchInput: false, multiple: true }
    ])('keeps controls outside the listbox with %j', async (options) => {
      const wrapper = await mountSuspended(SelectMenu, {
        props: { ...props, ...options, placeholder: 'Select a status' },
        slots: { 'content-top': () => h('button', 'Extra action') }
      })

      const listbox = wrapper.get('[role="listbox"]')
      expect(wrapper.findAll('[role="listbox"]')).toHaveLength(1)
      expect(listbox.attributes('id')).toBeTruthy()
      expect(listbox.attributes('aria-multiselectable')).toBe(String(options.multiple))
      expect(listbox.find('input, button').exists()).toBe(false)
      expect(wrapper.get('[data-slot="base"]').attributes('aria-controls')).toBe(listbox.attributes('id'))

      if (options.searchInput) {
        expect(wrapper.get('input').attributes('aria-controls')).toBe(listbox.attributes('id'))
      }

      expect(await axe(wrapper.element)).toHaveNoViolations()
    })

    it('keeps the empty option inside the controlled listbox', async () => {
      const wrapper = await mountSuspended(SelectMenu, {
        attachTo: document.body,
        props: { open: true, portal: false, items: ['Backlog', 'Todo'], placeholder: 'Select a status' }
      })

      try {
        const trigger = wrapper.get('[data-slot="base"]')
        const input = wrapper.get('input')
        const listbox = wrapper.get('[role="listbox"]')
        const listboxId = listbox.attributes('id')
        expect(listboxId).toBeTruthy()
        expect(listbox.findAll('[role="option"]')).toHaveLength(2)

        await input.setValue('zzz')
        await vi.waitFor(() => expect(wrapper.get('[data-slot="empty"]').text()).toBe('No matching data'))

        expect(await axe(wrapper.element)).toHaveNoViolations()
        expect(listbox.get('[role="option"][data-slot="empty"]').attributes('aria-disabled')).toBe('true')
        expect(trigger.attributes('aria-controls')).toBe(listboxId)
        expect(input.attributes('aria-controls')).toBe(listboxId)

        await input.setValue('')
        await vi.waitFor(() => expect(listbox.findAll('[role="option"]')).toHaveLength(2))
        expect(listbox.find('[data-slot="empty"]').exists()).toBe(false)
        expect(input.attributes('aria-controls')).toBe(listboxId)
      } finally {
        wrapper.unmount()
      }
    })

    it('keeps the empty option inside the controlled virtualized listbox', async () => {
      const wrapper = await mountSuspended(SelectMenu, {
        attachTo: document.body,
        props: { open: true, portal: false, items: [], virtualize: true, placeholder: 'Select a status' }
      })

      try {
        expect(await axe(wrapper.element)).toHaveNoViolations()

        const listbox = wrapper.get('[role="listbox"]')
        const listboxId = listbox.attributes('id')
        const empty = listbox.get('[role="option"][data-slot="empty"]')
        expect(empty.text()).toBe('No data')
        expect(empty.attributes('aria-disabled')).toBe('true')
        expect(listboxId).toBeTruthy()
        expect(wrapper.get('[data-slot="base"]').attributes('aria-controls')).toBe(listboxId)
        expect(wrapper.get('input').attributes('aria-controls')).toBe(listboxId)
      } finally {
        wrapper.unmount()
      }
    })
  })

  // Reka's `ComboboxTrigger` hard-codes `aria-label="Show popup"`, which would win over the `FormField` label.
  describe('accessible name', () => {
    test('does not inherit the Reka trigger label', () => {
      const wrapper = mount(SelectMenu, { props })

      expect(wrapper.get('[data-slot="base"]').attributes('aria-label')).toBeUndefined()
    })

    test('keeps a caller label', () => {
      const wrapper = mount(SelectMenu, { props, attrs: { 'aria-label': 'Aria label' } })

      expect(wrapper.get('[data-slot="base"]').attributes('aria-label')).toBe('Aria label')
    })

    test('is named by the form field label', async () => {
      const wrapper = await renderForm({
        slotTemplate: `
        <UFormField label="Sort order">
          <USelectMenu :items="['Newest', 'Oldest']" />
        </UFormField>
        `
      })

      const trigger = wrapper.get('[data-slot="base"]')
      expect(trigger.attributes('aria-label')).toBeUndefined()
      expect(wrapper.get('label').attributes('for')).toBe(trigger.attributes('id'))
    })
  })

  describe('emits', () => {
    test('update:modelValue event', async () => {
      const wrapper = mount(SelectMenu, { props: { items: ['Option 1', 'Option 2'] } })
      const input = wrapper.findComponent({ name: 'ComboboxRoot' })
      await input.setValue('Option 1')

      expect(wrapper.emitted()).toMatchObject({ 'update:modelValue': [['Option 1']] })
    })

    test('change event', async () => {
      const wrapper = mount(SelectMenu, { props: { items: ['Option 1', 'Option 2'] } })
      const input = wrapper.findComponent({ name: 'ComboboxRoot' })
      await input.setValue('Option 1')
      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
    })

    test('blur event', async () => {
      const wrapper = mount(SelectMenu, { props: { items: ['Option 1', 'Option 2'] } })
      const input = wrapper.findComponent({ name: 'ComboboxRoot' })
      input.vm.$emit('update:open', false)
      expect(wrapper.emitted()).toMatchObject({ blur: [[{ type: 'blur' }]] })
    })

    test.each([
      ['controlled', { modelValue: 'Option 1' }],
      ['uncontrolled', { defaultValue: 'Option 1' }]
    ])('resets the search term when selecting the current item %s', async (_, model) => {
      const wrapper = mount(SelectMenu, { props: { items: ['Option 1', 'Option 2'], ...model, searchTerm: 'Option', resetSearchTermOnBlur: false, defaultOpen: true, portal: false }, attachTo: document.body })
      await flushPromises()
      await wrapper.find('[role="option"][data-state="checked"]').trigger('click')

      expect(wrapper.emitted('update:searchTerm')).toEqual([['']])
      expect(wrapper.emitted('change')).toBeUndefined()

      wrapper.unmount()
    })

    test('resets the search term when clearing', async () => {
      const wrapper = mount(SelectMenu, { props: { items: ['Option 1', 'Option 2'], modelValue: 'Option 1', clear: true, searchTerm: 'Option', resetSearchTermOnBlur: false } })
      await wrapper.find('[data-slot="trailingClear"]').trigger('click')

      expect(wrapper.emitted('update:searchTerm')).toEqual([['']])
    })

    test.each([
      ['single', false, 'Option 1'],
      ['multiple', true, []]
    ])('resets a controlled search term once when selecting a new item %s', async (_, multiple, initial) => {
      const searchTerms: string[] = []
      const Parent = defineComponent(() => {
        const searchTerm = ref('Option')
        const modelValue = ref<any>(initial)
        return () => h(SelectMenu as Component, {
          'items': ['Option 1', 'Option 2'],
          multiple,
          'modelValue': modelValue.value,
          'onUpdate:modelValue': (value: any) => { modelValue.value = value },
          'searchTerm': searchTerm.value,
          'onUpdate:searchTerm': (value: string) => {
            searchTerms.push(value)
            searchTerm.value = value
          },
          'defaultOpen': true,
          'portal': false
        })
      })
      const wrapper = mount(Parent, { attachTo: document.body })
      await flushPromises()
      await wrapper.findAll('[role="option"]')[1]!.trigger('click')
      await flushPromises()

      expect(searchTerms).toEqual([''])

      wrapper.unmount()
    })
  })

  describe('clear', () => {
    it('does not render the clear button when disabled', () => {
      const wrapper = mount(SelectMenu, { props: { items, modelValue: items[0]!, clear: true, disabled: true } })

      expect(wrapper.find('[data-slot="trailingClear"]').exists()).toBe(false)
    })

    it('renders the clear button when not disabled', () => {
      const wrapper = mount(SelectMenu, { props: { items, modelValue: items[0]!, clear: true } })

      expect(wrapper.find('[data-slot="trailingClear"]').exists()).toBe(true)
    })
  })

  describe('keyboard', () => {
    test.each(['ArrowDown', 'ArrowUp'])('opens the menu on %s', async (key) => {
      const wrapper = mount(SelectMenu, { attachTo: document.body, props: { portal: false, items } })

      await wrapper.find('[data-slot="base"]').trigger('keydown', { key })
      await flushPromises()

      expect(wrapper.emitted('update:open')).toMatchObject([[true]])

      wrapper.unmount()
    })

    test('does not toggle the menu on ArrowDown when already open', async () => {
      const wrapper = mount(SelectMenu, { attachTo: document.body, props: { portal: false, items } })
      const root = wrapper.findComponent({ name: 'ComboboxRoot' })

      await root.vm.$emit('update:open', true)
      await wrapper.find('[data-slot="base"]').trigger('keydown', { key: 'ArrowDown' })
      await flushPromises()

      expect(wrapper.emitted('update:open')).toMatchObject([[true]])

      wrapper.unmount()
    })
  })

  describe('search input', () => {
    test('focuses the search input when the menu opens by default', async () => {
      const wrapper = mount(SelectMenu, { attachTo: document.body, props: { open: true, portal: false, items } })

      await flushPromises()
      // Input.vue's autofocus runs on a macrotask
      await new Promise(resolve => setTimeout(resolve))

      const input = wrapper.find('[data-slot="input"] input')
      expect(document.activeElement).toBe(input.element)

      wrapper.unmount()
    })

    test('does not focus the search input with searchInput autofocus disabled', async () => {
      const wrapper = mount(SelectMenu, { attachTo: document.body, props: { open: true, portal: false, items, searchInput: { autofocus: false } } })

      await flushPromises()
      await new Promise(resolve => setTimeout(resolve))

      const input = wrapper.find('[data-slot="input"] input')
      expect(document.activeElement).not.toBe(input.element)
      expect(wrapper.find('[data-slot="focusScope"]').element.contains(document.activeElement)).toBe(true)

      wrapper.unmount()
    })

    test('navigates the items with the keyboard with searchInput autofocus disabled', async () => {
      const wrapper = mount(SelectMenu, { attachTo: document.body, props: { open: true, portal: false, items, searchInput: { autofocus: false } } })

      await flushPromises()
      await new Promise(resolve => setTimeout(resolve))

      const focusScope = wrapper.find('[data-slot="focusScope"]')
      const options = wrapper.findAll('[role="option"]')
      expect(options[0]!.attributes('data-highlighted')).toBeDefined()

      await focusScope.trigger('keydown', { key: 'ArrowDown' })
      expect(options[1]!.attributes('data-highlighted')).toBeDefined()

      await focusScope.trigger('keydown', { key: 'Enter' })
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')).toMatchObject([[items[1]]])

      wrapper.unmount()
    })
  })

  describe('focus', () => {
    test('keeps the focus moved on select', async () => {
      const input = document.createElement('input')
      document.body.appendChild(input)

      const wrapper = mount(SelectMenu, { attachTo: document.body, props: { 'defaultOpen': true, 'portal': false, items, 'onUpdate:modelValue': () => input.focus() } })

      await flushPromises()
      await new Promise(resolve => setTimeout(resolve))

      await wrapper.findAll('[role="option"]')[1]!.trigger('click')
      await flushPromises()
      await new Promise(resolve => setTimeout(resolve))

      expect(document.activeElement).toBe(input)

      wrapper.unmount()
      input.remove()
    })

    test('stays open when focus moves outside', async () => {
      const button = document.createElement('button')
      document.body.appendChild(button)

      const wrapper = mount(SelectMenu, { attachTo: document.body, props: { defaultOpen: true, portal: false, items } })

      await flushPromises()
      await new Promise(resolve => setTimeout(resolve))

      const input = wrapper.find('[data-slot="input"] input')

      button.focus()
      await flushPromises()
      await new Promise(resolve => setTimeout(resolve))

      expect(wrapper.findAll('[role="option"]').length).toBe(items.length)
      expect(document.activeElement).toBe(input.element)

      wrapper.unmount()
      button.remove()
    })
  })

  describe('create-item', () => {
    // With `create-item`, the create item is always registered so reka-ui's collection
    // never goes from empty to non-empty, leaving the highlight stale when async items load.
    test('re-highlights first item when items change while open', async () => {
      const wrapper = mount(SelectMenu, {
        attachTo: document.body,
        props: {
          open: true,
          portal: false,
          ignoreFilter: true,
          createItem: 'always',
          multiple: true,
          items: []
        }
      })

      const root = wrapper.findComponent({ name: 'ComboboxRoot' })
      // Track open state (the watcher only re-highlights while the menu is open)
      await root.vm.$emit('update:open', true)
      await flushPromises()

      // Set the search term so the create item renders and becomes the only (highlighted) item.
      await wrapper.setProps({ searchTerm: 'a' })
      await flushPromises()

      // Items arrive asynchronously (e.g. fetched from a backend)
      await wrapper.setProps({ items: ['Option 1', 'Option 2'] })
      await flushPromises()

      const highlighted = wrapper.find('[role="option"][data-highlighted]')
      expect(highlighted.exists()).toBe(true)
      expect(highlighted.text()).toContain('Option 1')

      wrapper.unmount()
    })
  })

  describe('it should display correct label', () => {
    test.each([null, undefined, ''])('falsy model value %s should display placeholder', (modelValue) => {
      const wrapper = mount(SelectMenu, {
        props: {
          items,
          modelValue,
          placeholder: 'Select an item'
        }
      })

      expect(wrapper.text()).toBe('Select an item')
    })

    test('with string array and string value', () => {
      const wrapper = mount(SelectMenu, {
        props: {
          items: ['Apple', 'Banana', 'Cherry'],
          modelValue: 'Banana'
        }
      })

      expect(wrapper.text()).toBe('Banana')
    })

    test('with multiple and empty array value should display placeholder', () => {
      const wrapper = mount(SelectMenu, {
        props: {
          items,
          multiple: true,
          modelValue: [],
          placeholder: 'Select items'
        }
      })
      expect(wrapper.text()).toBe('Select items')
    })

    test('with falsy modelValue and options items contain falsy', () => {
      const wrapper = mount(SelectMenu, {
        props: {
          items: [
            {
              label: 'John Doe',
              value: null
            },
            {
              label: 'John Lennon',
              value: 1
            }
          ],
          valueKey: 'value',
          modelValue: null
        }
      })
      expect(wrapper.text()).toBe('John Doe')
    })
  })

  describe('selected items missing from items', () => {
    const users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }, { id: 3, name: 'Carol' }]
    const baseProps = { items: users, valueKey: 'id', labelKey: 'name', ignoreFilter: true } as any

    test('keeps the label with valueKey', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, modelValue: 1 } })
      expect(wrapper.text()).toBe('Alice')

      await wrapper.setProps({ items: [users[1]] })
      expect(wrapper.text()).toBe('Alice')

      await wrapper.setProps({ items: [] })
      expect(wrapper.text()).toBe('Alice')
    })

    test('keeps the labels with multiple', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, multiple: true, modelValue: [1, 2] } })

      await wrapper.setProps({ items: [users[2]] })
      expect(wrapper.text()).toBe('Alice, Bob')

      await wrapper.setProps({ modelValue: [1, 2, 3] })
      expect(wrapper.text()).toBe('Alice, Bob, Carol')

      await wrapper.setProps({ items: [], modelValue: [2, 3] })
      expect(wrapper.text()).toBe('Bob, Carol')
    })

    test('keeps the label with groups', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, items: [[users[0]], [users[1]]], modelValue: 2 } })

      await wrapper.setProps({ items: [[users[0]]] })
      expect(wrapper.text()).toBe('Bob')
    })

    test.each([
      ['string', 'id'],
      ['function', (a: any, b: any) => a.id === b.id]
    ])('keeps the label with by as a %s', async (_, by) => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, valueKey: undefined, by, modelValue: { id: 1 } } })
      expect(wrapper.text()).toBe('Alice')

      await wrapper.setProps({ items: [users[1]] })
      expect(wrapper.text()).toBe('Alice')
    })

    test('keeps the label when by is replaced by an equivalent function', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, valueKey: undefined, by: (a: any, b: any) => a.id === b.id, modelValue: { id: 1 } } })

      await wrapper.setProps({ items: [users[1]] })
      await wrapper.setProps({ by: (a: any, b: any) => a.id === b.id })
      expect(wrapper.text()).toBe('Alice')
    })

    test('keeps the label with valueKey and by', async () => {
      const items = [{ name: 'Alice', ref: { id: 1, rev: 1 } }, { name: 'Bob', ref: { id: 2, rev: 1 } }]
      const wrapper = mount(SelectMenu, { props: { ...baseProps, items, valueKey: 'ref', by: 'id', modelValue: { id: 1, rev: 2 } } })
      expect(wrapper.text()).toBe('Alice')

      await wrapper.setProps({ items: [items[1]] })
      expect(wrapper.text()).toBe('Alice')
    })

    test('keeps the label of an item with a null value', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, items: [{ id: null, name: 'None' }, ...users], modelValue: null } })
      expect(wrapper.text()).toBe('None')

      await wrapper.setProps({ items: users })
      expect(wrapper.text()).toBe('None')
    })

    test('uses the label of the model value over the remembered item', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, valueKey: undefined, by: 'id', modelValue: users[0] } })

      await wrapper.setProps({ items: [users[1]] })
      await wrapper.setProps({ modelValue: { id: 1, name: 'Alicia' } })
      expect(wrapper.text()).toBe('Alicia')
    })

    test('uses the label added in place to the model value', async () => {
      const modelValue = ref<any>({ id: 1 })
      const wrapper = mount(SelectMenu, { props: { ...baseProps, valueKey: undefined, by: 'id', modelValue: modelValue.value } })

      await wrapper.setProps({ items: [users[1]] })
      expect(wrapper.text()).toBe('Alice')

      modelValue.value.name = 'Alicia'
      await flushPromises()
      expect(wrapper.text()).toBe('Alicia')
    })

    test('keeps the label when the value and items change together', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, modelValue: 1 } })

      await wrapper.setProps({ modelValue: 2, items: [] })
      expect(wrapper.text()).toBe('Bob')
    })

    test('keeps the label when uncontrolled', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, defaultValue: 1 } })

      await wrapper.setProps({ items: [users[1]] })
      expect(wrapper.text()).toBe('Alice')

      await wrapper.findComponent({ name: 'ListboxRoot' }).vm.$emit('update:modelValue', 2)
      await wrapper.setProps({ items: [] })
      expect(wrapper.text()).toBe('Bob')
    })

    test('forgets the value when a controlled model is reset', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, modelValue: undefined, placeholder: 'Pick' } })

      await wrapper.findComponent({ name: 'ListboxRoot' }).vm.$emit('update:modelValue', 1)
      await wrapper.setProps({ modelValue: 1 })
      await wrapper.setProps({ items: [] })
      expect(wrapper.text()).toBe('Alice')

      await wrapper.setProps({ modelValue: undefined })
      expect(wrapper.text()).toBe('Pick')
    })

    test('keeps the label of a deselected item selected again', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, modelValue: 1 } })

      await wrapper.setProps({ modelValue: 2 })
      await wrapper.setProps({ items: [users[2]] })
      expect(wrapper.text()).toBe('Bob')

      await wrapper.setProps({ modelValue: 1 })
      expect(wrapper.text()).toBe('Alice')
    })

    test('keeps the label of a deselected item up to date', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, modelValue: 1 } })

      await wrapper.setProps({ modelValue: 2 })
      await wrapper.setProps({ items: [{ id: 1, name: 'Alicia' }, users[1]] })
      await wrapper.setProps({ items: [users[2]] })
      await wrapper.setProps({ modelValue: 1 })
      expect(wrapper.text()).toBe('Alicia')
    })

    test('forgets the items when the keys change', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, modelValue: 1 } })

      await wrapper.setProps({ items: [{ code: 2, name: 'Berlin' }], valueKey: 'code' })
      expect(wrapper.text()).toBe('1')

      await wrapper.setProps({ modelValue: 2 })
      await wrapper.setProps({ items: [] })
      expect(wrapper.text()).toBe('Berlin')
    })

    describe('with a by function that throws on other items', () => {
      const byCode = (a: any, b: any) => a.code.toLowerCase() === b.code.toLowerCase()
      const bySku = (a: any, b: any) => a.sku.toLowerCase() === b.sku.toLowerCase()
      const props = { items: [{ code: 'a', label: 'Apple' }], by: byCode, modelValue: { code: 'a' } } as any

      test('ignores the remembered items when items change', async () => {
        const errorHandler = vi.fn()
        const wrapper = mount(SelectMenu, { props, global: { config: { errorHandler } } })
        expect(wrapper.text()).toBe('Apple')

        await wrapper.setProps({ modelValue: undefined })
        await wrapper.setProps({ items: [{ sku: 'x', label: 'Xylo' }], by: bySku })
        expect(errorHandler).not.toHaveBeenCalled()
      })

      test('ignores the remembered items when displaying the label', async () => {
        const errorHandler = vi.fn()
        const wrapper = mount(SelectMenu, { props, global: { config: { errorHandler } } })

        await wrapper.setProps({ items: [{ sku: 'x', label: 'Xylo' }], by: bySku, modelValue: { sku: 'y', label: 'Yuzu' } })
        expect(errorHandler).not.toHaveBeenCalled()
        expect(wrapper.text()).toBe('Yuzu')
      })
    })

    describe('when selecting resets a custom search', () => {
      // Like a remote search: the picked item is not in the `items` of an empty search term.
      function mountSearch(props: Record<string, any>, onUpdateModelValue?: (value: any) => void) {
        const modelValue = ref<any>(props.modelValue)
        const Parent = defineComponent(() => {
          const searchTerm = ref('Bo')
          return () => h(SelectMenu as Component, {
            ...baseProps,
            ...props,
            ...(onUpdateModelValue ? { 'modelValue': modelValue.value, 'onUpdate:modelValue': onUpdateModelValue } : {}),
            'items': searchTerm.value ? users.filter(user => user.name.includes(searchTerm.value)) : [users[0]],
            'searchTerm': searchTerm.value,
            'onUpdate:searchTerm': (value: string) => { searchTerm.value = value },
            'defaultOpen': true,
            'portal': false
          })
        })

        return { wrapper: mount(Parent, { attachTo: document.body }), modelValue }
      }

      const label = (wrapper: any) => wrapper.find('[data-slot="base"]').text()

      test.each([
        ['with a v-model starting as undefined', true, false],
        ['with a v-model starting as undefined and multiple', true, true],
        ['without v-model', false, false],
        ['without v-model and multiple', false, true]
      ])('keeps the label of the picked item %s', async (_, controlled, multiple) => {
        const { wrapper, modelValue } = mountSearch({ multiple }, controlled ? value => modelValue.value = value : undefined)
        await flushPromises()
        await wrapper.find('[role="option"]').trigger('click')
        await flushPromises()

        expect(label(wrapper)).toBe('Bob')

        wrapper.unmount()
      })

      test('keeps the label when the model value is updated later', async () => {
        const { wrapper, modelValue } = mountSearch({ modelValue: 1 }, () => {})
        await flushPromises()
        await wrapper.find('[role="option"]').trigger('click')
        await flushPromises()
        expect(label(wrapper)).toBe('Alice')

        modelValue.value = 2
        await flushPromises()
        expect(label(wrapper)).toBe('Bob')

        wrapper.unmount()
      })
    })

    test('keeps the label when labelKey changes', async () => {
      const colors = [{ id: 1, en: 'Red', tr: 'Kırmızı' }, { id: 2, en: 'Blue', tr: 'Mavi' }]
      const wrapper = mount(SelectMenu, { props: { ...baseProps, items: colors, labelKey: 'en', modelValue: 1 } })

      await wrapper.setProps({ items: [colors[1]] })
      expect(wrapper.text()).toBe('Red')

      await wrapper.setProps({ labelKey: 'tr' })
      expect(wrapper.text()).toBe('Kırmızı')
    })

    test('keeps the item slot prop', async () => {
      const wrapper = mount(SelectMenu, {
        props: { ...baseProps, modelValue: 1 },
        slots: { default: ({ item }: any) => item?.name ?? 'none' }
      })

      await wrapper.setProps({ items: [] })
      expect(wrapper.text()).toBe('Alice')
    })

    test('prefers the current items', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, modelValue: 1 } })

      await wrapper.setProps({ items: [] })
      await wrapper.setProps({ items: [{ id: 1, name: 'Alicia' }] })
      expect(wrapper.text()).toBe('Alicia')
    })

    test('does not add the selected item to the list', async () => {
      const wrapper = mount(SelectMenu, { props: { ...baseProps, modelValue: 1, open: true, portal: false } })

      await wrapper.setProps({ items: [users[1]] })
      expect(wrapper.findAll('[role="option"]').map(option => option.text())).toEqual(['Bob'])
    })
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[]) {
      const wrapper = await renderForm({
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (state.value !== 'Option 2')
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slotVars: {
          items: ['Option 1', 'Option 2']
        },
        slotTemplate: `
        <UFormField name="value">
          <USelectMenu id="input" v-model="state.value" :items="items" />
        </UFormField>
        `
      })
      const input = wrapper.findComponent({ name: 'ComboboxRoot' })
      return {
        wrapper,
        input
      }
    }

    test('validate on blur works', async () => {
      const { input, wrapper } = await createForm(['blur'])
      input.vm.$emit('update:open', false)
      await flushPromises()

      expect(wrapper.text()).toContain('Error message')

      await input.setValue('Option 2')
      input.vm.$emit('update:open', false)
      await flushPromises()

      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on change works', async () => {
      const { input, wrapper } = await createForm(['change'])

      input.setValue('Option 1')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      input.setValue('Option 2')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('should have the correct types', () => {
      // with object item
      expectEmitPayloadType('update:modelValue', () => SelectMenu({
        items: [{ label: 'foo', value: 'bar' }]
      })).toEqualTypeOf<[{ label: string, value: string }]>()

      // with object item and multiple
      expectEmitPayloadType('update:modelValue', () => SelectMenu({
        items: [{ label: 'foo', value: 1 }],
        multiple: true
      })).toEqualTypeOf<[{ label: string, value: number }[]]>()

      // with object item and valueKey
      expectEmitPayloadType('update:modelValue', () => SelectMenu({
        items: [{ label: 'foo', value: 'bar' }],
        valueKey: 'value'
      })).toEqualTypeOf<[string]>()

      // with object item and multiple and valueKey
      expectEmitPayloadType('update:modelValue', () => SelectMenu({
        items: [{ label: 'foo', value: 1 }],
        multiple: true,
        valueKey: 'value'
      })).toEqualTypeOf<[number[]]>()

      // with object item and object valueKey
      expectEmitPayloadType('update:modelValue', () => SelectMenu({
        items: [{ label: 'foo', value: { id: 1, name: 'bar' } }],
        valueKey: 'value'
      })).toEqualTypeOf<[{ id: number, name: string }]>()

      // with string item
      expectEmitPayloadType('update:modelValue', () => SelectMenu({
        items: ['foo']
      })).toEqualTypeOf<[string]>()

      // with string item and multiple
      expectEmitPayloadType('update:modelValue', () => SelectMenu({
        items: ['foo'],
        multiple: true
      })).toEqualTypeOf<[string[]]>()

      // with groups
      expectEmitPayloadType('update:modelValue', () => SelectMenu({
        items: [['foo']]
      })).toEqualTypeOf<[string]>()

      // with groups and multiple
      expectEmitPayloadType('update:modelValue', () => SelectMenu({
        items: [['foo']],
        multiple: true
      })).toEqualTypeOf<[string[]]>()

      // with groups, multiple and mixed types
      expectEmitPayloadType('update:modelValue', () => SelectMenu({
        items: [['foo', { value: 1 }], [{ value: 'bar' }, 2]],
        multiple: true
      })).toEqualTypeOf<[(string | number | { value: string } | { value: number })[]]>()

      // with groups, multiple, mixed types and valueKey
      expectEmitPayloadType('update:modelValue', () => SelectMenu({
        items: [['foo', { value: 1 }], [{ value: 'bar' }, 2]],
        multiple: true,
        valueKey: 'value'
      })).toEqualTypeOf<[(string | number)[]]>()
    })
  })
})
