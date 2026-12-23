import { describe, it, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { flushPromises, mount } from '@vue/test-utils'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createListboxController } from '../../src/runtime/composables/controllers'
import Listbox from '../../src/runtime/components/Listbox.vue'
import type { ListboxItem } from '../../src/runtime/components/Listbox.vue'
import { renderForm } from '../utils/form'
import type { FormInputEvents } from '../../src/module'
import { expectEmitPayloadType } from '../utils/types'

describe('Listbox', () => {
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
  ] satisfies ListboxItem[]

  const props = { items }

  renderEach(Listbox, [
    // Props
    ['with items', { props }],
    ['with string items', { props: { ...props, items: ['Backlog', 'Todo'] } }],
    ['with groups and separators', { props: { ...props, items: groups } }],
    ['with items with description', { props: { ...props, items: itemsWithDescription } }],
    ['with items with avatar and chip', { props: { ...props, items: [{ label: 'Avatar', value: 'avatar', avatar: { src: 'https://github.com/benjamincanac.png' } }, { label: 'Chip', value: 'chip', chip: { color: 'success' as const } }] } }],
    ['with disabled item', { props: { ...props, items: [{ label: 'Disabled', value: 'disabled', disabled: true }] } }],
    ['with item mirror', { props: { ...props, items: [{ label: 'Start', value: 'start', icon: 'i-lucide-text-align-start', mirror: true }] } }],
    ['with modelValue', { props: { ...props, modelValue: 'backlog' } }],
    ['with defaultValue', { props: { ...props, defaultValue: 'backlog' } }],
    ['with multiple', { props: { ...props, multiple: true } }],
    ['with multiple and modelValue', { props: { ...props, multiple: true, modelValue: ['backlog', 'todo'] } }],
    ['with itemToValue', { props: { ...props, items: [{ label: 'Ada', value: { id: 1 } }], itemToValue: (value: { id: number }) => String(value.id), modelValue: { id: 1 } } }],
    ['with id', { props: { ...props, id: 'id' } }],
    ['with name', { props: { ...props, name: 'name' } }],
    ['with name and multiple', { props: { ...props, name: 'name', multiple: true, modelValue: ['backlog', 'todo'] } }],
    ['with orientation horizontal', { props: { ...props, orientation: 'horizontal' as const } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with readOnly', { props: { ...props, readOnly: true } }],
    ['with required', { props: { ...props, required: true } }],
    ['with no items', { props: { items: [] } }],
    ['with loading', { props: { ...props, loading: true } }],
    ['with loadingIcon', { props: { ...props, loading: true, loadingIcon: 'i-lucide-loader' } }],
    ['with selectedIcon', { props: { ...props, modelValue: 'backlog', selectedIcon: 'i-lucide-check-check' } }],
    ['with virtualize', { props: { ...props, virtualize: true } }],
    ['with highlight', { props: { ...props, highlight: true } }],
    ['with neutral highlight', { props: { ...props, color: 'neutral', highlight: true } }],
    ['with ariaLabel', { props, attrs: { 'aria-label': 'Aria label' } }],
    ['with class', { props: { ...props, class: 'w-48' } }],
    ['with ui', { props: { ...props, ui: { root: 'rounded-none', item: 'py-2' } } }],
    // Slots
    ['with item slot', { props, slots: { item: () => 'Item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'Item leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'Item label slot' } }],
    ['with item-description slot', { props: { ...props, items: itemsWithDescription }, slots: { 'item-description': () => 'Item description slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Item trailing slot' } }],
    ['with empty slot', { props: { items: [] }, slots: { empty: () => 'Empty slot' } }],
    ['with loading slot', { props: { ...props, loading: true }, slots: { loading: () => 'Loading slot' } }]
  ])

  // Chooses an option the way a pointer does
  async function choose(wrapper: ReturnType<typeof mount>, index: number) {
    await wrapper.findAll('[role="option"]')[index]!.trigger('click')
    await flushPromises()
  }

  function mountList(options: Record<string, any> = {}) {
    return mount(Listbox, { attachTo: document.body, ...options, props: { items, ...options.props }, attrs: { 'aria-label': 'Status', ...options.attrs } })
  }

  describe('virtualize', () => {
    const many = Array.from({ length: 1000 }, (_, index) => ({ label: `Item ${index + 1}`, value: `item-${index + 1}` }))

    test('renders a window of the rows and gives each its position', async () => {
      const wrapper = mountList({ props: { items: many, virtualize: { estimate: () => 32 } } })
      await flushPromises()

      const options = wrapper.findAll('[role="option"]')
      expect(options.length).toBeGreaterThan(0)
      expect(options.length).toBeLessThan(many.length)
      expect(options[0]!.attributes('aria-posinset')).toBe('1')
      expect(options[0]!.attributes('aria-setsize')).toBe('1000')
      wrapper.unmount()
    })

    test('measures the list before it scrolls and when it resizes', async () => {
      const observed: [ResizeObserverCallback, Element][] = []
      vi.stubGlobal('ResizeObserver', class {
        constructor(private callback: ResizeObserverCallback) {}
        observe(target: Element) {
          observed.push([this.callback, target])
        }

        unobserve() {}
        disconnect() {}
      })
      const resize = async (height: number) => {
        for (const [callback, target] of observed) {
          Object.defineProperty(target, 'clientHeight', { value: height, configurable: true })
          callback([], {} as ResizeObserver)
        }
        await flushPromises()
      }

      const wrapper = mountList({ props: { items: many, virtualize: { estimate: () => 32, overscan: 0 } } })
      await flushPromises()

      await resize(640)
      expect(wrapper.findAll('[role="option"]')).toHaveLength(20)

      await resize(320)
      expect(wrapper.findAll('[role="option"]')).toHaveLength(10)

      wrapper.unmount()
      vi.unstubAllGlobals()
    })

    test('windows a horizontal list along its width', async () => {
      const wrapper = mountList({ props: { items: many, orientation: 'horizontal', virtualize: { estimate: () => 100, overscan: 0 } } })
      await flushPromises()
      const list = wrapper.find('[role="listbox"]')

      Object.defineProperties(list.element, { scrollLeft: { value: 1000 }, clientWidth: { value: 300 } })
      await list.trigger('scroll')

      const options = wrapper.findAll('[role="option"]')
      expect(options.map(option => option.text())).toEqual(['Item 11', 'Item 12', 'Item 13'])
      expect((options[0]!.element as HTMLElement).style.insetInlineStart).toBe('1000px')
      expect((options[0]!.element as HTMLElement).style.width).toBe('100px')
      wrapper.unmount()
    })

    test('keeps the focused row rendered once it is scrolled out of view', async () => {
      const wrapper = mountList({ props: { items: many, virtualize: { estimate: () => 32 } } })
      await flushPromises()
      const list = wrapper.find('[role="listbox"]')

      await wrapper.findAll('[role="option"]')[0]!.trigger('focusin')
      Object.defineProperties(list.element, { scrollTop: { value: 16000 }, clientHeight: { value: 320 } })
      await list.trigger('scroll')

      const options = wrapper.findAll('[role="option"]')
      expect(options[0]!.text()).toBe('Item 1')
      expect(options[1]!.attributes('aria-posinset')).toBe('497')
      wrapper.unmount()
    })

    test('scrolls the list to the row the keyboard moves to', async () => {
      const wrapper = mountList({ props: { items: many, virtualize: { estimate: () => 32 } } })
      await flushPromises()
      const list = wrapper.find('[role="listbox"]')
      Object.defineProperty(list.element, 'clientHeight', { value: 320 })
      Object.defineProperty(list.element, 'scrollHeight', { value: 1000 * 32 })

      const option = wrapper.findAll('[role="option"]')[0]!
      ;(option.element as HTMLElement).focus()
      await option.trigger('keydown', { key: 'End' })
      await flushPromises()

      expect(list.element.scrollTop).toBe(999 * 32 + 32 - 320)
      wrapper.unmount()
    })

    test('flattens the groups', async () => {
      const wrapper = mountList({ props: { items: groups, virtualize: true } })
      await flushPromises()

      expect(wrapper.find('[data-slot="listbox-group"]').exists()).toBe(false)
      expect(wrapper.findAll('[role="option"]')).toHaveLength(items.length)
      wrapper.unmount()
    })
  })

  describe('data-slot', () => {
    test('follows the UI SDK parts, with ours as `listbox-<key>`', async () => {
      const wrapper = mountList({ props: { defaultValue: 'backlog', items: [...groups, { label: 'Other', value: 'other', description: 'Description' }] } })
      await flushPromises()

      const slots = new Set(wrapper.findAll('[data-slot]').map(element => element.attributes('data-slot')))

      expect([...slots].sort()).toEqual([
        'listbox',
        'listbox-form-input',
        'listbox-group',
        'listbox-group-label',
        'listbox-item',
        'listbox-item-description',
        'listbox-item-icon',
        'listbox-item-indicator',
        'listbox-item-label',
        'listbox-item-trailing',
        'listbox-item-wrapper',
        'listbox-separator'
      ])
      wrapper.unmount()
    })

    test('the leading avatar and chip follow them too', () => {
      const wrapper = mountList({ props: { items: [{ label: 'Avatar', value: 'avatar', avatar: { alt: 'Ada' } }, { label: 'Chip', value: 'chip', chip: { color: 'success' } }] } })

      expect(wrapper.find('[data-slot="listbox-item-leading-avatar"]').exists()).toBe(true)
      expect(wrapper.find('[data-slot="listbox-item-leading-chip"]').exists()).toBe(true)
      wrapper.unmount()
    })

    test('`class` and the attributes land on the listbox', () => {
      const wrapper = mount(Listbox, { props: { items, class: 'w-48' }, attrs: { 'aria-label': 'Status', 'data-agent-confirm': '' } })
      const listbox = wrapper.find('[role="listbox"]')

      expect(listbox.attributes('data-slot')).toBe('listbox')
      expect(listbox.classes()).toContain('w-48')
      expect(listbox.attributes()).toMatchObject({ 'aria-label': 'Status', 'data-agent-confirm': '' })
    })
  })

  describe('empty and loading', () => {
    test('the empty message sits beside the list, which holds no option', () => {
      const wrapper = mountList({ props: { items: [], class: 'w-48' } })
      const empty = wrapper.find('[data-slot="listbox-empty"]')

      expect(empty.text()).toBe('No data')
      expect(empty.classes()).toContain('w-48')
      expect(wrapper.find('[role="listbox"]').findAll('[role="option"]')).toHaveLength(0)
      wrapper.unmount()
    })

    test('loading takes the place of the items', () => {
      const wrapper = mountList({ props: { loading: true } })

      expect(wrapper.find('[data-slot="listbox-loading"]').exists()).toBe(true)
      expect(wrapper.find('[data-slot="listbox-loading-icon"]').exists()).toBe(true)
      expect(wrapper.find('[data-slot="listbox-empty"]').exists()).toBe(false)
      expect(wrapper.findAll('[role="option"]')).toHaveLength(0)
      wrapper.unmount()
    })

    test('renders the items once on the server', async () => {
      const html = await renderToString(createSSRApp({ render: () => h(Listbox as any, { 'items': items, 'aria-label': 'Status' }) }))

      expect(html.match(/role="option"/g)).toHaveLength(items.length)
      expect(html).not.toContain('listbox-empty')
    })
  })

  describe('item slots', () => {
    test('receive the item as an object, its index and `selected`', async () => {
      const received: any[] = []
      const wrapper = mountList({ props: { items: ['Apple', 'Banana'], defaultValue: 'Banana' }, slots: { 'item-label': (slotProps: any) => {
        received.push(slotProps)
        return slotProps.item.label
      } } })
      await flushPromises()

      expect(received.slice(-2)).toMatchObject([
        { item: { value: 'Apple', label: 'Apple' }, index: 0, selected: false },
        { item: { value: 'Banana', label: 'Banana' }, index: 1, selected: true }
      ])
      wrapper.unmount()
    })
  })

  describe('controller', () => {
    test('sets the value, selects every item and clears them', async () => {
      const controller = createListboxController<string, true>()
      const wrapper = mountList({ props: { multiple: true, controller } })

      controller.setValue(['todo'])
      await flushPromises()
      expect(wrapper.findAll('[aria-selected="true"]').map(option => option.text())).toEqual(['Todo'])
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('imperative')

      controller.selectAll()
      await flushPromises()
      controller.clear()
      await flushPromises()

      // The selection keeps its order, the other items follow
      expect(wrapper.emitted('update:modelValue')).toEqual([[['todo']], [['todo', 'backlog', 'in_progress', 'done', 'canceled']], [[]]])
      wrapper.unmount()
    })
  })

  it('passes the item state to the item slots', async () => {
    const wrapper = mount(Listbox, {
      attachTo: document.body,
      props: { items: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b', disabled: true }, { label: 'C', value: 'c' }], defaultValue: 'c' },
      attrs: { 'aria-label': 'Letter' },
      slots: { 'item-label': ({ item, highlighted, disabled, selected }: any) => `${item.label}:${highlighted}:${disabled}:${selected}` }
    })
    await flushPromises()

    ;(wrapper.findAll('[role="option"]')[0]!.element as HTMLElement).focus()
    await flushPromises()
    expect(wrapper.findAll('[role="option"]').map(option => option.text())).toEqual(['A:true:false:false', 'B:false:true:false', 'C:false:false:true'])
    wrapper.unmount()
  })

  // `import.meta.dev` is off in the Nuxt test build
  it.skipIf(import.meta.dev === false)('warns once about an item without a `value`', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const items = [{ label: 'Ada' }, { label: 'Grace' }] as any

    mount(Listbox, { props: { items } })
    mount(Listbox, { props: { items } })

    expect(warn.mock.calls.filter(([message]) => String(message).includes('Listbox: an item has no `value`'))).toHaveLength(1)
    warn.mockRestore()
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Listbox, {
      props: {
        items: groups,
        modelValue: 'backlog',
        required: true
      },
      attrs: {
        'aria-label': 'Status'
      }
    })

    expect(await axe(wrapper.html())).toHaveNoViolations()
  })

  describe('emits', () => {
    test('update:modelValue and valueChange with its reason', async () => {
      const wrapper = mountList()

      await choose(wrapper, 1)

      expect(wrapper.emitted('update:modelValue')).toEqual([['todo']])
      expect(wrapper.emitted('valueChange')![0]![0]).toBe('todo')
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('item-press')
      wrapper.unmount()
    })

    test('a canceled valueChange keeps the value', async () => {
      const wrapper = mountList({ props: { onValueChange: (_: unknown, details: any) => details.cancel() } })

      await choose(wrapper, 1)

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(wrapper.emitted('change')).toBeUndefined()
      wrapper.unmount()
    })

    test('multiple toggles values', async () => {
      const wrapper = mountList({ props: { multiple: true, defaultValue: ['backlog'] } })

      await choose(wrapper, 1)
      await choose(wrapper, 0)

      expect(wrapper.emitted('update:modelValue')).toEqual([[['backlog', 'todo']], [['todo']]])
      wrapper.unmount()
    })

    test('a second press keeps the value, unless deselectable', async () => {
      const kept = mountList({ props: { defaultValue: 'todo' } })
      await choose(kept, 1)
      expect(kept.emitted('update:modelValue')).toBeUndefined()
      kept.unmount()

      const cleared = mountList({ props: { defaultValue: 'todo', deselectable: true } })
      await choose(cleared, 1)
      expect(cleared.emitted('update:modelValue')).toEqual([[null]])
      cleared.unmount()
    })

    test('change event', async () => {
      const wrapper = mountList()

      await choose(wrapper, 1)

      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
      wrapper.unmount()
    })

    test('highlight follows the keyboard', async () => {
      const wrapper = mountList()
      const option = wrapper.findAll('[role="option"]')[0]!

      ;(option.element as HTMLElement).focus()
      await option.trigger('keydown', { key: 'ArrowDown' })
      await flushPromises()

      const highlight = wrapper.emitted('highlight')!
      expect(highlight.at(-1)![0]).toBe('todo')
      expect((highlight.at(-1)![1] as any).index).toBe(1)
      wrapper.unmount()
    })

    test.each([
      ['with .number modifier', { number: true }, ['1', '2'], 2],
      ['with .trim modifier', { trim: true }, [' a ', ' b '], 'b']
    ])('%s', async (_, modelModifiers, values, expected) => {
      const wrapper = mountList({ props: { items: values.map(value => ({ value, label: value })), modelModifiers } })

      await choose(wrapper, 1)

      expect(wrapper.emitted('update:modelValue')).toEqual([[expected]])
      wrapper.unmount()
    })

    test('with .optional modifier, deselecting emits undefined', async () => {
      const wrapper = mountList({ props: { defaultValue: 'todo', deselectable: true, modelModifiers: { optional: true } } })

      await choose(wrapper, 1)

      expect(wrapper.emitted('update:modelValue')).toEqual([[undefined]])
      wrapper.unmount()
    })
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[]) {
      return renderForm({
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (!state.value?.includes('opt2'))
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slotVars: {
          items: [{ label: 'Option 1', value: 'opt1' }, { label: 'Option 2', value: 'opt2' }]
        },
        slotTemplate: `
        <UField name="value" label="Listbox">
          <UListbox id="input" v-model="state.value" :items="items" multiple />
        </UField>
        `
      })
    }

    test.each(['change', 'input'] as const)('validate on %s works', async (event) => {
      const wrapper = await createForm([event])

      await wrapper.findAll('[role="option"]')[0]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await wrapper.findAll('[role="option"]')[1]!.trigger('click')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('is labelled by the form field label', async () => {
      const wrapper = await createForm(['change'])

      const label = wrapper.find('label')
      expect(label.attributes('id')).toBeTruthy()
      expect(wrapper.find('[role="listbox"]').attributes('aria-labelledby')).toBe(label.attributes('id'))
    })

    test('is described by the form field error', async () => {
      const wrapper = await createForm(['change'])

      await wrapper.findAll('[role="option"]')[0]!.trigger('click')
      await flushPromises()

      const listbox = wrapper.find('[role="listbox"]')
      expect(listbox.attributes('aria-invalid')).toBe('true')
      expect(wrapper.find(`[id="${listbox.attributes('aria-describedby')}"]`).text()).toBe('Error message')
    })

    test('submits its value under its name', () => {
      const wrapper = mount(Listbox, { props: { items, name: 'status', multiple: true, modelValue: ['backlog', 'todo'] }, attrs: { 'aria-label': 'Status' } })

      expect(wrapper.findAll('input[type="hidden"][name="status"]').map(input => input.attributes('value'))).toEqual(['backlog', 'todo'])
    })

    test('should have the correct types', () => {
      // with object item
      expectEmitPayloadType('update:modelValue', () => Listbox({
        items: [{ label: 'foo', value: 'bar' }]
      })).toEqualTypeOf<[string | null]>()

      // with string item
      expectEmitPayloadType('update:modelValue', () => Listbox({
        items: ['foo']
      })).toEqualTypeOf<[string | null]>()

      // with groups
      expectEmitPayloadType('update:modelValue', () => Listbox({
        items: [{ type: 'group' as const, items: ['foo'] }]
      })).toEqualTypeOf<[string | null]>()

      // with mixed value types
      expectEmitPayloadType('update:modelValue', () => Listbox({
        items: [{ label: 'foo', value: 1 }, { label: 'bar', value: 'bar' }]
      })).toEqualTypeOf<[string | number | null]>()

      // with multiple
      expectEmitPayloadType('update:modelValue', () => Listbox({
        items: [{ label: 'foo', value: 'bar' }],
        multiple: true
      })).toEqualTypeOf<[string[]]>()

      // with object values
      expectEmitPayloadType('update:modelValue', () => Listbox({
        items: [{ label: 'foo', value: { id: 1 } }]
      })).toEqualTypeOf<[{ id: number } | null]>()

      // with custom fields
      const users: ListboxItem<string, { email: string }>[] = [{ label: 'Ada', value: 'ada', email: 'ada@example.com' }]
      expectEmitPayloadType('update:modelValue', () => Listbox({
        items: users
      })).toEqualTypeOf<[string | null]>()
    })
  })
})
