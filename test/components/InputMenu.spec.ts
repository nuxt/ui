import { describe, it, expect, test, vi } from 'vitest'
import type { Component } from 'vue'
import { defineComponent, h, ref } from 'vue'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { flushPromises, mount } from '@vue/test-utils'
import InputMenu from '../../src/runtime/components/InputMenu.vue'
import { UButton, UFieldGroup } from '#components'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import { expectEmitPayloadType } from '../utils/types'
import theme from '#build/ui/input'

describe('InputMenu', () => {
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

  renderEach(InputMenu, [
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
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with required', { props: { ...props, required: true } }],
    // Autocomplete
    ['with autocomplete mode', { props: { ...props, mode: 'autocomplete' as const } }],
    ['with autocomplete mode and modelValue', { props: { ...props, mode: 'autocomplete' as const, modelValue: 'Backlog' } }],
    ['with autocomplete mode and defaultValue', { props: { ...props, mode: 'autocomplete' as const, defaultValue: 'Backlog' } }],
    ['with autocomplete mode and placeholder', { props: { ...props, mode: 'autocomplete' as const, placeholder: 'Type something...' } }],
    ['with autocomplete mode and content', { props: { ...props, mode: 'autocomplete' as const, content: { hideWhenEmpty: true } } }],
    ['with html autocomplete attribute', { props: { ...props, autocomplete: 'email' } }],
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
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'absolute' } }],
    ['with ui', { props: { ...props, ui: { group: 'p-2' } } }],
    // Slots
    ['with leading slot', { slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { slots: { trailing: () => 'Trailing slot' } }],
    ['with item slot', { props, slots: { item: () => 'Item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'Item leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'Item label slot' } }],
    ['with item-description slot', { props: { ...props, items: itemsWithDescription }, slots: { 'item-description': () => 'Item description slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Item trailing slot' } }],
    ['with create-item-label slot', { props: { ...props, searchTerm: 'New value', createItem: true }, slots: { 'create-item-label': () => 'Create item slot' } }]
  ])

  renderEach(
    InputMenu,
    [
      ['with .trim modifier', { props: { modelModifiers: { trim: true } } }, { input: 'input  ', expected: 'input' }],
      ['with .number modifier', { props: { modelModifiers: { number: true } } }, { input: '42', expected: 42 }],
      ['with .nullable modifier', { props: { modelModifiers: { nullable: true } } }, { input: null, expected: null }],
      ['with .optional modifier', { props: { modelModifiers: { optional: true } } }, { input: undefined, expected: undefined }]
    ],
    '%s works',
    async (_, options, spec) => {
      const wrapper = mount(InputMenu, {
        ...options
      })

      const input = wrapper.findComponent({ name: 'ComboboxRoot' })
      await input.setValue(spec.input)

      expect(wrapper.emitted()).toMatchObject({ 'update:modelValue': [[spec.expected]] })
    }
  )

  it('with trailing false should not render trailing section', () => {
    const wrapper = mount(InputMenu, {
      props: {
        ...props,
        trailing: false
      }
    })

    expect(wrapper.find('[data-slot="trailing"]').exists()).toBe(false)
    expect(wrapper.find('[data-slot="trailingIcon"]').exists()).toBe(false)
  })

  describe('`item` slot prop', () => {
    const triggerSlots = ['leading', 'default', 'trailing'] as const

    function renderTriggerSlots(mountProps: Record<string, any>) {
      const received: Record<string, unknown> = {}

      mount(InputMenu, {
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
      ['with multiple and no selection', { multiple: true, valueKey: 'value', modelValue: [] }, []],
      ['with autocomplete mode', { mode: 'autocomplete', valueKey: 'value', modelValue: 'todo' }, undefined],
      ['with autocomplete mode and multiple', { mode: 'autocomplete', multiple: true, valueKey: 'value', modelValue: 'todo' }, []]
    ])('%s', (_, mountProps, expected) => {
      expect(renderTriggerSlots(mountProps)).toStrictEqual({ leading: expected, default: expected, trailing: expected })
    })

    test('finds the item inside groups', () => {
      expect(renderTriggerSlots({ items: [[{ label: 'Status', type: 'label' }, ...items.slice(0, 2)], items.slice(2)], valueKey: 'value', modelValue: 'done' }).default).toStrictEqual(items[3])
    })
  })

  // `root` and `base` are the same element in `multiple` mode, so the rounding
  // has to come from the element's own position, not from a `group` ancestor.
  it('with multiple rounds its corners inside a FieldGroup', async () => {
    const wrapper = await mountSuspended({
      components: { UFieldGroup, UButton, UInputMenu: InputMenu },
      template: `<UFieldGroup><UButton label="Button" /><UInputMenu multiple /></UFieldGroup>`
    })

    expect(wrapper.get('div[data-slot="base"]').classes()).toContain('not-only:last:rounded-s-none')
  })

  it('with autocomplete mode ignores multiple', () => {
    const autocomplete = mount(InputMenu, { props: { items, mode: 'autocomplete' as const } })
    const withMultiple = mount(InputMenu, { props: { items, mode: 'autocomplete' as const, multiple: true } })

    expect(withMultiple.html()).toBe(autocomplete.html())
  })

  it('keeps the content mounted when closed with unmountOnHide false', async () => {
    const wrapper = await mountSuspended(InputMenu, { props: { items, portal: false, unmountOnHide: false } })

    expect(wrapper.findAll('[data-slot="item"]')).toHaveLength(items.length)
  })

  it('does not select the highlighted item again on enter while closed with unmountOnHide false', async () => {
    const wrapper = mount(InputMenu, { attachTo: document.body, props: { items: ['Option 1', 'Option 2'], portal: false, unmountOnHide: false } })

    await flushPromises()

    const input = wrapper.find('input')
    await input.trigger('keydown', { key: 'ArrowDown' })
    await flushPromises()
    expect(wrapper.find('[data-highlighted]').exists()).toBe(true)

    await input.trigger('keydown', { key: 'Escape' })
    await flushPromises()
    expect(input.attributes('aria-expanded')).toBe('false')

    await input.trigger('keydown', { key: 'Enter' })
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')).toBeUndefined()

    wrapper.unmount()
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(InputMenu, {
      props: {
        items,
        modelValue: items[0],
        placeholder: 'Select an item',
        icon: 'i-lucide-search',
        trailingIcon: 'i-lucide-chevron-down',
        required: true
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('emits', () => {
    test('update:modelValue event', async () => {
      const wrapper = mount(InputMenu, { props: { items: ['Option 1', 'Option 2'] } })
      const input = wrapper.findComponent({ name: 'ComboboxRoot' })
      await input.setValue('Option 1')
      expect(wrapper.emitted()).toMatchObject({ 'update:modelValue': [['Option 1']] })
    })

    test('change event', async () => {
      const wrapper = mount(InputMenu, { props: { items: ['Option 1', 'Option 2'] } })
      const input = wrapper.findComponent({ name: 'ComboboxRoot' })
      await input.setValue('Option 1')
      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
    })

    test('blur event', async () => {
      const wrapper = mount(InputMenu, { props: { items: ['Option 1', 'Option 2'] } })
      const input = wrapper.findComponent({ name: 'ComboboxRoot' })
      await input.vm.$emit('update:open', false)
      expect(wrapper.emitted()).toMatchObject({ blur: [[{ type: 'blur' }]] })
    })

    test('remove-tag event', async () => {
      const wrapper = mount(InputMenu, { props: { modelValue: ['Option 1'], items: ['Option 1', 'Option 2'], multiple: true } })
      const input = wrapper.findComponent({ name: 'TagsInputRoot' })
      await input.vm.$emit('remove-tag', 'Option 1')
      expect(wrapper.emitted()).toMatchObject({ 'remove-tag': [['Option 1']] })
    })

    test('update:modelValue event with autocomplete', async () => {
      const wrapper = mount(InputMenu, { props: { items: ['Option 1', 'Option 2'], mode: 'autocomplete' as const } })
      const input = wrapper.findComponent({ name: 'AutocompleteRoot' })
      await input.setValue('Option 1')
      expect(wrapper.emitted()).toMatchObject({ 'update:modelValue': [['Option 1']] })
    })

    test('change event with autocomplete', async () => {
      const wrapper = mount(InputMenu, { props: { items: ['Option 1', 'Option 2'], mode: 'autocomplete' as const } })
      const input = wrapper.findComponent({ name: 'AutocompleteRoot' })
      await input.setValue('Option 1')
      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
    })

    test('searchTerm syncs when parent updates modelValue in autocomplete mode', async () => {
      const wrapper = mount(InputMenu, { props: { items: ['Option 1', 'Option 2'], mode: 'autocomplete' as const, modelValue: 'Option 1' } })

      await wrapper.setProps({ modelValue: 'Option 2' })

      const emissions = wrapper.emitted('update:searchTerm')
      expect(emissions).toBeTruthy()
      expect(emissions![emissions!.length - 1]).toEqual(['Option 2'])
    })

    test('searchTerm ignores the label when parent updates modelValue', async () => {
      const wrapper = mount(InputMenu, { props: { items: ['Option 1', 'Option 2'], modelValue: 'Option 1' } })
      await flushPromises()

      await wrapper.setProps({ modelValue: 'Option 2' })
      await flushPromises()

      expect(wrapper.emitted('update:searchTerm')?.flat() ?? []).not.toContain('Option 2')
    })

    test('searchTerm ignores the label after selecting without v-model', async () => {
      const wrapper = mount(InputMenu, { props: { items: ['Option 1', 'Option 2'], defaultValue: 'Option 1', resetSearchTermOnBlur: false, defaultOpen: true, portal: false }, attachTo: document.body })
      await flushPromises()

      await wrapper.findAll('[role="option"]')[1]!.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:searchTerm')?.flat() ?? []).not.toContain('Option 2')

      wrapper.unmount()
    })

    test('searchTerm follows typing the selected label in a menu that starts open', async () => {
      const wrapper = mount(InputMenu, { props: { items: ['Option 1', 'Option 2'], modelValue: 'Option 2', defaultOpen: true, portal: false } })
      await flushPromises()

      const input = wrapper.find('input')
      await input.setValue('Option ')
      await input.setValue('Option 2')

      expect(wrapper.emitted('update:searchTerm')?.at(-1)).toEqual(['Option 2'])
    })
  })

  describe('clear', () => {
    it('does not render the clear button when disabled', () => {
      const wrapper = mount(InputMenu, { props: { items, modelValue: items[0]!, clear: true, disabled: true } })

      expect(wrapper.find('[data-slot="trailingClear"]').exists()).toBe(false)
    })

    it('renders the clear button when not disabled', () => {
      const wrapper = mount(InputMenu, { props: { items, modelValue: items[0]!, clear: true } })

      expect(wrapper.find('[data-slot="trailingClear"]').exists()).toBe(true)
    })
  })

  describe('create-item', () => {
    // With `create-item`, the create item is always registered so reka-ui's collection
    // never goes from empty to non-empty, leaving the highlight stale when async items load.
    test('re-highlights first item when items change while open', async () => {
      const wrapper = mount(InputMenu, {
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

      // `searchTerm` is reset on mount, so set it afterwards to render the create item.
      // It becomes the only (highlighted) item, mirroring the autocomplete bug.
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

  describe('multiple', () => {
    // reka-ui's `TagsInputInput` adds the search term as a tag on `Enter`, which renders a chip
    // that is not part of the model since `TagsInputRoot` is controlled by the combobox.
    test('does not add a tag on enter when the search term matches no item', async () => {
      const wrapper = mount(InputMenu, {
        attachTo: document.body,
        props: {
          modelValue: ['Option 1'],
          items: ['Option 1', 'Option 2'],
          multiple: true,
          portal: false
        }
      })

      await flushPromises()

      const input = wrapper.find('input')
      await input.setValue('Option 3')
      await flushPromises()

      await input.trigger('keydown', { key: 'Enter' })
      await flushPromises()

      expect(wrapper.findAll('[data-slot="tagsItem"]')).toHaveLength(1)
      expect(wrapper.emitted('update:modelValue')).toBeFalsy()

      wrapper.unmount()
    })

    test('still selects the highlighted item on enter', async () => {
      const wrapper = mount(InputMenu, {
        attachTo: document.body,
        props: {
          modelValue: ['Option 1'],
          items: ['Option 1', 'Option 2'],
          multiple: true,
          portal: false
        }
      })

      await flushPromises()

      const input = wrapper.find('input')
      await input.setValue('Option 2')
      await flushPromises()

      await input.trigger('keydown', { key: 'Enter' })
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toMatchObject([[['Option 1', 'Option 2']]])

      wrapper.unmount()
    })
  })

  describe('it should display correct label', () => {
    test.each([null, undefined, ''])('falsy model value %s should display placeholder', (modelValue) => {
      const wrapper = mount(InputMenu, {
        props: {
          items,
          modelValue,
          placeholder: 'Select an item'
        }
      })

      expect(wrapper.find('input').attributes('placeholder')).toBe('Select an item')
    })

    test('with string array and string value', () => {
      const wrapper = mount(InputMenu, {
        props: {
          items: ['Apple', 'Banana', 'Cherry'],
          modelValue: 'Banana'
        }
      })

      expect(wrapper.find('input').element.value).toBe('Banana')
    })

    test('with multiple and empty array value should display placeholder', () => {
      const wrapper = mount(InputMenu, {
        props: {
          items,
          multiple: true,
          modelValue: [],
          placeholder: 'Select items'
        }
      })
      expect(wrapper.find('input').attributes('placeholder')).toBe('Select items')
    })

    test('with falsy modelValue and options items contain falsy', async () => {
      const wrapper = mount(InputMenu, {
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
      expect(wrapper.find('input').element.value).toBe('John Doe')
    })
  })

  describe('selected items missing from items', () => {
    const users = [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }, { id: 3, name: 'Carol' }]
    const baseProps = { items: users, valueKey: 'id', labelKey: 'name', ignoreFilter: true } as any
    const tags = (wrapper: any) => wrapper.findAll('[data-slot="tagsItemText"]').map((tag: any) => tag.text())

    test('keeps the tag labels with multiple', async () => {
      const wrapper = mount(InputMenu, { props: { ...baseProps, multiple: true, modelValue: [1, 2] } })
      expect(tags(wrapper)).toEqual(['Alice', 'Bob'])

      await wrapper.setProps({ items: [users[2]] })
      expect(tags(wrapper)).toEqual(['Alice', 'Bob'])

      await wrapper.setProps({ items: [], modelValue: [2, 3] })
      expect(tags(wrapper)).toEqual(['Bob', 'Carol'])
    })

    test('uses the label of the model value over the remembered item', async () => {
      const wrapper = mount(InputMenu, { props: { ...baseProps, valueKey: undefined, by: 'id', multiple: true, modelValue: [users[0]] } })

      await wrapper.setProps({ items: [users[1]] })
      await wrapper.setProps({ modelValue: [{ id: 1, name: 'Alicia' }] })
      expect(tags(wrapper)).toEqual(['Alicia'])
    })

    test('keeps the tag labels when uncontrolled', async () => {
      const wrapper = mount(InputMenu, { props: { ...baseProps, multiple: true, defaultValue: [1] } })

      await wrapper.findComponent({ name: 'ListboxRoot' }).vm.$emit('update:modelValue', [1, 2])
      await wrapper.setProps({ items: [] })
      expect(tags(wrapper)).toEqual(['Alice', 'Bob'])
    })

    test('keeps the tag label of a deselected item selected again', async () => {
      const wrapper = mount(InputMenu, { props: { ...baseProps, multiple: true, modelValue: [1] } })

      await wrapper.setProps({ modelValue: [2] })
      await wrapper.setProps({ items: [users[2]] })
      expect(tags(wrapper)).toEqual(['Bob'])

      await wrapper.setProps({ modelValue: [1] })
      expect(tags(wrapper)).toEqual(['Alice'])
    })

    describe('when selecting resets a custom search', () => {
      // Like a remote search: the picked item is not in the `items` of an empty search term.
      function mountSearch(props: Record<string, any>, onUpdateModelValue?: (value: any) => void) {
        const modelValue = ref<any>(props.modelValue)
        // The search term is reset on mount, so it is typed afterwards.
        const searchTerm = ref('')
        const Parent = defineComponent(() => {
          return () => h(InputMenu as Component, {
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

        return { wrapper: mount(Parent, { attachTo: document.body }), modelValue, searchTerm }
      }

      const label = (wrapper: any, multiple: boolean) => multiple ? tags(wrapper).join() : wrapper.find('input').element.value

      test.each([
        ['with a v-model starting as undefined', true, false],
        ['with a v-model starting as undefined and multiple', true, true],
        ['without v-model', false, false],
        ['without v-model and multiple', false, true]
      ])('keeps the label of the picked item %s', async (_, controlled, multiple) => {
        const { wrapper, modelValue, searchTerm } = mountSearch({ multiple }, controlled ? value => modelValue.value = value : undefined)
        await flushPromises()
        searchTerm.value = 'Bo'
        await flushPromises()
        await wrapper.find('[role="option"]').trigger('click')
        await flushPromises()

        expect(label(wrapper, multiple)).toBe('Bob')

        wrapper.unmount()
      })

      test('keeps the label when the model value is updated later', async () => {
        const { wrapper, modelValue, searchTerm } = mountSearch({ multiple: true, modelValue: [1] }, () => {})
        await flushPromises()
        searchTerm.value = 'Bo'
        await flushPromises()
        await wrapper.find('[role="option"]').trigger('click')
        await flushPromises()
        expect(tags(wrapper)).toEqual(['Alice'])

        modelValue.value = [1, 2]
        await flushPromises()
        expect(tags(wrapper)).toEqual(['Alice', 'Bob'])

        wrapper.unmount()
      })
    })

    test('keeps the item slot prop', async () => {
      const wrapper = mount(InputMenu, {
        props: { ...baseProps, modelValue: 1 },
        slots: { leading: ({ item }: any) => item?.name ?? 'none' }
      })
      expect(wrapper.text()).toBe('Alice')

      await wrapper.setProps({ items: [] })
      expect(wrapper.text()).toBe('Alice')
    })

    test('does not track the typed text in autocomplete mode', async () => {
      const wrapper = mount(InputMenu, {
        props: { ...baseProps, items: ['Apple', 'Banana'], valueKey: undefined, labelKey: undefined, mode: 'autocomplete', modelValue: 'Apple' },
        slots: { leading: ({ item }: any) => String(item ?? 'none') }
      })

      await wrapper.setProps({ items: [] })
      expect(wrapper.text()).toBe('none')
    })

    test('does not compare the typed text with by in autocomplete mode', async () => {
      const by = vi.fn((a: any, b: any) => a.label.toLowerCase() === b.label.toLowerCase())
      const wrapper = mount(InputMenu, { props: { items: [{ label: 'Apple' }], by, mode: 'autocomplete', modelValue: 'Ap' } as any })

      await wrapper.setProps({ items: [{ label: 'Apricot' }] })
      expect(by).not.toHaveBeenCalled()
    })

    test('does not compare with by when the mode and items change together', async () => {
      const by = vi.fn((a: any, b: any) => a.id === b.id)
      const wrapper = mount(InputMenu, { props: { ...baseProps, valueKey: undefined, by, modelValue: { id: 1 } } })
      by.mockClear()

      await wrapper.setProps({ mode: 'autocomplete', modelValue: 'Ap', items: [{ name: 'Apple' }] })
      expect(by).not.toHaveBeenCalled()
    })

    test('does not compare the autocomplete items when switching to combobox mode', async () => {
      const errorHandler = vi.fn()
      const by = (a: any, b: any) => a.code.toLowerCase() === b.code.toLowerCase()
      const wrapper = mount(InputMenu, {
        props: { items: [{ label: 'Apple' }], by, mode: 'autocomplete', modelValue: 'Ap' } as any,
        global: { config: { errorHandler } }
      })

      await wrapper.setProps({ mode: 'combobox', items: [], modelValue: { code: 'c', label: 'Cherry' } })
      expect(errorHandler).not.toHaveBeenCalled()
      expect(wrapper.find('input').element.value).toBe('Cherry')
    })

    test('forgets the items when switching to autocomplete mode', async () => {
      const wrapper = mount(InputMenu, {
        props: { ...baseProps, modelValue: 1 },
        slots: { leading: ({ item }: any) => item?.name ?? 'none' }
      })

      await wrapper.setProps({ mode: 'autocomplete', modelValue: 'Al' })
      await wrapper.setProps({ items: [] })
      await wrapper.setProps({ mode: 'combobox', modelValue: 1 })
      expect(wrapper.text()).toBe('none')
    })

    test('does not add the selected item to the list', async () => {
      const wrapper = mount(InputMenu, { props: { ...baseProps, modelValue: 1, open: true, portal: false } })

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
          <UInputMenu id="input" v-model="state.value" :items="items" />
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
      const { wrapper, input } = await createForm(['blur'])
      await input.vm.$emit('update:open', false)
      await flushPromises()

      expect(wrapper.text()).toContain('Error message')

      await input.setValue('Option 2')
      await input.vm.$emit('update:open', false)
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
      expectEmitPayloadType('update:modelValue', () => InputMenu({
        items: [{ label: 'foo', value: 'bar' }]
      })).toEqualTypeOf<[{ label: string, value: string }]>()

      // with object item and multiple
      expectEmitPayloadType('update:modelValue', () => InputMenu({
        items: [{ label: 'foo', value: 1 }],
        multiple: true
      })).toEqualTypeOf<[{ label: string, value: number }[]]>()

      // with object item and valueKey
      expectEmitPayloadType('update:modelValue', () => InputMenu({
        items: [{ label: 'foo', value: 'bar' }],
        valueKey: 'value'
      })).toEqualTypeOf<[string]>()

      // with object item and multiple and valueKey
      expectEmitPayloadType('update:modelValue', () => InputMenu({
        items: [{ label: 'foo', value: 1 }],
        multiple: true,
        valueKey: 'value'
      })).toEqualTypeOf<[number[]]>()

      // with object item and object valueKey
      expectEmitPayloadType('update:modelValue', () => InputMenu({
        items: [{ label: 'foo', value: { id: 1, name: 'bar' } }],
        valueKey: 'value'
      })).toEqualTypeOf<[{ id: number, name: string }]>()

      // with string item
      expectEmitPayloadType('update:modelValue', () => InputMenu({
        items: ['foo']
      })).toEqualTypeOf<[string]>()

      // with string item and multiple
      expectEmitPayloadType('update:modelValue', () => InputMenu({
        items: ['foo'],
        multiple: true
      })).toEqualTypeOf<[string[]]>()

      // with groups
      expectEmitPayloadType('update:modelValue', () => InputMenu({
        items: [['foo']]
      })).toEqualTypeOf<[string]>()

      // with groups and multiple
      expectEmitPayloadType('update:modelValue', () => InputMenu({
        items: [['foo']],
        multiple: true
      })).toEqualTypeOf<[string[]]>()

      // with groups, multiple and mixed types
      expectEmitPayloadType('update:modelValue', () => InputMenu({
        items: [['foo', { value: 1 }], [{ value: 'bar' }, 2]],
        multiple: true
      })).toEqualTypeOf<[(string | number | { value: string } | { value: number })[]]>()

      // with groups, multiple, mixed types and valueKey
      expectEmitPayloadType('update:modelValue', () => InputMenu({
        items: [['foo', { value: 1 }], [{ value: 'bar' }, 2]],
        multiple: true,
        valueKey: 'value'
      })).toEqualTypeOf<[(string | number)[]]>()
    })
  })
})
