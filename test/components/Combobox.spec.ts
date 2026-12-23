import { describe, it, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises, mount } from '@vue/test-utils'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createComboboxController } from '@ui-sdk/vue/combobox'
import { renderEach } from '../component-render'
import Combobox from '../../src/runtime/components/Combobox.vue'
import { buttonGroupVariantRoot } from '../../src/runtime/theme/button-group'
import type { ComboboxItem } from '../../src/runtime/components/Combobox.vue'
import { UButtonGroup, UButton } from '#components'
import { renderForm } from '../utils/form'
import type { FormInputEvents } from '../../src/module'
import { expectEmitPayloadType } from '../utils/types'

describe('Combobox', () => {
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

  const itemsWithDescription = items.map(item => ({ ...item, description: 'Description' }))

  const groups = [
    { type: 'group', label: 'Open', items: items.slice(0, 3) },
    { type: 'separator' },
    { type: 'group', label: 'Closed', items: items.slice(3) }
  ] satisfies ComboboxItem[]

  const props = { open: true, items }

  renderEach(Combobox, [
    // Props
    ['with items', { props }],
    ['with string items', { props: { ...props, items: ['Backlog', 'Todo'] } }],
    ['with groups and separators', { props: { ...props, items: groups } }],
    ['with items with description', { props: { ...props, items: itemsWithDescription } }],
    ['with items with avatar and chip', { props: { ...props, items: [{ label: 'Avatar', value: 'avatar', avatar: { src: 'https://github.com/benjamincanac.png' } }, { label: 'Chip', value: 'chip', chip: { color: 'success' as const } }] } }],
    ['with disabled item', { props: { ...props, items: [{ label: 'Disabled', value: 'disabled', disabled: true }] } }],
    ['with modelValue', { props: { ...props, modelValue: 'backlog' } }],
    ['with defaultValue', { props: { ...props, defaultValue: 'backlog' } }],
    ['with multiple', { props: { ...props, multiple: true } }],
    ['with multiple and modelValue', { props: { ...props, multiple: true, modelValue: ['backlog', 'todo'] } }],
    ['with multiple and chipsOverflow', { props: { ...props, multiple: true, chipsOverflow: true, modelValue: ['backlog', 'todo'] } }],
    ['with multiple and selectAll', { props: { ...props, multiple: true, selectAll: true, modelValue: ['backlog'] } }],
    ['with multiple and selectAll label', { props: { ...props, multiple: true, selectAll: { label: 'Every status', class: 'font-medium' } } }],
    ['with multiple and maxSelected', { props: { ...props, multiple: true, maxSelected: 1, modelValue: ['backlog'] } }],
    ['with removeIcon', { props: { ...props, multiple: true, modelValue: ['backlog'], removeIcon: 'i-lucide-trash' } }],
    ['with itemToValue', { props: { ...props, items: [{ label: 'Ada', value: { id: 1 } }], itemToValue: (value: { id: number }) => String(value.id), modelValue: { id: 1 } } }],
    ['with id', { props: { ...props, id: 'id' } }],
    ['with name', { props: { ...props, name: 'name' } }],
    ['with name and multiple', { props: { ...props, name: 'name', multiple: true, modelValue: ['backlog', 'todo'] } }],
    ['with placeholder', { props: { ...props, placeholder: 'Search...' } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with readOnly', { props: { ...props, readOnly: true } }],
    ['with required', { props: { ...props, required: true } }],
    ['with query', { props: { ...props, query: 'do' } }],
    ['with query and no match', { props: { ...props, query: 'zz' } }],
    ['with filter false', { props: { ...props, query: 'zz', filter: false as const } }],
    ['with emptyItems', { props: { ...props, emptyItems: [{ type: 'group' as const, label: 'Recent', items: items.slice(0, 1) }], query: '' } }],
    // Without `multiple` the create option waits for typed text
    ['with create', { props: { ...props, multiple: true, create: true, query: 'New' } }],
    ['with create position top', { props: { ...props, multiple: true, create: { position: 'top' as const }, query: 'New' } }],
    ['with allowCustomValue', { props: { ...props, allowCustomValue: true, modelValue: 'Anything' } }],
    ['with status loading', { props: { ...props, items: [], status: 'loading' as const } }],
    ['with clear', { props: { ...props, clear: true, modelValue: 'backlog' } }],
    ['with clear and clearIcon', { props: { ...props, clear: true, clearIcon: 'i-lucide-x', modelValue: 'backlog' } }],
    ['with clear and no value', { props: { ...props, clear: true } }],
    ['with valueIcon', { props: { ...props, valueIcon: true, modelValue: 'backlog' } }],
    ['with inputInContent', { props: { ...props, inputInContent: true, placeholder: 'Select a status' } }],
    ['with inputInContent and modelValue', { props: { ...props, inputInContent: true, modelValue: 'backlog', clear: true } }],
    ['with inputInContent and multiple', { props: { ...props, inputInContent: { placeholder: 'Find...', icon: 'i-lucide-search' }, multiple: true, modelValue: ['backlog', 'todo'] } }],
    ['with html autocomplete attribute', { props, attrs: { autocomplete: 'country' } }],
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
    ['with loadingIcon', { props: { loading: true, loadingIcon: 'i-lucide-loader' } }],
    ['with selectedIcon', { props: { ...props, modelValue: 'backlog', selectedIcon: 'i-lucide-check-check' } }],
    ['with arrow', { props: { ...props, arrow: true } }],
    ['with content', { props: { ...props, content: { side: 'top' as const, align: 'end' as const, sideOffset: 4 } } }],
    ['with virtualize', { props: { ...props, virtualize: true } }],
    ['with ariaLabel', { props, attrs: { 'aria-label': 'Aria label' } }],
    ['with class', { props: { ...props, class: 'w-48' } }],
    ['with ui', { props: { ...props, ui: { input: 'font-mono', list: 'p-2' } } }],
    // Slots
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { props, slots: { trailing: () => 'Trailing slot' } }],
    ['with item slot', { props, slots: { item: () => 'Item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'Item leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'Item label slot' } }],
    ['with item-description slot', { props: { ...props, items: itemsWithDescription }, slots: { 'item-description': () => 'Item description slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Item trailing slot' } }],
    ['with chip-text slot', { props: { ...props, multiple: true, modelValue: ['backlog'] }, slots: { 'chip-text': () => 'Chip text slot' } }],
    ['with chip-remove slot', { props: { ...props, multiple: true, modelValue: ['backlog'] }, slots: { 'chip-remove': () => 'Chip remove slot' } }],
    ['with chips-overflow slot', { props: { ...props, multiple: true, chipsOverflow: true, modelValue: ['backlog'] }, slots: { 'chips-overflow': () => 'Chips overflow slot' } }],
    ['with select-all slot', { props: { ...props, multiple: true, selectAll: true }, slots: { 'select-all': () => 'Select all slot' } }],
    ['with create slot', { props: { ...props, multiple: true, create: true, query: 'New' }, slots: { create: () => 'Create slot' } }],
    ['with empty slot', { props: { ...props, query: 'zz' }, slots: { empty: () => 'Empty slot' } }],
    ['with status slot', { props, slots: { status: () => 'Status slot' } }],
    ['with content-top slot', { props, slots: { 'content-top': () => 'Content top slot' } }],
    ['with content-bottom slot', { props, slots: { 'content-bottom': () => 'Content bottom slot' } }]
  ])

  // Chooses an option the way a pointer does
  async function choose(wrapper: ReturnType<typeof mount>, index: number) {
    await wrapper.findAll('[data-slot="combobox-item"]')[index]!.trigger('click')
    await flushPromises()
  }

  function mountOpen(options: Record<string, any> = {}) {
    return mount(Combobox, { attachTo: document.body, ...options, props: { items, defaultOpen: true, ...options.props }, attrs: { 'aria-label': 'Status', ...options.attrs } })
  }

  // UI SDK's hidden form inputs are inputs too
  const input = '[data-slot="combobox-input"]'

  function options(wrapper: ReturnType<typeof mount>) {
    return wrapper.findAll('[data-slot="combobox-item"]').map(option => option.text())
  }

  // UI SDK's root renders a bare content of its own when it doesn't find ours among its children
  describe('content', () => {
    test('renders once on the first render', () => {
      const wrapper = mountOpen()

      expect(document.body.querySelectorAll('[data-slot="combobox-content"]')).toHaveLength(1)
      wrapper.unmount()
    })

    test('renders once on the first render with inputInContent', () => {
      const wrapper = mountOpen({ props: { inputInContent: true } })

      expect(document.body.querySelectorAll('[data-slot="combobox-content"]')).toHaveLength(1)
      expect(document.body.querySelectorAll('[data-slot="combobox-input"]')).toHaveLength(1)
      wrapper.unmount()
    })

    test.each([{}, { multiple: true }, { inputInContent: true }])('renders once on the server with %o', async (props) => {
      const html = await renderToString(createSSRApp({ render: () => h(Combobox as any, { items, 'defaultOpen': true, 'aria-label': 'Status', ...props }) }))

      expect(html.match(/data-slot="combobox-content"/g)).toHaveLength(1)
    })
  })

  describe('data-slot', () => {
    test('follows the UI SDK parts, with ours as `combobox-<key>`', async () => {
      const wrapper = mountOpen({ props: { multiple: true, chipsOverflow: true, selectAll: true, create: true, defaultQuery: 'New', filter: false, clear: true, arrow: true, icon: 'i-lucide-search', defaultValue: ['backlog'], items: [...groups, { label: 'Other', value: 'other', description: 'Description' }] }, slots: { status: () => 'Status' } })
      await flushPromises()

      const slots = new Set(wrapper.findAll('[data-slot]').map(element => element.attributes('data-slot')))

      expect([...slots].sort()).toEqual([
        // The icon of the clear button, a `UButton`
        'button-leading-icon',
        'combobox',
        'combobox-arrow',
        'combobox-chip',
        'combobox-chip-remove',
        'combobox-chip-remove-icon',
        'combobox-chip-text',
        'combobox-chips',
        'combobox-chips-overflow',
        'combobox-clear',
        'combobox-content',
        'combobox-create',
        'combobox-empty',
        'combobox-form-input',
        'combobox-group',
        'combobox-group-label',
        'combobox-input',
        'combobox-item',
        'combobox-item-description',
        'combobox-item-icon',
        'combobox-item-indicator',
        'combobox-item-text',
        'combobox-item-trailing',
        'combobox-item-wrapper',
        'combobox-leading',
        'combobox-leading-icon',
        'combobox-list',
        'combobox-select-all',
        'combobox-select-all-indicator',
        'combobox-separator',
        'combobox-status',
        'combobox-trailing-icon',
        'combobox-trigger',
        'combobox-value-input'
      ])

      wrapper.unmount()
    })

    test('with inputInContent, the trigger shows the value and the input sits in the content', async () => {
      const wrapper = mountOpen({ props: { inputInContent: { icon: 'i-lucide-search' }, defaultValue: 'backlog' } })
      await flushPromises()

      const trigger = wrapper.find('[data-slot="combobox"] > [data-slot="combobox-trigger"]')
      expect(trigger.find('[data-slot="combobox-value-text"]').text()).toBe('Backlog')
      expect(wrapper.find('[data-slot="combobox-content"] [data-slot="combobox-input-group"] [data-slot="combobox-input"]').exists()).toBe(true)
      expect(wrapper.find('[data-slot="combobox-content"] [data-slot="combobox-input-icon"]').exists()).toBe(true)
      expect(wrapper.find('[data-slot="combobox-chips"]').exists()).toBe(false)

      wrapper.unmount()
    })

    test('`class` lands on the root and the other attributes on the input', () => {
      const wrapper = mount(Combobox, { props: { items, class: 'w-48' }, attrs: { 'aria-label': 'Status', 'data-agent-confirm': '', 'autocomplete': 'country' } })

      expect(wrapper.find('[data-slot="combobox"]').classes()).toContain('w-48')
      expect(wrapper.find('[data-slot="combobox-input"]').attributes()).toMatchObject({ 'aria-label': 'Status', 'data-agent-confirm': '', 'autocomplete': 'country' })
      expect(wrapper.find('[data-slot="combobox-input"]').classes()).not.toContain('w-48')
    })

    test('`style` lands on the root with `class`', () => {
      const wrapper = mount(Combobox, { props: { items, class: 'w-48' }, attrs: { 'aria-label': 'Status', 'style': 'width: 300px' } })

      expect(wrapper.find('[data-slot="combobox"]').attributes('style')).toBe('width: 300px;')
      expect(wrapper.find('[data-slot="combobox-input"]').attributes('style')).toBeUndefined()
    })

    test('with inputInContent, the attributes land on the trigger', () => {
      const wrapper = mount(Combobox, { props: { items, inputInContent: true, class: 'w-48' }, attrs: { 'aria-label': 'Status' } })

      expect(wrapper.find('[data-slot="combobox"]').classes()).toContain('w-48')
      expect(wrapper.find('[data-slot="combobox-trigger"]').attributes('aria-label')).toBe('Status')
    })
  })

  it('with trailing false should not render the trigger', () => {
    const wrapper = mount(Combobox, { props: { ...props, trailing: false } })

    expect(wrapper.find('[data-slot="combobox-trigger"]').exists()).toBe(false)
    expect(wrapper.find('[data-slot="combobox-trailing-icon"]').exists()).toBe(false)
  })

  // The box has the rounding, from its own position in the group: UI SDK's hidden form controls come after it
  it('rounds its corners inside a ButtonGroup', async () => {
    const wrapper = await mountSuspended({
      components: { UButtonGroup, UButton, UCombobox: Combobox },
      template: `<UButtonGroup><UButton label="Button" /><UCombobox multiple aria-label="Status" /></UButtonGroup>`
    })

    expect(wrapper.get('div[data-slot="combobox"]').classes()).toEqual(expect.arrayContaining(buttonGroupVariantRoot.buttonGroup.horizontal.root.split(' ')))
  })

  describe('`item` slot prop', () => {
    const boxSlots = ['leading', 'default', 'trailing'] as const

    function renderBoxSlots(mountProps: Record<string, any>) {
      const received: Record<string, unknown> = {}

      mount(Combobox, {
        props: { items, ...mountProps },
        slots: Object.fromEntries(boxSlots.map(name => [name, (slotProps: any) => {
          received[name] = slotProps.item
          return ''
        }]))
      })

      return received
    }

    test.each([
      ['with modelValue', { modelValue: 'todo' }, items[1]],
      ['with defaultValue', { defaultValue: 'todo' }, items[1]],
      ['without modelValue', {}, undefined],
      ['with a value missing from items', { modelValue: 'missing' }, undefined],
      ['with multiple', { multiple: true, modelValue: ['backlog', 'done'] }, [items[0], items[3]]],
      ['with multiple and no selection', { multiple: true, modelValue: [] }, []],
      ['with a string item', { items: ['Apple', 'Banana'], modelValue: 'Banana' }, { value: 'Banana', label: 'Banana' }]
    ])('%s', (_, mountProps, expected) => {
      expect(renderBoxSlots(mountProps)).toStrictEqual({ leading: expected, default: expected, trailing: expected })
    })

    test('finds the item inside groups', () => {
      expect(renderBoxSlots({ items: groups, modelValue: 'done' }).default).toStrictEqual(items[3])
    })

    test('finds an object value with itemToValue', () => {
      const users = [{ label: 'Ada', value: { id: 1 } }, { label: 'Bo', value: { id: 2 } }]

      expect(renderBoxSlots({ items: users, itemToValue: (value: { id: number }) => String(value.id), modelValue: { id: 2 } }).default).toStrictEqual(users[1])
    })

    test('follows an uncontrolled choice, with the labels and the open state', async () => {
      let received: any
      const wrapper = mountOpen({ slots: { default: (slotProps: any) => {
        received = slotProps
        return ''
      } } })
      await flushPromises()

      expect(received.open).toBe(true)

      await choose(wrapper, 3)

      expect(received.item).toStrictEqual(items[3])
      expect(received.modelValue).toBe('done')
      expect(received.labels).toEqual(['Done'])
      expect(received.open).toBe(false)
      wrapper.unmount()
    })
  })

  describe('item slots', () => {
    test('receive the item as an object, its index, its state and the matched segments', async () => {
      const received: any[] = []
      const wrapper = mountOpen({ props: { items: ['Apple', 'Banana'], defaultValue: 'Banana' }, slots: { 'item-label': (slotProps: any) => {
        received.push(slotProps)
        return slotProps.item.label
      } } })
      await flushPromises()

      expect(received.slice(-2).map(({ segments, ...rest }) => rest)).toEqual([
        { item: { value: 'Apple', label: 'Apple' }, index: 0, highlighted: false, selected: false, disabled: false, maxReached: false, matched: false },
        { item: { value: 'Banana', label: 'Banana' }, index: 1, highlighted: false, selected: true, disabled: false, maxReached: false, matched: false }
      ])
      expect(Array.isArray(received.at(-1).segments)).toBe(true)
      wrapper.unmount()
    })

    test('receive `maxReached` once `maxSelected` is reached', async () => {
      const received: Record<string, boolean> = {}
      const wrapper = mountOpen({ props: { multiple: true, maxSelected: 1, defaultValue: ['backlog'] }, slots: { 'item-trailing': (slotProps: any) => {
        received[slotProps.item.value] = slotProps.maxReached
        return ''
      } } })
      await flushPromises()

      expect(received).toMatchObject({ backlog: false, todo: true })
      expect(wrapper.findAll('[data-slot="combobox-item"]')[1]!.attributes('data-disabled')).toBeDefined()
      wrapper.unmount()
    })
  })

  it('passes the item state to the item slots', async () => {
    const wrapper = mount(Combobox, {
      attachTo: document.body,
      props: { items: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b', disabled: true }, { label: 'C', value: 'c' }], defaultOpen: true, defaultValue: 'c' },
      attrs: { 'aria-label': 'Letter' },
      slots: { 'item-label': ({ item, highlighted, disabled, selected }: any) => `${item.label}:${highlighted}:${disabled}:${selected}` }
    })
    await flushPromises()

    await wrapper.findAll('[role="option"]')[0]!.trigger('pointermove')
    await flushPromises()
    expect(wrapper.findAll('[role="option"]').map(option => option.text())).toEqual(['A:true:false:false', 'B:false:true:false', 'C:false:false:true'])
    wrapper.unmount()
  })

  it('passes `disabled` to the chip slots', async () => {
    const wrapper = await mountSuspended(Combobox, {
      props: { items: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b', disabled: true }, { label: 'C', value: 'c' }], multiple: true, defaultValue: ['a'], readOnly: true },
      attrs: { 'aria-label': 'Letter' },
      slots: { 'chip-text': ({ label, disabled }: any) => `${label}:${disabled}` }
    })

    expect(wrapper.find('[data-slot="combobox-chip-text"]').text()).toBe('A:true')
  })

  // `import.meta.dev` is off in the Nuxt test build
  it.skipIf(import.meta.dev === false)('warns once about an item without a `value`', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const items = [{ label: 'Ada' }, { label: 'Grace' }] as any

    mount(Combobox, { props: { items } })
    mount(Combobox, { props: { items } })

    expect(warn.mock.calls.filter(([message]) => String(message).includes('Combobox: an item has no `value`'))).toHaveLength(1)
    warn.mockRestore()
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Combobox, {
      props: {
        ...props,
        modelValue: 'backlog',
        required: true,
        clear: true,
        avatar: {
          src: 'https://github.com/benjamincanac.png',
          alt: 'Benjamin Canac'
        }
      },
      attrs: {
        'aria-label': 'Select an item'
      }
    })

    expect(await axe(wrapper.html())).toHaveNoViolations()
  })

  it('passes accessibility tests with multiple', async () => {
    const wrapper = await mountSuspended(Combobox, {
      props: { ...props, multiple: true, selectAll: true, modelValue: ['backlog', 'todo'] },
      attrs: { 'aria-label': 'Select items' }
    })

    expect(await axe(wrapper.html())).toHaveNoViolations()
  })

  describe('it should display correct label', () => {
    function inputValue(mountProps: Record<string, any>) {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, ...mountProps }, attrs: { 'aria-label': 'Status' } })
      const value = (wrapper.find(input).element as HTMLInputElement).value
      wrapper.unmount()
      return value
    }

    test.each([null, undefined])('empty model value %s shows the placeholder', (modelValue) => {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, modelValue, placeholder: 'Search...' }, attrs: { 'aria-label': 'Status' } })

      expect((wrapper.find(input).element as HTMLInputElement).value).toBe('')
      expect(wrapper.find(input).attributes('placeholder')).toBe('Search...')
      wrapper.unmount()
    })

    test('with a value', () => {
      expect(inputValue({ modelValue: 'todo' })).toBe('Todo')
    })

    test('with string items', () => {
      expect(inputValue({ items: ['Apple', 'Banana', 'Cherry'], modelValue: 'Banana' })).toBe('Banana')
    })

    test('with a number value', () => {
      expect(inputValue({ items: [{ label: 'John Doe', value: 0 }, { label: 'John Lennon', value: 1 }], modelValue: 0 })).toBe('John Doe')
    })

    test('with itemToLabel, for a value missing from items', () => {
      expect(inputValue({ items: [], modelValue: 'fr', itemToLabel: (value: string) => value.toUpperCase() })).toBe('FR')
    })

    test('with multiple, the values are chips and the input is empty', () => {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, multiple: true, modelValue: ['backlog', 'done'] }, attrs: { 'aria-label': 'Status' } })

      expect(wrapper.findAll('[data-slot="combobox-chip"]').map(chip => chip.text())).toEqual(['Backlog', 'Done'])
      expect((wrapper.find(input).element as HTMLInputElement).value).toBe('')
      wrapper.unmount()
    })

    test('with inputInContent and multiple, the trigger joins the labels', () => {
      const wrapper = mount(Combobox, { props: { items, inputInContent: true, multiple: true, modelValue: ['backlog', 'done'] }, attrs: { 'aria-label': 'Status' } })

      expect(wrapper.find('[data-slot="combobox-value-text"]').text()).toBe('Backlog, Done')
    })

    test('with inputInContent and multiple, maxLabels counts the labels past it like Select', () => {
      const wrapper = mount(Combobox, { props: { items, inputInContent: true, multiple: true, maxLabels: 1, modelValue: ['backlog', 'todo', 'done'] }, attrs: { 'aria-label': 'Status' } })

      expect(wrapper.find('[data-slot="combobox-value-text"]').text()).toBe('Backlog and 2 more')
    })

    test('getMoreLabel writes the count', () => {
      const wrapper = mount(Combobox, { props: { items, inputInContent: true, multiple: true, maxLabels: 2, getMoreLabel: (count: number) => `+${count}`, modelValue: ['backlog', 'todo', 'done'] }, attrs: { 'aria-label': 'Status' } })

      expect(wrapper.find('[data-slot="combobox-value-text"]').text()).toBe('Backlog, Todo, and +1')
    })

    test('with inputInContent and no value, the trigger shows the placeholder', () => {
      const wrapper = mount(Combobox, { props: { items, inputInContent: true, placeholder: 'Select a status' }, attrs: { 'aria-label': 'Status' } })

      expect(wrapper.find('[data-slot="combobox-value-text"]').text()).toBe('Select a status')
      expect(wrapper.find('[data-slot="combobox-value-text"]').attributes('data-placeholder')).toBeDefined()
    })
  })

  describe('valueIcon', () => {
    test('renders UI SDK\'s value icon, a copy of the selected item\'s icon', async () => {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, valueIcon: true, modelValue: 'todo' }, attrs: { 'aria-label': 'Status' } })
      await flushPromises()

      const icon = wrapper.find('[data-slot="combobox-leading"] [data-slot="combobox-value-icon"]')
      expect(icon.exists()).toBe(true)
      // The item's icon, copied: a class in Nuxt, an svg in Vue
      expect(icon.element.children).toHaveLength(1)
      expect(icon.attributes('aria-hidden')).toBe('true')
      expect(wrapper.find('[data-slot="combobox-leading-icon"]').exists()).toBe(false)
      wrapper.unmount()
    })

    test('shows no avatar or chip of the selected item, the leading slot does', async () => {
      const people = [{ label: 'Ben', value: 'ben', avatar: { alt: 'Ben' } }]
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items: people, valueIcon: true, modelValue: 'ben' }, attrs: { 'aria-label': 'User' } })
      await flushPromises()

      expect(wrapper.find('[data-slot="combobox-leading"]').exists()).toBe(false)
      expect(wrapper.find('[data-slot="combobox-input"]').classes()).not.toContain('ps-(--ui-control-gap)')
      wrapper.unmount()
    })
  })

  describe('emits', () => {
    test('update:modelValue and valueChange with its reason', async () => {
      const wrapper = mountOpen()
      await flushPromises()

      await choose(wrapper, 1)

      expect(wrapper.emitted('update:modelValue')).toEqual([['todo']])
      expect(wrapper.emitted('valueChange')![0]![0]).toBe('todo')
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('item-press')
      wrapper.unmount()
    })

    test('choosing writes the label in the input and closes the list', async () => {
      const wrapper = mountOpen()
      await flushPromises()

      await choose(wrapper, 1)

      expect((wrapper.find(input).element as HTMLInputElement).value).toBe('Todo')
      expect(wrapper.emitted('update:query')!.at(-1)).toEqual(['Todo'])
      expect(wrapper.emitted('update:open')).toEqual([[false]])
      expect((wrapper.emitted('openChange')![0]![1] as any).reason).toBe('item-press')
      wrapper.unmount()
    })

    test('a canceled valueChange keeps the value', async () => {
      const wrapper = mountOpen({ props: { onValueChange: (_: unknown, details: any) => details.cancel() } })
      await flushPromises()

      await choose(wrapper, 1)

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(wrapper.emitted('change')).toBeUndefined()
      wrapper.unmount()
    })

    test('multiple toggles values, keeps the list open and empties the input', async () => {
      const wrapper = mountOpen({ props: { multiple: true, defaultValue: ['backlog'] } })
      await flushPromises()

      await wrapper.find(input).setValue('to')
      await flushPromises()
      await choose(wrapper, 0)

      expect(wrapper.emitted('update:modelValue')).toEqual([[['backlog', 'todo']]])
      expect((wrapper.find(input).element as HTMLInputElement).value).toBe('')
      expect(wrapper.find(input).attributes('aria-expanded')).toBe('true')
      wrapper.unmount()
    })

    test('with keepQuery, the input keeps its text after a choice', async () => {
      const wrapper = mountOpen({ props: { multiple: true, keepQuery: true } })
      await flushPromises()

      await wrapper.find(input).setValue('to')
      await flushPromises()
      await choose(wrapper, 0)

      expect((wrapper.find(input).element as HTMLInputElement).value).toBe('to')
      wrapper.unmount()
    })

    test('change event', async () => {
      const wrapper = mountOpen()
      await flushPromises()

      await choose(wrapper, 1)

      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
      wrapper.unmount()
    })

    test('focus and blur events follow the input', async () => {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find(input).trigger('focus')
      await wrapper.find(input).trigger('blur')

      expect(wrapper.emitted()).toMatchObject({ focus: [[{ type: 'focus' }]], blur: [[{ type: 'blur' }]] })
      wrapper.unmount()
    })

    test('typing emits update:query and queryChange, and opens the list', async () => {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find(input).setValue('do')
      await flushPromises()

      expect(wrapper.emitted('update:query')).toEqual([['do']])
      expect((wrapper.emitted('queryChange')![0]![1] as any).reason).toBe('input-change')
      expect(wrapper.emitted('update:open')).toEqual([[true]])
      expect(options(wrapper)).toEqual(['Todo', 'Done'])
      wrapper.unmount()
    })

    test('removing a chip emits valueChange with the reason remove-press', async () => {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, multiple: true, defaultValue: ['backlog', 'todo'] }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find('[data-slot="combobox-chip-remove"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[['todo']]])
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('remove-press')
      wrapper.unmount()
    })

    test.each([
      ['with .number modifier', { number: true }, ['1', '2'], 2],
      ['with .trim modifier', { trim: true }, [' a ', ' b '], 'b']
    ])('%s', async (_, modelModifiers, values, expected) => {
      const wrapper = mountOpen({ props: { items: values.map(value => ({ value, label: value })), modelModifiers } })
      await flushPromises()

      await choose(wrapper, 1)

      expect(wrapper.emitted('update:modelValue')).toEqual([[expected]])
      wrapper.unmount()
    })

    test('with .optional modifier, clearing emits undefined', async () => {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, clear: true, defaultValue: 'todo', modelModifiers: { optional: true } }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find('[data-slot="combobox-clear"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[undefined]])
      wrapper.unmount()
    })
  })

  describe('filter', () => {
    test('matches keywords', async () => {
      const wrapper = mountOpen({ props: { items: [{ label: 'Pro', value: 'pro', keywords: ['team'] }, { label: 'Free', value: 'free' }] } })
      await flushPromises()

      await wrapper.find(input).setValue('team')
      await flushPromises()

      expect(options(wrapper)).toEqual(['Pro'])
      wrapper.unmount()
    })

    test('startsWith only keeps the labels that start with the text', async () => {
      const wrapper = mountOpen({ props: { filter: 'startsWith' } })
      await flushPromises()

      await wrapper.find(input).setValue('do')
      await flushPromises()

      expect(options(wrapper)).toEqual(['Done'])
      wrapper.unmount()
    })

    test('flips the icon of a mirror item', async () => {
      const wrapper = mountOpen({ props: { items: [{ label: 'Start', value: 'start', icon: 'i-lucide-arrow-right', mirror: true }] } })
      await flushPromises()

      expect(wrapper.find('[data-slot="combobox-item-icon"]').attributes('data-mirror')).toBe('')
      wrapper.unmount()
    })

    test('marks what matched in the label', async () => {
      const wrapper = mountOpen()
      await flushPromises()

      await wrapper.find(input).setValue('do')
      await flushPromises()

      expect(wrapper.findAll('mark').map(mark => mark.text())).toEqual(['do', 'Do'])
      expect(wrapper.find('[data-slot="combobox-item-text"]').attributes('data-matched')).toBe('')
      wrapper.unmount()
    })

    test('shows the empty message when nothing matches', async () => {
      const wrapper = mountOpen()
      await flushPromises()

      await wrapper.find(input).setValue('zz')
      await flushPromises()

      expect(options(wrapper)).toHaveLength(0)
      expect(wrapper.find('[data-slot="combobox-empty"]').text()).toBe('No matching data')
      wrapper.unmount()
    })

    test('hides the groups with no match', async () => {
      const wrapper = mountOpen({ props: { items: groups } })
      await flushPromises()

      await wrapper.find(input).setValue('done')
      await flushPromises()

      expect(wrapper.findAll('[data-slot="combobox-group-label"]').map(label => label.text())).toEqual(['Closed'])
      expect(wrapper.find('[data-slot="combobox-separator"]').exists()).toBe(false)
      wrapper.unmount()
    })

    test('keeps every item with filter false', async () => {
      const wrapper = mountOpen({ props: { filter: false } })
      await flushPromises()

      await wrapper.find(input).setValue('zz')
      await flushPromises()

      expect(options(wrapper)).toHaveLength(items.length)
      wrapper.unmount()
    })

    test('emptyItems show while the input is empty', async () => {
      const wrapper = mountOpen({ props: { emptyItems: [{ type: 'group', label: 'Recent', items: [items[3]] }] } })
      await flushPromises()

      expect(options(wrapper)).toEqual(['Done'])

      await wrapper.find(input).setValue('o')
      await flushPromises()

      expect(options(wrapper).length).toBeGreaterThan(1)
      wrapper.unmount()
    })
  })

  describe('clear', () => {
    it('does not render the clear button without a value', () => {
      const wrapper = mount(Combobox, { props: { items, clear: true } })

      expect(wrapper.find('[data-slot="combobox-clear"]').exists()).toBe(false)
    })

    it('does not render the clear button when disabled or read only', () => {
      const disabled = mount(Combobox, { props: { items, modelValue: 'backlog', clear: true, disabled: true } })
      const readOnly = mount(Combobox, { props: { items, modelValue: 'backlog', clear: true, readOnly: true } })

      expect(disabled.find('[data-slot="combobox-clear"]').exists()).toBe(false)
      expect(readOnly.find('[data-slot="combobox-clear"]').exists()).toBe(false)
    })

    it('stays in the page with keepMounted', () => {
      const wrapper = mount(Combobox, { props: { items, clear: { keepMounted: true } } })

      expect(wrapper.find('[data-slot="combobox-clear"]').exists()).toBe(true)
    })

    it('sits in the box, named, and clears to null', async () => {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, defaultValue: 'backlog', clear: true }, attrs: { 'aria-label': 'Status' } })
      const clear = wrapper.find('[data-slot="combobox-clear"]')

      expect(clear.element.parentElement).toBe(wrapper.find('[data-slot="combobox"]').element)
      expect(clear.attributes('aria-label')).toBe('Clear')

      await clear.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[null]])
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('clear-press')
      expect((wrapper.find(input).element as HTMLInputElement).value).toBe('')
      expect(wrapper.find('[data-slot="combobox-clear"]').exists()).toBe(false)
      wrapper.unmount()
    })

    it('runs a caller\'s `onClick` and still clears', async () => {
      const onClick = vi.fn()
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, defaultValue: 'backlog', clear: { onClick } }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find('[data-slot="combobox-clear"]').trigger('click')
      await flushPromises()

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(wrapper.emitted('update:modelValue')).toEqual([[null]])
      wrapper.unmount()
    })

    it('clears to an empty array with multiple', async () => {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, multiple: true, defaultValue: ['backlog', 'todo'], clear: true }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find('[data-slot="combobox-clear"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[[]]])
      wrapper.unmount()
    })
  })

  describe('create', () => {
    test('is not rendered by default', async () => {
      const wrapper = mountOpen({ props: { defaultQuery: 'New' } })
      await flushPromises()

      expect(wrapper.find('[data-slot="combobox-create"]').exists()).toBe(false)
      wrapper.unmount()
    })

    test('shows while the text matches no label exactly, and runs onCreate with the text', async () => {
      const onCreate = vi.fn()
      const wrapper = mountOpen({ props: { create: true, onCreate } })
      await flushPromises()

      await wrapper.find(input).setValue('Tod')
      await flushPromises()
      const create = wrapper.find('[data-slot="combobox-create"]')

      expect(create.text()).toBe('Create "Tod"')
      expect(create.attributes('role')).toBe('option')

      await create.trigger('click')
      await flushPromises()

      expect(onCreate).toHaveBeenCalledWith('Tod')
      // Creating doesn't select anything by itself
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()

      wrapper.unmount()
    })

    test('hides when the text is the label of an item', async () => {
      const wrapper = mountOpen({ props: { create: true } })
      await flushPromises()

      await wrapper.find(input).setValue('Todo')
      await flushPromises()

      expect(wrapper.find('[data-slot="combobox-create"]').exists()).toBe(false)
      wrapper.unmount()
    })

    test('waits for minLength', async () => {
      const wrapper = mountOpen({ props: { create: { minLength: 3 } } })
      await flushPromises()

      await wrapper.find(input).setValue('zz')
      await flushPromises()
      expect(wrapper.find('[data-slot="combobox-create"]').exists()).toBe(false)

      await wrapper.find(input).setValue('zzz')
      await flushPromises()
      expect(wrapper.find('[data-slot="combobox-create"]').exists()).toBe(true)
      wrapper.unmount()
    })

    test('is pending while the Promise of onCreate runs, and hands its error to the slot', async () => {
      let reject!: (error: Error) => void
      const errors: unknown[] = []
      const wrapper = mountOpen({
        props: { create: true, onCreate: () => new Promise((_, fail) => reject = fail) },
        slots: { create: (slotProps: any) => {
          errors.push(slotProps.error)
          return slotProps.pending ? 'Pending' : 'Create'
        } }
      })
      await flushPromises()

      await wrapper.find(input).setValue('New')
      await flushPromises()
      await wrapper.find('[data-slot="combobox-create"]').trigger('click')
      await flushPromises()

      expect(wrapper.find('[data-slot="combobox-create"]').text()).toBe('Pending')
      expect(wrapper.find('[data-slot="combobox-create"]').attributes('data-pending')).toBeDefined()

      reject(new Error('Too long'))
      await flushPromises()

      expect(wrapper.find('[data-slot="combobox-create"]').text()).toBe('Create')
      expect((errors.at(-1) as Error).message).toBe('Too long')
      wrapper.unmount()
    })

    test('sits at the top of the list with position top', async () => {
      const wrapper = mountOpen({ props: { create: { position: 'top' } } })
      await flushPromises()

      await wrapper.find(input).setValue('o')
      await flushPromises()

      expect(wrapper.find('[data-slot="combobox-list"]').element.firstElementChild?.getAttribute('data-slot')).toBe('combobox-create')
      wrapper.unmount()
    })

    test('sits at the bottom of a virtualized list, even with position top', async () => {
      const many = Array.from({ length: 100 }, (_, index) => ({ label: `Item ${index + 1}`, value: `item-${index + 1}` }))
      const wrapper = mountOpen({ props: { items: many, virtualize: { estimate: () => 32 }, create: { position: 'top' } } })
      await flushPromises()

      await wrapper.find(input).setValue('Item')
      await flushPromises()

      const list = wrapper.find('[data-slot="combobox-list"]').element
      expect(list.firstElementChild?.getAttribute('data-slot')).not.toBe('combobox-create')
      expect(list.lastElementChild?.getAttribute('data-slot')).toBe('combobox-create')
      wrapper.unmount()
    })
  })

  describe('multiple', () => {
    test('enter selects the highlighted item', async () => {
      const wrapper = mountOpen({ props: { multiple: true, items: ['Option 1', 'Option 2'] } })
      await flushPromises()

      const field = wrapper.find(input)
      await field.trigger('keydown', { key: 'ArrowDown' })
      await field.trigger('keydown', { key: 'Enter' })
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[['Option 1']]])
      expect(wrapper.findAll('[data-slot="combobox-chip"]')).toHaveLength(1)
      wrapper.unmount()
    })

    test('enter adds nothing when the text matches no item', async () => {
      const wrapper = mountOpen({ props: { multiple: true, items: ['Option 1', 'Option 2'] } })
      await flushPromises()

      const field = wrapper.find(input)
      await field.setValue('zz')
      await flushPromises()
      await field.trigger('keydown', { key: 'Enter' })
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(wrapper.findAll('[data-slot="combobox-chip"]')).toHaveLength(0)
      wrapper.unmount()
    })

    test('with allowCustomValue, enter adds the text', async () => {
      const wrapper = mountOpen({ props: { multiple: true, allowCustomValue: true, items: ['Option 1', 'Option 2'] } })
      await flushPromises()

      const field = wrapper.find(input)
      await field.setValue('zz')
      await flushPromises()
      await field.trigger('keydown', { key: 'Enter' })
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[['zz']]])
      expect(wrapper.findAll('[data-slot="combobox-chip"]').map(chip => chip.text())).toEqual(['zz'])
      wrapper.unmount()
    })

    test('backspace in the empty input removes the last chip', async () => {
      const wrapper = mountOpen({ props: { multiple: true, defaultValue: ['backlog', 'todo'] } })
      await flushPromises()

      await wrapper.find(input).trigger('keydown', { key: 'Backspace' })
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[['backlog']]])
      wrapper.unmount()
    })

    test('the remove button of a chip is named after its value', () => {
      const wrapper = mount(Combobox, { props: { items, multiple: true, modelValue: ['backlog'] }, attrs: { 'aria-label': 'Status' } })

      expect(wrapper.find('[data-slot="combobox-chip-remove"]').attributes('aria-label')).toBe('Remove Backlog')
    })

    test('select all selects every matching item, then clears them', async () => {
      const wrapper = mountOpen({ props: { multiple: true, selectAll: true, items: [{ type: 'group', label: 'Open', items: items.slice(0, 2) }, ...items.slice(2)] } })
      await flushPromises()
      const all = wrapper.find('[data-slot="combobox-select-all"]')

      expect(all.text()).toBe('Select all')
      expect(all.attributes('role')).toBe('option')

      await all.trigger('click')
      await flushPromises()
      expect((wrapper.emitted('update:modelValue')!.at(-1)![0] as string[]).length).toBe(items.length)
      expect(all.attributes('aria-checked')).toBe('true')

      await all.trigger('click')
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([[]])
      wrapper.unmount()
    })

    test('select all takes a label and a class like Select, with its indicator and a separator', async () => {
      const wrapper = mountOpen({ props: { multiple: true, selectAll: { label: 'Every status', class: 'font-medium' }, defaultValue: ['backlog'] } })
      await flushPromises()
      const all = wrapper.find('[data-slot="combobox-select-all"]')

      expect(all.text()).toBe('Every status')
      expect(all.classes()).toContain('font-medium')
      expect(all.attributes('aria-checked')).toBe('mixed')
      expect(all.find('[data-slot="combobox-select-all-indicator"]').exists()).toBe(true)
      expect(all.element.nextElementSibling?.getAttribute('data-slot')).toBe('combobox-separator')
      wrapper.unmount()
    })

    test('select all renders no option for a group, which takes the parts', async () => {
      const wrapper = mountOpen({ props: { multiple: true, items: [{ type: 'group', label: 'Open', selectAll: true, items: items.slice(0, 2) } as any] } })
      await flushPromises()

      expect(wrapper.find('[data-slot="combobox-select-all"]').exists()).toBe(false)
      wrapper.unmount()
    })

    test('the select-all slot replaces the label and the indicator, with the state of the option', async () => {
      const slot = vi.fn(({ state }: any) => `${state.indeterminate ? 'Some' : 'None'} selected`)
      const wrapper = mountOpen({ props: { multiple: true, selectAll: true, defaultValue: ['backlog'] }, slots: { 'select-all': slot } })
      await flushPromises()
      const all = wrapper.find('[data-slot="combobox-select-all"]')

      expect(all.text()).toBe('Some selected')
      expect(all.find('[data-slot="combobox-select-all-indicator"]').exists()).toBe(false)
      const { state } = slot.mock.lastCall![0] as any
      expect([state.checked, state.indeterminate, state.disabled]).toEqual([false, true, false])
      wrapper.unmount()
    })

    test('select all is not rendered without multiple', async () => {
      const wrapper = mountOpen({ props: { selectAll: true } })
      await flushPromises()

      expect(wrapper.find('[data-slot="combobox-select-all"]').exists()).toBe(false)
      wrapper.unmount()
    })

    test('select all is not rendered in a virtualized list', async () => {
      const wrapper = mountOpen({ props: { multiple: true, selectAll: true, virtualize: true } })
      await flushPromises()

      expect(wrapper.find('[data-slot="combobox-select-all"]').exists()).toBe(false)
      wrapper.unmount()
    })
  })

  describe('allowCustomValue', () => {
    test('enter with nothing highlighted takes the text as the value', async () => {
      const wrapper = mountOpen({ props: { allowCustomValue: true } })
      await flushPromises()

      const field = wrapper.find(input)
      await field.setValue('Astronaut')
      await flushPromises()
      await field.trigger('keydown', { key: 'Enter' })
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([['Astronaut']])
      wrapper.unmount()
    })
  })

  describe('autoHighlight', () => {
    test('highlights the first match while typing, so enter chooses it', async () => {
      const wrapper = mountOpen({ props: { autoHighlight: true } })
      await flushPromises()

      const field = wrapper.find(input)
      await field.setValue('do')
      await flushPromises()

      expect(wrapper.find('[data-highlighted]').text()).toBe('Todo')

      await field.trigger('keydown', { key: 'Enter' })
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([['todo']])
      wrapper.unmount()
    })
  })

  describe('inputInContent', () => {
    test('the trigger opens the list, whose input filters it', async () => {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, inputInContent: true }, attrs: { 'aria-label': 'Status' } })
      const trigger = wrapper.find('[data-slot="combobox-trigger"]')

      expect(trigger.attributes('aria-expanded')).toBe('false')

      await trigger.trigger('click')
      await flushPromises()

      expect(trigger.attributes('aria-expanded')).toBe('true')
      const field = wrapper.find('[data-slot="combobox-content"] input')
      expect(field.attributes('aria-label')).toBe('Search…')

      await field.setValue('do')
      await flushPromises()
      expect(options(wrapper)).toEqual(['Todo', 'Done'])

      await choose(wrapper, 0)
      expect(wrapper.emitted('update:modelValue')).toEqual([['todo']])
      expect(wrapper.find('[data-slot="combobox-value-text"]').text()).toBe('Todo')
      wrapper.unmount()
    })

    test('the input starts empty each time the list opens', async () => {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, inputInContent: true, defaultValue: 'todo' }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find('[data-slot="combobox-trigger"]').trigger('click')
      await flushPromises()

      expect((wrapper.find('[data-slot="combobox-content"] input').element as HTMLInputElement).value).toBe('')
      expect(options(wrapper)).toHaveLength(items.length)
      wrapper.unmount()
    })

    test('emits focus and blur as the list opens and closes', async () => {
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, inputInContent: true }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find('[data-slot="combobox-trigger"]').trigger('click')
      await flushPromises()
      await choose(wrapper, 1)

      expect(wrapper.emitted()).toMatchObject({ focus: [[{ type: 'focus' }]], blur: [[{ type: 'blur' }]] })
      wrapper.unmount()
    })
  })

  describe('virtualize', () => {
    test('renders a window of the rows and gives each its position', async () => {
      const many = Array.from({ length: 1000 }, (_, index) => ({ label: `Item ${index + 1}`, value: `item-${index + 1}` }))
      const wrapper = mountOpen({ props: { items: many, virtualize: { estimate: () => 32 } } })
      await flushPromises()

      const rows = wrapper.findAll('[data-slot="combobox-item"]')
      expect(rows.length).toBeGreaterThan(0)
      expect(rows.length).toBeLessThan(many.length)
      expect(rows[0]!.attributes('aria-posinset')).toBe('1')
      expect(rows[0]!.attributes('aria-setsize')).toBe('1000')
      wrapper.unmount()
    })

    test('filters every item, not only the rendered rows', async () => {
      const many = Array.from({ length: 1000 }, (_, index) => ({ label: `Item ${index + 1}`, value: `item-${index + 1}` }))
      const wrapper = mountOpen({ props: { items: many, virtualize: true } })
      await flushPromises()

      await wrapper.find(input).setValue('Item 999')
      await flushPromises()

      expect(options(wrapper)).toEqual(['Item 999'])
      wrapper.unmount()
    })

    test('gives the empty query rows the height of a description', async () => {
      const height = async (props: Record<string, any>) => {
        const wrapper = mountOpen({ props: { items: ['a', 'b'], virtualize: true, ...props } })
        await flushPromises()
        const value = Number.parseFloat((wrapper.find('[data-slot="combobox-item"]').element as HTMLElement).style.height)
        wrapper.unmount()
        return value
      }

      expect(await height({ emptyItems: [{ value: 'r', label: 'Recent', description: 'Opened today' }] })).toBeGreaterThan(await height({}))
    })
  })

  describe('controller', () => {
    test('drives the value, the text and the list', async () => {
      const controller = createComboboxController<string>()
      const wrapper = mount(Combobox, { attachTo: document.body, props: { items, controller }, attrs: { 'aria-label': 'Status' } })
      await flushPromises()

      controller.setValue('done')
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')).toEqual([['done']])
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('imperative')

      controller.setOpen(true)
      await flushPromises()
      expect(wrapper.find(input).attributes('aria-expanded')).toBe('true')

      controller.setQuery('back')
      await flushPromises()
      expect(options(wrapper)).toEqual(['Backlog'])
      wrapper.unmount()
    })
  })

  describe('label', () => {
    test('the Field label points at the input', async () => {
      const wrapper = await renderForm({
        slotVars: {
          items: ['Option 1', 'Option 2']
        },
        slotTemplate: `
        <UField name="value" label="Label">
          <UCombobox :items="items" />
        </UField>
        `
      })

      const field = wrapper.find(input)
      expect(wrapper.find('label').attributes('for')).toBe(field.attributes('id'))
    })

    test('with inputInContent, the trigger is named by the Field label', async () => {
      const wrapper = await renderForm({
        slotVars: {
          items: ['Option 1', 'Option 2']
        },
        slotTemplate: `
        <UField name="value" label="Label">
          <UCombobox :items="items" input-in-content />
        </UField>
        `
      })

      // The label names the trigger with the value it shows, and a press on it focuses the trigger through UI SDK, without `for`
      const trigger = wrapper.find('[data-slot="combobox-trigger"]')
      const label = wrapper.find('label')
      expect(trigger.attributes('aria-labelledby')).toBe(`${label.attributes('id')} ${trigger.attributes('id')}`)
      expect(label.text()).toBe('Label')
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
        <UField name="value">
          <UCombobox id="input" v-model="state.value" :items="items" default-open />
        </UField>
        `
      })

      return wrapper
    }

    async function open(wrapper: Awaited<ReturnType<typeof createForm>>) {
      const field = wrapper.find(input)
      if (field.attributes('aria-expanded') !== 'true') {
        await field.trigger('click')
        await flushPromises()
      }
    }

    test('validate on blur works', async () => {
      const wrapper = await createForm(['blur'])
      await flushPromises()
      const field = wrapper.find(input)

      await wrapper.findAll('[data-slot="combobox-item"]')[0]!.trigger('click')
      await field.trigger('blur')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await open(wrapper)
      await wrapper.findAll('[data-slot="combobox-item"]')[1]!.trigger('click')
      await field.trigger('blur')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test.each(['change', 'input'] as const)('validate on %s works', async (event) => {
      const wrapper = await createForm([event])
      await flushPromises()

      await wrapper.findAll('[data-slot="combobox-item"]')[0]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await open(wrapper)
      await wrapper.findAll('[data-slot="combobox-item"]')[1]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('submits its value under its name, one entry per value with multiple', async () => {
      const wrapper = mount(Combobox, { props: { items, name: 'status', multiple: true, modelValue: ['backlog', 'todo'] }, attrs: { 'aria-label': 'Status' } })

      expect(wrapper.findAll('input[type="hidden"][name="status"]').map(hidden => hidden.attributes('value'))).toEqual(['backlog', 'todo'])
    })

    test('should have the correct types', () => {
      // with object item
      expectEmitPayloadType('update:modelValue', () => Combobox({
        items: [{ label: 'foo', value: 'bar' }]
      })).toEqualTypeOf<[string | null]>()

      // with string item
      expectEmitPayloadType('update:modelValue', () => Combobox({
        items: ['foo']
      })).toEqualTypeOf<[string | null]>()

      // with groups
      expectEmitPayloadType('update:modelValue', () => Combobox({
        items: [{ type: 'group' as const, items: ['foo'] }]
      })).toEqualTypeOf<[string | null]>()

      // with mixed value types
      expectEmitPayloadType('update:modelValue', () => Combobox({
        items: [{ label: 'foo', value: 1 }, { label: 'bar', value: 'bar' }]
      })).toEqualTypeOf<[string | number | null]>()

      // with multiple
      expectEmitPayloadType('update:modelValue', () => Combobox({
        items: [{ label: 'foo', value: 'bar' }],
        multiple: true
      })).toEqualTypeOf<[string[]]>()

      // with custom fields
      const users: ComboboxItem<string, { email: string }>[] = [{ label: 'Ada', value: 'ada', email: 'ada@example.com' }]
      expectEmitPayloadType('update:modelValue', () => Combobox({
        items: users
      })).toEqualTypeOf<[string | null]>()
    })
  })
})
