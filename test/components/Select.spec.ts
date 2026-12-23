import { describe, it, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { flushPromises, mount } from '@vue/test-utils'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { UButtonGroup, UButton } from '#components'
import { createSelectController } from '../../src/runtime/composables/controllers'
import Select from '../../src/runtime/components/Select.vue'
import { buttonGroupVariantRoot } from '../../src/runtime/theme/button-group'
import type { SelectItem } from '../../src/runtime/components/Select.vue'
import { renderForm } from '../utils/form'
import type { FormInputEvents } from '../../src/module'
import { expectEmitPayloadType } from '../utils/types'

describe('Select', () => {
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
  ] satisfies SelectItem[]

  const props = { open: true, items }

  renderEach(Select, [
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
    ['with itemToValue', { props: { ...props, items: [{ label: 'Ada', value: { id: 1 } }], itemToValue: (value: { id: number }) => String(value.id), modelValue: { id: 1 } } }],
    ['with id', { props: { ...props, id: 'id' } }],
    ['with name', { props: { ...props, name: 'name' } }],
    ['with name and multiple', { props: { ...props, name: 'name', multiple: true, modelValue: ['backlog', 'todo'] } }],
    ['with placeholder', { props: { ...props, placeholder: 'Select a status' } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with readOnly', { props: { ...props, readOnly: true } }],
    ['with required', { props: { ...props, required: true } }],
    ['with input', { props: { ...props, input: true } }],
    ['with input placeholder', { props: { ...props, input: { placeholder: 'Find a status...' } } }],
    ['with input icon', { props: { ...props, input: { icon: 'i-lucide-search' } } }],
    ['with query', { props: { ...props, input: true, query: 'do' } }],
    ['with query and no match', { props: { ...props, input: true, query: 'zz' } }],
    ['with filter false', { props: { ...props, input: true, query: 'zz', filter: false as const } }],
    ['with clear', { props: { ...props, clear: true, modelValue: 'backlog' } }],
    ['with clear and clearIcon', { props: { ...props, clear: true, clearIcon: 'i-lucide-x', modelValue: 'backlog' } }],
    ['with clear and no value', { props: { ...props, clear: true } }],
    ['with clear keepMounted and no value', { props: { ...props, clear: { keepMounted: true } } }],
    ['with selectAll', { props: { ...props, multiple: true, selectAll: true, modelValue: ['backlog'] } }],
    ['with selectAll label', { props: { ...props, multiple: true, selectAll: { label: 'Every status', class: 'font-medium' } } }],
    ['with valueIcon', { props: { ...props, valueIcon: true, modelValue: 'backlog' } }],
    ['with item mirror', { props: { ...props, items: [{ label: 'Start', value: 'start', icon: 'i-lucide-text-align-start', mirror: true }] } }],
    ['with maxLabels and getMoreLabel', { props: { ...props, multiple: true, modelValue: ['backlog', 'todo', 'done'], maxLabels: 1, getMoreLabel: (count: number) => `${count} more` } }],
    ['with emptyItems', { props: { ...props, input: true, emptyItems: ['Recent'] } }],
    ['with virtualFocus', { props: { ...props, virtualFocus: true } }],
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
    ['with ariaLabel', { props, attrs: { 'aria-label': 'Aria label' } }],
    ['with class', { props: { ...props, class: 'w-48' } }],
    ['with ui', { props: { ...props, ui: { trigger: 'rounded-full', list: 'p-2' } } }],
    // Slots
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { props, slots: { trailing: () => 'Trailing slot' } }],
    ['with item slot', { props, slots: { item: () => 'Item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'Item leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'Item label slot' } }],
    ['with item-description slot', { props: { ...props, items: itemsWithDescription }, slots: { 'item-description': () => 'Item description slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Item trailing slot' } }],
    ['with status slot', { props, slots: { status: ({ count }: { count: number }) => `${count} shown` } }],
    ['with select-all slot', { props: { ...props, multiple: true, selectAll: true }, slots: { 'select-all': () => 'Select all slot' } }],
    ['with empty slot', { props: { ...props, input: true, query: 'zz' }, slots: { empty: () => 'Empty slot' } }],
    ['with content-top slot', { props, slots: { 'content-top': () => 'Content top slot' } }],
    ['with content-bottom slot', { props, slots: { 'content-bottom': () => 'Content bottom slot' } }]
  ])

  // Chooses an option the way a pointer does
  async function choose(wrapper: ReturnType<typeof mount>, index: number) {
    await wrapper.findAll('[role="option"]')[index]!.trigger('click')
    await flushPromises()
  }

  function mountOpen(options: Record<string, any> = {}) {
    return mount(Select, { attachTo: document.body, ...options, props: { items, defaultOpen: true, ...options.props }, attrs: { 'aria-label': 'Status', ...options.attrs } })
  }

  describe('virtualize', () => {
    test('renders a window of the rows and gives each its position', async () => {
      const many = Array.from({ length: 1000 }, (_, index) => ({ label: `Item ${index + 1}`, value: `item-${index + 1}` }))
      const wrapper = mountOpen({ props: { items: many, virtualize: { estimate: () => 32 } } })
      await flushPromises()

      const options = wrapper.findAll('[role="option"]')
      expect(options.length).toBeGreaterThan(0)
      expect(options.length).toBeLessThan(many.length)
      expect(options[0]!.attributes('aria-posinset')).toBe('1')
      expect(options[0]!.attributes('aria-setsize')).toBe('1000')
      wrapper.unmount()
    })

    test('keeps the focused row rendered once it is scrolled out of view', async () => {
      const many = Array.from({ length: 1000 }, (_, index) => ({ label: `Item ${index + 1}`, value: `item-${index + 1}` }))
      const wrapper = mountOpen({ props: { items: many, virtualize: { estimate: () => 32 } } })
      await flushPromises()
      const list = wrapper.find('[data-slot="select-list"]')

      await wrapper.findAll('[role="option"]')[0]!.trigger('focusin')
      Object.defineProperties(list.element, { scrollTop: { value: 16000 }, clientHeight: { value: 320 } })
      await list.trigger('scroll')

      const options = wrapper.findAll('[role="option"]')
      expect(options[0]!.text()).toBe('Item 1')
      expect(options[1]!.attributes('aria-posinset')).toBe('497')
      wrapper.unmount()
    })
  })

  describe('data-slot', () => {
    test('follows the UI SDK parts, with ours as `select-<key>`', async () => {
      const wrapper = mountOpen({ props: { input: { icon: 'i-lucide-search' }, clear: true, arrow: true, icon: 'i-lucide-search', defaultValue: 'backlog', items: [...groups, { label: 'Other', value: 'other', description: 'Description' }] } })
      await flushPromises()

      const slots = new Set(wrapper.findAll('[data-slot]').map(element => element.attributes('data-slot')))

      expect([...slots].sort()).toEqual([
        // The icon of the clear button, a `UButton`
        'button-leading-icon',
        'select',
        'select-arrow',
        'select-clear',
        'select-content',
        'select-empty',
        'select-form-input',
        'select-group',
        'select-group-label',
        'select-input',
        'select-input-group',
        'select-input-icon',
        'select-item',
        'select-item-description',
        'select-item-icon',
        'select-item-indicator',
        'select-item-text',
        'select-item-trailing',
        'select-item-wrapper',
        'select-leading',
        'select-leading-icon',
        'select-list',
        'select-separator',
        'select-trailing',
        'select-trailing-icon',
        'select-trigger',
        'select-value'
      ])

      wrapper.unmount()
    })

    test('the optional parts follow them too', async () => {
      const wrapper = mountOpen({ props: { multiple: true, selectAll: true, valueIcon: true, defaultValue: ['backlog'] }, slots: { status: () => 'Status' } })
      await flushPromises()

      const slots = new Set(wrapper.findAll('[data-slot]').map(element => element.attributes('data-slot')))

      expect([...slots]).toEqual(expect.arrayContaining(['select-select-all', 'select-select-all-indicator', 'select-status', 'select-value-icon']))
      wrapper.unmount()
    })

    test('`class` lands on the root and the other attributes on the trigger', () => {
      const wrapper = mount(Select, { props: { items, class: 'w-48' }, attrs: { 'aria-label': 'Status', 'data-agent-confirm': '' } })

      expect(wrapper.find('[data-slot="select"]').classes()).toContain('w-48')
      expect(wrapper.find('[data-slot="select-trigger"]').attributes()).toMatchObject({ 'aria-label': 'Status', 'data-agent-confirm': '' })
      expect(wrapper.find('[data-slot="select-trigger"]').classes()).not.toContain('w-48')
    })

    test('`style` lands on the root with `class`', () => {
      const wrapper = mount(Select, { props: { items, class: 'w-48' }, attrs: { 'aria-label': 'Status', 'style': 'width: 300px' } })

      expect(wrapper.find('[data-slot="select"]').attributes('style')).toBe('width: 300px;')
      expect(wrapper.find('[data-slot="select-trigger"]').attributes('style')).toBeUndefined()
    })
  })

  // UI SDK's root renders a bare content of its own when it doesn't find ours among its children
  describe('content', () => {
    test('renders once on the first render', () => {
      const wrapper = mountOpen()

      expect(document.body.querySelectorAll('[data-slot="select-content"]')).toHaveLength(1)
      wrapper.unmount()
    })

    test('renders once on the server', async () => {
      const html = await renderToString(createSSRApp({ render: () => h(Select as any, { items, 'defaultOpen': true, 'aria-label': 'Status' }) }))

      expect(html.match(/data-slot="select-content"/g)).toHaveLength(1)
    })
  })

  it('with trailing false should not render trailing section', () => {
    const wrapper = mount(Select, { props: { ...props, trailing: false } })

    expect(wrapper.find('[data-slot="select-trailing"]').exists()).toBe(false)
    expect(wrapper.find('[data-slot="select-trailing-icon"]').exists()).toBe(false)
  })

  describe('`item` slot prop', () => {
    const triggerSlots = ['leading', 'default', 'trailing'] as const

    function renderTriggerSlots(mountProps: Record<string, any>) {
      const received: Record<string, unknown> = {}

      mount(Select, {
        props: { items, ...mountProps },
        slots: Object.fromEntries(triggerSlots.map(name => [name, (slotProps: any) => {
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
      expect(renderTriggerSlots(mountProps)).toStrictEqual({ leading: expected, default: expected, trailing: expected })
    })

    test('finds the item inside groups', () => {
      expect(renderTriggerSlots({ items: groups, modelValue: 'done' }).default).toStrictEqual(items[3])
    })

    test('finds an object value with itemToValue', () => {
      const users = [{ label: 'Ada', value: { id: 1 } }, { label: 'Bo', value: { id: 2 } }]

      expect(renderTriggerSlots({ items: users, itemToValue: (value: { id: number }) => String(value.id), modelValue: { id: 2 } }).default).toStrictEqual(users[1])
    })

    test('follows an uncontrolled choice', async () => {
      let received: unknown
      const wrapper = mountOpen({ slots: { default: (slotProps: any) => {
        received = slotProps.item
        return ''
      } } })
      await flushPromises()

      await choose(wrapper, 3)

      expect(received).toStrictEqual(items[3])
      wrapper.unmount()
    })
  })

  describe('item slots', () => {
    test('receive the item as an object, its index and `selected`', async () => {
      const received: any[] = []
      const wrapper = mountOpen({ props: { items: ['Apple', 'Banana'], defaultValue: 'Banana' }, slots: { 'item-label': (slotProps: any) => {
        received.push(slotProps)
        return slotProps.item.label
      } } })
      await flushPromises()

      expect(received.slice(-2)).toMatchObject([
        { item: { value: 'Apple', label: 'Apple' }, index: 0, selected: false, matched: false },
        { item: { value: 'Banana', label: 'Banana' }, index: 1, selected: true, matched: false }
      ])
      wrapper.unmount()
    })

    test('`item-label` receives the label in segments, marked where the search matched', async () => {
      let received: any
      const wrapper = mountOpen({ props: { items: ['Apple', 'Banana'], input: true, query: 'nan' }, slots: { 'item-label': (slotProps: any) => {
        received = slotProps
        return slotProps.item.label
      } } })
      await flushPromises()

      expect(received.matched).toBe(true)
      expect(received.segments).toEqual([{ text: 'Ba', match: false }, { text: 'nan', match: true }, { text: 'a', match: false }])
      wrapper.unmount()
    })
  })

  describe('trigger slots', () => {
    test('the default slot receives the labels of the selection', () => {
      let received: any
      mount(Select, { props: { items, multiple: true, modelValue: ['backlog', 'done'] }, slots: { default: (slotProps: any) => {
        received = slotProps
        return ''
      } } })

      expect(received).toMatchObject({ label: 'Backlog, Done', labels: ['Backlog', 'Done'], open: false })
    })
  })

  describe('value', () => {
    test('maxLabels counts the labels past it with getMoreLabel', () => {
      const wrapper = mount(Select, { props: { items, multiple: true, modelValue: ['backlog', 'todo', 'done'], maxLabels: 1, getMoreLabel: (count: number) => `${count} more` } })

      expect(wrapper.find('[data-slot="select-value"]').text()).toBe('Backlog and 2 more')
    })
  })

  describe('select all', () => {
    test('is not rendered without multiple', async () => {
      const wrapper = mountOpen({ props: { selectAll: true } })
      await flushPromises()

      expect(wrapper.find('[data-slot="select-select-all"]').exists()).toBe(false)
      expect(wrapper.find('[data-slot="select-separator"]').exists()).toBe(false)
      wrapper.unmount()
    })

    test('is not rendered in a virtualized list', async () => {
      const wrapper = mountOpen({ props: { multiple: true, selectAll: true, virtualize: true } })
      await flushPromises()

      expect(wrapper.find('[data-slot="select-select-all"]').exists()).toBe(false)
      wrapper.unmount()
    })

    test('selects every enabled item, then clears them', async () => {
      const wrapper = mountOpen({ props: { multiple: true, selectAll: true, items: [...items.slice(0, 3), { label: 'Disabled', value: 'disabled', disabled: true }] } })
      await flushPromises()
      const selectAll = wrapper.find('[data-slot="select-select-all"]')

      expect(selectAll.attributes('data-unchecked')).toBe('')

      await selectAll.trigger('click')
      await flushPromises()
      expect(selectAll.attributes('aria-checked')).toBe('true')

      await selectAll.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[['backlog', 'todo', 'in_progress']], [[]]])
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('item-press')
      wrapper.unmount()
    })

    test('is mixed while some items are selected', async () => {
      const wrapper = mountOpen({ props: { multiple: true, selectAll: true, defaultValue: ['backlog'] } })
      await flushPromises()

      expect(wrapper.find('[data-slot="select-select-all"]').attributes('aria-checked')).toBe('mixed')
      wrapper.unmount()
    })

    test('renders no option for a group, which takes the parts', async () => {
      const wrapper = mountOpen({ props: { multiple: true, items: [{ type: 'group', label: 'Open', selectAll: true, items: items.slice(0, 3) } as any] } })
      await flushPromises()

      expect(wrapper.find('[data-slot="select-select-all"]').exists()).toBe(false)
      wrapper.unmount()
    })

    test('the slot replaces the label and the indicator, with the state of the option', async () => {
      const slot = vi.fn(({ state }: any) => `${state.indeterminate ? 'Some' : 'None'} selected`)
      const wrapper = mountOpen({ props: { multiple: true, selectAll: { label: 'Every status', class: 'font-medium' }, defaultValue: ['backlog'] }, slots: { 'select-all': slot } })
      await flushPromises()
      const selectAll = wrapper.find('[data-slot="select-select-all"]')

      expect(selectAll.text()).toBe('Some selected')
      expect(selectAll.classes()).toContain('font-medium')
      expect(selectAll.find('[data-slot="select-select-all-indicator"]').exists()).toBe(false)
      const { state } = slot.mock.lastCall![0] as any
      expect([state.checked, state.indeterminate, state.disabled]).toEqual([false, true, false])
      wrapper.unmount()
    })
  })

  describe('status slot', () => {
    test('renders a live region with the status and the count', async () => {
      let received: any
      const wrapper = mountOpen({ props: { status: 'loading' }, slots: { status: (slotProps: any) => {
        received = slotProps
        return 'Loading'
      } } })
      await flushPromises()

      expect(received).toMatchObject({ status: 'loading', loading: true, count: items.length })
      expect(wrapper.find('[data-slot="select-status"]').attributes('data-loading')).toBe('')
      expect(wrapper.find('[data-slot="select-list"]').attributes('aria-busy')).toBe('true')
      wrapper.unmount()
    })

    test('is not rendered without the slot', async () => {
      const wrapper = mountOpen()
      await flushPromises()

      expect(wrapper.find('[data-slot="select-status"]').exists()).toBe(false)
      wrapper.unmount()
    })
  })

  describe('controller', () => {
    test('sets the value, clears it and opens the list', async () => {
      const controller = createSelectController<string>()
      const wrapper = mount(Select, { attachTo: document.body, props: { items, controller }, attrs: { 'aria-label': 'Status' } })

      controller.setValue('todo')
      await flushPromises()
      expect(wrapper.find('[data-slot="select-value"]').text()).toBe('Todo')
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('imperative')

      controller.clear()
      controller.setOpen(true)
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([['todo'], [null]])
      expect(wrapper.find('[data-slot="select-trigger"]').attributes('aria-expanded')).toBe('true')
      wrapper.unmount()
    })
  })

  it('passes the item state to the item slots and the trigger state to the trigger slots', async () => {
    const wrapper = mount(Select, {
      attachTo: document.body,
      props: { items: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b', disabled: true }, { label: 'C', value: 'c' }], defaultOpen: true, required: true },
      attrs: { 'aria-label': 'Letter' },
      slots: {
        'item-label': ({ item, highlighted, disabled, selected }: any) => `${item.label}:${highlighted}:${disabled}:${selected}`,
        'default': ({ open, required, placeholder }: any) => `${open}:${required}:${placeholder}`
      }
    })
    await flushPromises()

    await wrapper.findAll('[role="option"]')[0]!.trigger('pointermove')
    await flushPromises()
    expect(wrapper.findAll('[role="option"]').map(option => option.text())).toEqual(['A:true:false:false', 'B:false:true:false', 'C:false:false:false'])
    expect(wrapper.find('[data-slot="select-value"]').text()).toBe('true:true:true')
    wrapper.unmount()
  })

  it('rounds its corners inside a ButtonGroup', async () => {
    const wrapper = await mountSuspended({
      components: { UButtonGroup, UButton, USelect: Select },
      template: `<UButtonGroup><UButton label="Button" /><USelect multiple aria-label="Status" /></UButtonGroup>`
    })

    expect(wrapper.get('div[data-slot="select"]').classes()).toEqual(expect.arrayContaining(buttonGroupVariantRoot.buttonGroup.horizontal.root.split(' ')))
  })

  // `import.meta.dev` is off in the Nuxt test build
  it.skipIf(import.meta.dev === false)('warns once about an item without a `value`', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const items = [{ label: 'Ada' }, { label: 'Grace' }] as any

    mount(Select, { props: { items } })
    mount(Select, { props: { items } })

    expect(warn.mock.calls.filter(([message]) => String(message).includes('Select: an item has no `value`'))).toHaveLength(1)
    warn.mockRestore()
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Select, {
      props: {
        ...props,
        modelValue: 'backlog',
        required: true,
        input: true,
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

  describe('it should display correct label', () => {
    test.each([null, undefined])('empty model value %s should display placeholder', (modelValue) => {
      const wrapper = mount(Select, { props: { items, modelValue, placeholder: 'Select an item' } })

      expect(wrapper.text()).toBe('Select an item')
    })

    test('with string array and string value', () => {
      const wrapper = mount(Select, { props: { items: ['Apple', 'Banana', 'Cherry'], modelValue: 'Banana' } })

      expect(wrapper.text()).toBe('Banana')
    })

    test('with multiple values', () => {
      const wrapper = mount(Select, { props: { items, multiple: true, modelValue: ['backlog', 'done'] } })

      expect(wrapper.text()).toBe('Backlog, Done')
    })

    test('with multiple and empty array value should display placeholder', () => {
      const wrapper = mount(Select, { props: { items, multiple: true, modelValue: [], placeholder: 'Select items' } })

      expect(wrapper.text()).toBe('Select items')
    })

    test('with a number value', () => {
      const wrapper = mount(Select, { props: { items: [{ label: 'John Doe', value: 0 }, { label: 'John Lennon', value: 1 }], modelValue: 0 } })

      expect(wrapper.text()).toBe('John Doe')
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

    test('a canceled valueChange keeps the value', async () => {
      const wrapper = mountOpen({ props: { onValueChange: (_: unknown, details: any) => details.cancel() } })
      await flushPromises()

      await choose(wrapper, 1)

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(wrapper.emitted('change')).toBeUndefined()
      wrapper.unmount()
    })

    test('multiple toggles values and keeps the list open', async () => {
      const wrapper = mountOpen({ props: { multiple: true, defaultValue: ['backlog'] } })
      await flushPromises()

      await choose(wrapper, 1)
      await choose(wrapper, 0)

      expect(wrapper.emitted('update:modelValue')).toEqual([[['backlog', 'todo']], [['todo']]])
      expect(wrapper.find('[data-slot="select-trigger"]').attributes('aria-expanded')).toBe('true')
      wrapper.unmount()
    })

    test('change event', async () => {
      const wrapper = mountOpen()
      await flushPromises()

      await choose(wrapper, 1)

      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
      wrapper.unmount()
    })

    test('update:open, focus and blur events', async () => {
      const wrapper = mount(Select, { attachTo: document.body, props: { items }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find('[data-slot="select-trigger"]').trigger('click')
      await flushPromises()
      await choose(wrapper, 1)

      expect(wrapper.emitted('update:open')).toEqual([[true], [false]])
      expect(wrapper.emitted()).toMatchObject({ focus: [[{ type: 'focus' }]], blur: [[{ type: 'blur' }]] })
      expect((wrapper.emitted('openChange')![1]![1] as any).reason).toBe('item-press')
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
      const wrapper = mount(Select, { attachTo: document.body, props: { items, clear: true, defaultValue: 'todo', modelModifiers: { optional: true } }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find('[data-slot="select-clear"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[undefined]])
      wrapper.unmount()
    })
  })

  describe('clear', () => {
    it('does not render the clear button without a value', () => {
      const wrapper = mount(Select, { props: { items, clear: true } })

      expect(wrapper.find('[data-slot="select-clear"]').exists()).toBe(false)
    })

    it('does not render the clear button when disabled', () => {
      const wrapper = mount(Select, { props: { items, modelValue: 'backlog', clear: true, disabled: true } })

      expect(wrapper.find('[data-slot="select-clear"]').exists()).toBe(false)
    })

    it('sits beside the trigger, named, and clears to null', async () => {
      const wrapper = mount(Select, { attachTo: document.body, props: { items, defaultValue: 'backlog', clear: true }, attrs: { 'aria-label': 'Status' } })
      const clear = wrapper.find('[data-slot="select-clear"]')

      expect(clear.element.parentElement).toBe(wrapper.find('[data-slot="select"]').element)
      expect(clear.attributes('aria-label')).toBe('Clear')

      await clear.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[null]])
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('clear-press')
      expect(wrapper.find('[data-slot="select-clear"]').exists()).toBe(false)
      wrapper.unmount()
    })

    it('runs a caller\'s `onClick` and still clears', async () => {
      const onClick = vi.fn()
      const wrapper = mount(Select, { attachTo: document.body, props: { items, defaultValue: 'backlog', clear: { onClick } }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find('[data-slot="select-clear"]').trigger('click')
      await flushPromises()

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(wrapper.emitted('update:modelValue')).toEqual([[null]])
      wrapper.unmount()
    })

    it('stays in the page without a value with keepMounted', () => {
      const wrapper = mount(Select, { props: { items, clear: { keepMounted: true } } })

      expect(wrapper.find('[data-slot="select-clear"]').exists()).toBe(true)
    })

    it('clears to an empty array with multiple', async () => {
      const wrapper = mount(Select, { attachTo: document.body, props: { items, multiple: true, defaultValue: ['backlog', 'todo'], clear: true }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find('[data-slot="select-clear"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([[[]]])
      wrapper.unmount()
    })
  })

  describe('search input', () => {
    test('is not rendered by default', async () => {
      const wrapper = mountOpen()
      await flushPromises()

      expect(wrapper.find('[data-slot="select-input"]').exists()).toBe(false)
      wrapper.unmount()
    })

    test('is named and filters the list', async () => {
      const wrapper = mountOpen({ props: { input: true } })
      await flushPromises()
      const input = wrapper.find('[data-slot="select-input"]')

      expect(input.attributes('aria-label')).toBe('Search…')

      await input.setValue('do')
      await flushPromises()

      expect(wrapper.findAll('[role="option"]').map(option => option.text())).toEqual(['Todo', 'Done'])
      expect(wrapper.emitted('update:query')).toEqual([['do']])
      expect((wrapper.emitted('queryChange')![0]![1] as any).reason).toBe('input-change')
      wrapper.unmount()
    })

    test('matches keywords', async () => {
      const wrapper = mountOpen({ props: { input: true, items: [{ label: 'Pro', value: 'pro', keywords: ['team'] }, { label: 'Free', value: 'free' }] } })
      await flushPromises()

      await wrapper.find('[data-slot="select-input"]').setValue('team')
      await flushPromises()

      expect(wrapper.findAll('[role="option"]').map(option => option.text())).toEqual(['Pro'])
      wrapper.unmount()
    })

    test('shows the empty message when nothing matches', async () => {
      const wrapper = mountOpen({ props: { input: true } })
      await flushPromises()

      await wrapper.find('[data-slot="select-input"]').setValue('zz')
      await flushPromises()

      expect(wrapper.findAll('[role="option"]')).toHaveLength(0)
      expect(wrapper.find('[data-slot="select-empty"]').text()).toBe('No matching data')
      wrapper.unmount()
    })

    test('hides the groups with no match', async () => {
      const wrapper = mountOpen({ props: { input: true, items: groups } })
      await flushPromises()

      await wrapper.find('[data-slot="select-input"]').setValue('done')
      await flushPromises()

      expect(wrapper.findAll('[data-slot="select-group-label"]').map(label => label.text())).toEqual(['Closed'])
      wrapper.unmount()
    })

    test('marks what matched in the label', async () => {
      const wrapper = mountOpen({ props: { input: true } })
      await flushPromises()

      await wrapper.find('[data-slot="select-input"]').setValue('do')
      await flushPromises()

      expect(wrapper.findAll('mark').map(mark => mark.text())).toEqual(['do', 'Do'])
      expect(wrapper.find('[data-slot="select-item-text"]').attributes('data-matched')).toBe('')
      wrapper.unmount()
    })

    test('shows emptyItems until the search has text', async () => {
      const wrapper = mountOpen({ props: { input: true, emptyItems: ['Todo'] } })
      await flushPromises()

      expect(wrapper.findAll('[role="option"]').map(option => option.text())).toEqual(['Todo'])

      await wrapper.find('[data-slot="select-input"]').setValue('b')
      await flushPromises()

      expect(wrapper.findAll('[role="option"]').map(option => option.text())).toEqual(['Backlog'])
      wrapper.unmount()
    })

    test('keeps every item with filter false', async () => {
      const wrapper = mountOpen({ props: { input: true, filter: false } })
      await flushPromises()

      await wrapper.find('[data-slot="select-input"]').setValue('zz')
      await flushPromises()

      expect(wrapper.findAll('[role="option"]')).toHaveLength(items.length)
      wrapper.unmount()
    })
  })

  describe('label', () => {
    test('clicking the Field label opens the list', async () => {
      const wrapper = await renderForm({
        slotVars: {
          items: ['Option 1', 'Option 2']
        },
        slotTemplate: `
        <UField name="value" label="Label">
          <USelect :items="items" />
        </UField>
        `
      })

      const trigger = wrapper.find('[data-slot="select-trigger"]')
      expect(trigger.attributes('aria-expanded')).toBe('false')
      expect(wrapper.find('label').attributes('for')).toBe(trigger.attributes('id'))

      // A native `<label for>` click forwards a `click` to the trigger, with no `pointerdown`
      await trigger.trigger('click')
      await flushPromises()

      expect(trigger.attributes('aria-expanded')).toBe('true')
    })

    test('is named by the Field label', async () => {
      const wrapper = await renderForm({
        slotVars: {
          items: ['Option 1', 'Option 2']
        },
        slotTemplate: `
        <UField name="value" label="Label">
          <USelect :items="items" />
        </UField>
        `
      })

      const labelledby = wrapper.find('[data-slot="select-trigger"]').attributes('aria-labelledby')
      expect(labelledby).toBeTruthy()
      expect(wrapper.find(`[id="${labelledby}"]`).text()).toBe('Label')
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
          <USelect id="input" v-model="state.value" :items="items" default-open />
        </UField>
        `
      })

      return wrapper
    }

    async function open(wrapper: Awaited<ReturnType<typeof createForm>>) {
      const trigger = wrapper.find('[data-slot="select-trigger"]')
      if (trigger.attributes('aria-expanded') !== 'true') {
        await trigger.trigger('click')
        await flushPromises()
      }
    }

    test('validate on blur works', async () => {
      const wrapper = await createForm(['blur'])
      await flushPromises()

      await wrapper.findAll('[role="option"]')[0]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await open(wrapper)
      await wrapper.findAll('[role="option"]')[1]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test.each(['change', 'input'] as const)('validate on %s works', async (event) => {
      const wrapper = await createForm([event])
      await flushPromises()

      await wrapper.findAll('[role="option"]')[0]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await open(wrapper)
      await wrapper.findAll('[role="option"]')[1]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('submits its value under its name', async () => {
      const wrapper = mount(Select, { props: { items, name: 'status', multiple: true, modelValue: ['backlog', 'todo'] }, attrs: { 'aria-label': 'Status' } })

      expect(wrapper.findAll('input[type="hidden"][name="status"]').map(input => input.attributes('value'))).toEqual(['backlog', 'todo'])
    })

    test('should have the correct types', () => {
      // with object item
      expectEmitPayloadType('update:modelValue', () => Select({
        items: [{ label: 'foo', value: 'bar' }]
      })).toEqualTypeOf<[string | null]>()

      // with string item
      expectEmitPayloadType('update:modelValue', () => Select({
        items: ['foo']
      })).toEqualTypeOf<[string | null]>()

      // with groups
      expectEmitPayloadType('update:modelValue', () => Select({
        items: [{ type: 'group' as const, items: ['foo'] }]
      })).toEqualTypeOf<[string | null]>()

      // with mixed value types
      expectEmitPayloadType('update:modelValue', () => Select({
        items: [{ label: 'foo', value: 1 }, { label: 'bar', value: 'bar' }]
      })).toEqualTypeOf<[string | number | null]>()

      // with multiple
      expectEmitPayloadType('update:modelValue', () => Select({
        items: [{ label: 'foo', value: 'bar' }],
        multiple: true
      })).toEqualTypeOf<[string[]]>()

      // with custom fields
      const users: SelectItem<string, { email: string }>[] = [{ label: 'Ada', value: 'ada', email: 'ada@example.com' }]
      expectEmitPayloadType('update:modelValue', () => Select({
        items: users
      })).toEqualTypeOf<[string | null]>()
    })
  })
})
