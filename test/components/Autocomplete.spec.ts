import { describe, it, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises, mount } from '@vue/test-utils'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createAutocompleteController } from '@ui-sdk/vue/autocomplete'
import { renderEach } from '../component-render'
import Autocomplete from '../../src/runtime/components/Autocomplete.vue'
import type { AutocompleteItem } from '../../src/runtime/components/Autocomplete.vue'
import { UButtonGroup, UButton } from '#components'
import theme from '#build/ui/autocomplete'
import { renderForm } from '../utils/form'
import type { FormInputEvents } from '../../src/module'
import { expectEmitPayloadType } from '../utils/types'

describe('Autocomplete', () => {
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

  const itemsWithDescription = items.map(item => ({ ...item, description: 'Description' }))

  const groups = [
    { type: 'group', label: 'Open', items: items.slice(0, 3) },
    { type: 'separator' },
    { type: 'group', label: 'Closed', items: items.slice(3) }
  ] satisfies AutocompleteItem[]

  const props = { open: true, items }

  renderEach(Autocomplete, [
    // Props
    ['with items', { props }],
    ['with string items', { props: { ...props, items: ['Backlog', 'Todo'] } }],
    ['with groups and separators', { props: { ...props, items: groups } }],
    ['with items with description', { props: { ...props, items: itemsWithDescription } }],
    ['with items with avatar and chip', { props: { ...props, items: [{ label: 'Avatar', value: 'avatar', avatar: { src: 'https://github.com/benjamincanac.png' } }, { label: 'Chip', value: 'chip', chip: { color: 'success' as const } }] } }],
    ['with link items', { props: { ...props, items: [{ label: 'Docs', value: 'docs', to: '/docs' }, { label: 'GitHub', value: 'github', href: 'https://github.com/nuxt/ui', target: '_blank' }] } }],
    ['with disabled item', { props: { ...props, items: [{ label: 'Disabled', value: 'disabled', disabled: true }] } }],
    ['with modelValue', { props: { ...props, modelValue: 'Do' } }],
    ['with defaultValue', { props: { ...props, defaultValue: 'Do' } }],
    ['with modelValue and no match', { props: { ...props, modelValue: 'zz' } }],
    ['with filter false', { props: { ...props, modelValue: 'zz', filter: false as const } }],
    ['with emptyItems', { props: { ...props, emptyItems: [{ type: 'group' as const, label: 'Recent', items: items.slice(0, 1) }] } }],
    ['with id', { props: { ...props, id: 'id' } }],
    ['with name', { props: { ...props, name: 'name' } }],
    ['with placeholder', { props: { ...props, placeholder: 'Search...' } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with readOnly', { props: { ...props, readOnly: true } }],
    ['with required', { props: { ...props, required: true } }],
    ['with status loading', { props: { ...props, items: [], status: 'loading' as const } }],
    ['with clear', { props: { ...props, clear: true, modelValue: 'Backlog' } }],
    ['with clear and clearIcon', { props: { ...props, clear: true, clearIcon: 'i-lucide-x', modelValue: 'Backlog' } }],
    ['with clear and no value', { props: { ...props, clear: true } }],
    ['with html autocomplete attribute', { props, attrs: { autocomplete: 'email' } }],
    ['with type search attribute', { props, attrs: { type: 'search' } }],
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
    ['with arrow', { props: { ...props, arrow: true } }],
    ['with content', { props: { ...props, content: { side: 'top' as const, align: 'end' as const, sideOffset: 4 } } }],
    ['with virtualize', { props: { ...props, virtualize: true } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size, clear: true, modelValue: 'Backlog' } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { variant } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { variant, highlight: true } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { variant, color: 'neutral' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { variant, color: 'neutral', highlight: true } }]),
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
    ['with empty slot', { props: { ...props, modelValue: 'zz' }, slots: { empty: () => 'Empty slot' } }],
    ['with status slot', { props, slots: { status: () => 'Status slot' } }],
    ['with content-top slot', { props, slots: { 'content-top': () => 'Content top slot' } }],
    ['with content-bottom slot', { props, slots: { 'content-bottom': () => 'Content bottom slot' } }]
  ])

  // Chooses a suggestion the way a pointer does
  async function choose(wrapper: ReturnType<typeof mount>, index: number) {
    await wrapper.findAll('[data-slot="autocomplete-item"]')[index]!.trigger('click')
    await flushPromises()
  }

  function mountOpen(options: Record<string, any> = {}) {
    return mount(Autocomplete, { attachTo: document.body, ...options, props: { items, defaultOpen: true, ...options.props }, attrs: { 'aria-label': 'Status', ...options.attrs } })
  }

  const input = '[data-slot="autocomplete-input"]'

  function value(wrapper: ReturnType<typeof mount>) {
    return (wrapper.find(input).element as HTMLInputElement).value
  }

  function options(wrapper: ReturnType<typeof mount>) {
    return wrapper.findAll('[data-slot="autocomplete-item"]').map(option => option.text())
  }

  // UI SDK's root renders a bare content of its own when it doesn't find ours among its children
  describe('content', () => {
    test('renders once on the first render', () => {
      const wrapper = mountOpen()

      expect(document.body.querySelectorAll('[data-slot="autocomplete-content"]')).toHaveLength(1)
      wrapper.unmount()
    })

    test('renders once on the server', async () => {
      const html = await renderToString(createSSRApp({ render: () => h(Autocomplete as any, { items, 'defaultOpen': true, 'aria-label': 'Status' }) }))

      expect(html.match(/data-slot="autocomplete-content"/g)).toHaveLength(1)
    })
  })

  describe('data-slot', () => {
    test('follows the UI SDK parts, with ours as `autocomplete-<key>`', async () => {
      const wrapper = mountOpen({ props: { defaultValue: '', clear: { keepMounted: true }, arrow: true, icon: 'i-lucide-search', items: [...groups, { label: 'Other', value: 'other', description: 'Description', avatar: { src: 'https://github.com/benjamincanac.png' } }, { label: 'Chip', value: 'chip', chip: { color: 'success' } }] }, slots: { 'status': () => 'Status', 'item-trailing': () => 'Trailing' } })
      await flushPromises()

      const slots = new Set(wrapper.findAll('[data-slot]').map(element => element.attributes('data-slot')))

      expect([...slots].sort()).toEqual([
        'autocomplete',
        'autocomplete-arrow',
        'autocomplete-clear',
        'autocomplete-content',
        'autocomplete-empty',
        'autocomplete-group',
        'autocomplete-group-label',
        'autocomplete-input',
        'autocomplete-item',
        'autocomplete-item-description',
        'autocomplete-item-icon',
        'autocomplete-item-leading-avatar',
        'autocomplete-item-leading-chip',
        'autocomplete-item-text',
        'autocomplete-item-trailing',
        'autocomplete-item-wrapper',
        'autocomplete-leading',
        'autocomplete-leading-icon',
        'autocomplete-list',
        'autocomplete-separator',
        'autocomplete-status',
        'autocomplete-trailing-icon',
        'autocomplete-trigger',
        // Inside the avatar of an item, the chip of an item and the clear button, a `UButton`
        'avatar-fallback',
        'avatar-image',
        'button-leading-icon',
        'chip-base'
      ])

      wrapper.unmount()
    })

    test('`class` lands on the root and the other attributes on the input', () => {
      const wrapper = mount(Autocomplete, { props: { items, class: 'w-48' }, attrs: { 'aria-label': 'Status', 'data-agent-confirm': '', 'autocomplete': 'email', 'type': 'search' } })

      expect(wrapper.find('[data-slot="autocomplete"]').classes()).toContain('w-48')
      expect(wrapper.find(input).attributes()).toMatchObject({ 'aria-label': 'Status', 'data-agent-confirm': '', 'autocomplete': 'email', 'type': 'search' })
      expect(wrapper.find(input).classes()).not.toContain('w-48')
    })

    test('`style` lands on the root with `class`', () => {
      const wrapper = mount(Autocomplete, { props: { items, class: 'w-48' }, attrs: { 'aria-label': 'Status', 'style': 'width: 300px' } })

      expect(wrapper.find('[data-slot="autocomplete"]').attributes('style')).toBe('width: 300px;')
      expect(wrapper.find('[data-slot="autocomplete-input"]').attributes('style')).toBeUndefined()
    })

    test('submits no hidden input: the native input is the form control', () => {
      const wrapper = mount(Autocomplete, { props: { items, name: 'status', modelValue: 'Todo' }, attrs: { 'aria-label': 'Status' } })

      expect(wrapper.findAll('input')).toHaveLength(1)
      expect(wrapper.find(input).attributes('name')).toBe('status')
      expect(value(wrapper)).toBe('Todo')
    })
  })

  it('with trailing false should not render the trigger', () => {
    const wrapper = mount(Autocomplete, { props: { ...props, trailing: false } })

    expect(wrapper.find('[data-slot="autocomplete-trigger"]').exists()).toBe(false)
    expect(wrapper.find('[data-slot="autocomplete-trailing-icon"]').exists()).toBe(false)
  })

  it('rounds its corners inside a ButtonGroup', async () => {
    const wrapper = await mountSuspended({
      components: { UButtonGroup, UButton, UAutocomplete: Autocomplete },
      template: `<UButtonGroup><UButton label="Button" /><UAutocomplete aria-label="Status" /></UButtonGroup>`
    })

    expect(wrapper.get('div[data-slot="autocomplete"]').classes().some(name => name.startsWith('nth-last-[1_of_') && name.endsWith(':rounded-s-none'))).toBe(true)
  })

  describe('box slots', () => {
    test('receive the text and the open state', async () => {
      let received: any
      const wrapper = mountOpen({ slots: { default: (slotProps: any) => {
        received = slotProps
        return ''
      } } })
      await flushPromises()

      expect(received.open).toBe(true)
      expect(received.modelValue).toBe('')

      await choose(wrapper, 3)

      expect(received.modelValue).toBe('Done')
      expect(received.open).toBe(false)
      wrapper.unmount()
    })

    test('receive a controlled text', () => {
      let received: any
      mount(Autocomplete, { props: { items, modelValue: 'Todo' }, slots: { leading: (slotProps: any) => {
        received = slotProps
        return ''
      } } })

      expect(received.modelValue).toBe('Todo')
    })
  })

  describe('item slots', () => {
    test('receive the item as an object, its index and the matched segments', async () => {
      const received: any[] = []
      const wrapper = mountOpen({ props: { items: ['Apple', 'Banana'], defaultValue: 'an' }, slots: { 'item-label': (slotProps: any) => {
        received.push(slotProps)
        return slotProps.item.label
      } } })
      await flushPromises()

      expect(received.at(-1).item).toEqual({ value: 'Banana', label: 'Banana' })
      expect(received.at(-1).index).toBe(0)
      expect(received.at(-1).segments).toEqual([{ text: 'B', match: false }, { text: 'an', match: true }, { text: 'ana', match: false }])
      wrapper.unmount()
    })
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Autocomplete, {
      props: {
        ...props,
        modelValue: 'Backlog',
        required: true,
        clear: true,
        avatar: {
          src: 'https://github.com/benjamincanac.png',
          alt: 'Benjamin Canac'
        }
      },
      attrs: {
        'aria-label': 'Search a status'
      }
    })

    expect(await axe(wrapper.html())).toHaveNoViolations()
  })

  it('passes accessibility tests with groups', async () => {
    const wrapper = await mountSuspended(Autocomplete, {
      props: { ...props, items: groups },
      attrs: { 'aria-label': 'Search a status' }
    })

    expect(await axe(wrapper.html())).toHaveNoViolations()
  })

  describe('value', () => {
    test.each([null, undefined])('empty model value %s shows the placeholder', (modelValue) => {
      const wrapper = mount(Autocomplete, { props: { items, modelValue: modelValue as any, placeholder: 'Search...' }, attrs: { 'aria-label': 'Status' } })

      expect(value(wrapper)).toBe('')
      expect(wrapper.find(input).attributes('placeholder')).toBe('Search...')
    })

    test('is the text, whether or not a suggestion has it', () => {
      expect(value(mount(Autocomplete, { props: { items, modelValue: 'Anything' } }))).toBe('Anything')
      expect(value(mount(Autocomplete, { props: { items, defaultValue: 'Todo' } }))).toBe('Todo')
    })

    test('follows the parent when it updates modelValue', async () => {
      const wrapper = mount(Autocomplete, { props: { items, modelValue: 'Todo' } })

      await wrapper.setProps({ modelValue: 'Done' })

      expect(value(wrapper)).toBe('Done')
    })
  })

  describe('emits', () => {
    test('typing emits update:modelValue and valueChange, and opens the suggestions', async () => {
      const wrapper = mount(Autocomplete, { attachTo: document.body, props: { items }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find(input).setValue('do')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([['do']])
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('input-change')
      expect(wrapper.emitted('update:open')).toEqual([[true]])
      expect(options(wrapper)).toEqual(['Todo', 'Done'])
      wrapper.unmount()
    })

    test('choosing writes the label in the input, with the item in the details, and closes the suggestions', async () => {
      const wrapper = mountOpen()
      await flushPromises()

      await choose(wrapper, 1)

      expect(value(wrapper)).toBe('Todo')
      expect(wrapper.emitted('update:modelValue')).toEqual([['Todo']])
      const [text, details] = wrapper.emitted('valueChange')![0]! as [string, any]
      expect(text).toBe('Todo')
      expect(details.reason).toBe('item-press')
      expect(details.item).toEqual({ value: 'todo', label: 'Todo' })
      expect(wrapper.emitted('update:open')).toEqual([[false]])
      wrapper.unmount()
    })

    test('a canceled valueChange keeps the text', async () => {
      const wrapper = mountOpen({ props: { onValueChange: (_: unknown, details: any) => details.cancel() } })
      await flushPromises()

      await choose(wrapper, 1)

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(wrapper.emitted('change')).toBeUndefined()
      expect(value(wrapper)).toBe('')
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
      const wrapper = mount(Autocomplete, { attachTo: document.body, props: { items }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find(input).trigger('focus')
      await wrapper.find(input).trigger('blur')

      expect(wrapper.emitted()).toMatchObject({ focus: [[{ type: 'focus' }]], blur: [[{ type: 'blur' }]] })
      wrapper.unmount()
    })

    test('enter with no suggestion highlighted submits the text', async () => {
      const wrapper = mount(Autocomplete, { attachTo: document.body, props: { items }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find(input).setValue('Anything')
      await flushPromises()
      await wrapper.find(input).trigger('keydown', { key: 'Enter' })
      await flushPromises()

      expect(wrapper.emitted('submit')![0]![0]).toBe('Anything')
      wrapper.unmount()
    })

    test('with submitOnSelect, choosing submits', async () => {
      const wrapper = mountOpen({ props: { submitOnSelect: true } })
      await flushPromises()

      await choose(wrapper, 3)

      expect(wrapper.emitted('submit')![0]![0]).toBe('Done')
      wrapper.unmount()
    })

    test('highlight follows the arrow keys with the index', async () => {
      const wrapper = mountOpen()
      await flushPromises()

      await wrapper.find(input).trigger('keydown', { key: 'ArrowDown' })
      await flushPromises()

      const [highlighted, details] = wrapper.emitted('highlight')!.at(-1)! as [string, any]
      expect(highlighted).toBe('backlog')
      expect(details.index).toBe(0)
      wrapper.unmount()
    })
  })

  describe('openOnFocus', () => {
    test('opens the suggestions on focus', async () => {
      const wrapper = mount(Autocomplete, { attachTo: document.body, props: { items, openOnFocus: true }, attrs: { 'aria-label': 'Status' } })

      ;(wrapper.find(input).element as HTMLInputElement).focus()
      await flushPromises()

      expect(wrapper.find(input).attributes('aria-expanded')).toBe('true')
      expect((wrapper.emitted('openChange')![0]![1] as any).reason).toBe('trigger-focus')
      wrapper.unmount()
    })

    test('stays closed on focus by default', async () => {
      const wrapper = mount(Autocomplete, { attachTo: document.body, props: { items }, attrs: { 'aria-label': 'Status' } })

      ;(wrapper.find(input).element as HTMLInputElement).focus()
      await flushPromises()

      expect(wrapper.find(input).attributes('aria-expanded')).toBe('false')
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

      expect(wrapper.find('[data-slot="autocomplete-item-icon"]').attributes('data-mirror')).toBe('')
      wrapper.unmount()
    })

    test('marks what matched in the label', async () => {
      const wrapper = mountOpen()
      await flushPromises()

      await wrapper.find(input).setValue('do')
      await flushPromises()

      expect(wrapper.findAll('mark').map(mark => mark.text())).toEqual(['do', 'Do'])
      expect(wrapper.find('[data-slot="autocomplete-item-text"]').attributes('data-matched')).toBe('')
      wrapper.unmount()
    })

    test('a function decides', async () => {
      const wrapper = mountOpen({ props: { filter: (item: { label: string }, query: string) => item.label.length === query.length } })
      await flushPromises()

      await wrapper.find(input).setValue('xxxx')
      await flushPromises()

      expect(options(wrapper)).toEqual(['Todo', 'Done'])
      wrapper.unmount()
    })

    test('shows the empty message when nothing matches', async () => {
      const wrapper = mountOpen()
      await flushPromises()

      await wrapper.find(input).setValue('zz')
      await flushPromises()

      expect(options(wrapper)).toHaveLength(0)
      expect(wrapper.find('[data-slot="autocomplete-empty"]').text()).toBe('No matching data')
      wrapper.unmount()
    })

    test('hides the groups with no match', async () => {
      const wrapper = mountOpen({ props: { items: groups } })
      await flushPromises()

      await wrapper.find(input).setValue('done')
      await flushPromises()

      expect(wrapper.findAll('[data-slot="autocomplete-group-label"]').map(label => label.text())).toEqual(['Closed'])
      expect(wrapper.find('[data-slot="autocomplete-separator"]').exists()).toBe(false)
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

  describe('inlineComplete', () => {
    test('completes the text with the first suggestion that starts with it, the rest selected', async () => {
      const wrapper = mount(Autocomplete, { attachTo: document.body, props: { items: ['Blackberry', 'Blueberry'], inlineComplete: true }, attrs: { 'aria-label': 'Fruit' } })
      const field = wrapper.find(input).element as HTMLInputElement

      field.focus()
      field.value = 'bl'
      field.setSelectionRange(2, 2)
      field.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: 'l' }))
      await flushPromises()

      expect(field.value).toBe('blackberry')
      expect([field.selectionStart, field.selectionEnd]).toEqual([2, 10])
      wrapper.unmount()
    })
  })

  describe('clear', () => {
    it('does not render the clear button without text', () => {
      const wrapper = mount(Autocomplete, { props: { items, clear: true } })

      expect(wrapper.find('[data-slot="autocomplete-clear"]').exists()).toBe(false)
    })

    it('does not render the clear button when disabled or read only', () => {
      const disabled = mount(Autocomplete, { props: { items, modelValue: 'Backlog', clear: true, disabled: true } })
      const readOnly = mount(Autocomplete, { props: { items, modelValue: 'Backlog', clear: true, readOnly: true } })

      expect(disabled.find('[data-slot="autocomplete-clear"]').exists()).toBe(false)
      expect(readOnly.find('[data-slot="autocomplete-clear"]').exists()).toBe(false)
    })

    it('stays in the page with keepMounted', () => {
      const wrapper = mount(Autocomplete, { props: { items, clear: { keepMounted: true } } })

      expect(wrapper.find('[data-slot="autocomplete-clear"]').exists()).toBe(true)
    })

    it('takes the props of a Button', () => {
      const wrapper = mount(Autocomplete, { props: { items, modelValue: 'Backlog', clear: { color: 'error', class: 'ms-1' } } })
      const clear = wrapper.find('[data-slot="autocomplete-clear"]')

      expect(clear.classes()).toContain('ms-1')
      expect(clear.classes().join(' ')).toContain('error')
    })

    it('sits in the box, named, and clears to an empty text', async () => {
      const wrapper = mount(Autocomplete, { attachTo: document.body, props: { items, defaultValue: 'Backlog', clear: true }, attrs: { 'aria-label': 'Status' } })
      const clear = wrapper.find('[data-slot="autocomplete-clear"]')

      expect(clear.element.parentElement).toBe(wrapper.find('[data-slot="autocomplete"]').element)
      expect(clear.attributes('aria-label')).toBe('Clear')

      await clear.trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([['']])
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('clear-press')
      expect(value(wrapper)).toBe('')
      expect(wrapper.find('[data-slot="autocomplete-clear"]').exists()).toBe(false)
      wrapper.unmount()
    })

    it('runs a caller\'s `onClick` and still clears', async () => {
      const onClick = vi.fn()
      const wrapper = mount(Autocomplete, { attachTo: document.body, props: { items, defaultValue: 'Backlog', clear: { onClick } }, attrs: { 'aria-label': 'Status' } })

      await wrapper.find('[data-slot="autocomplete-clear"]').trigger('click')
      await flushPromises()

      expect(onClick).toHaveBeenCalledTimes(1)
      expect(wrapper.emitted('update:modelValue')).toEqual([['']])
      wrapper.unmount()
    })
  })

  describe('trigger', () => {
    it('is named and opens the suggestions', async () => {
      const wrapper = mount(Autocomplete, { attachTo: document.body, props: { items }, attrs: { 'aria-label': 'Status' } })
      const trigger = wrapper.find('[data-slot="autocomplete-trigger"]')

      expect(trigger.attributes('aria-label')).toBe('Show options')

      await trigger.trigger('click')
      await flushPromises()

      expect(wrapper.find(input).attributes('aria-expanded')).toBe('true')
      expect(options(wrapper)).toHaveLength(items.length)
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

      expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual(['Todo'])
      expect(wrapper.emitted('submit')).toBeUndefined()
      wrapper.unmount()
    })
  })

  describe('links', () => {
    test('an item with `to` renders a link', async () => {
      const wrapper = mountOpen({ props: { items: [{ label: 'GitHub', value: 'github', href: 'https://github.com/nuxt/ui', target: '_blank' }] } })
      await flushPromises()

      const link = wrapper.find('[data-slot="autocomplete-item"]')
      expect(link.element.tagName).toBe('A')
      expect(link.attributes()).toMatchObject({ href: 'https://github.com/nuxt/ui', target: '_blank', role: 'option' })
      wrapper.unmount()
    })
  })

  describe('virtualize', () => {
    test('renders a window of the rows and gives each its position', async () => {
      const many = Array.from({ length: 1000 }, (_, index) => ({ label: `Item ${index + 1}`, value: `item-${index + 1}` }))
      const wrapper = mountOpen({ props: { items: many, virtualize: { rowSize: 32 } } })
      await flushPromises()

      const rows = wrapper.findAll('[data-slot="autocomplete-item"]')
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
  })

  describe('status', () => {
    test('the empty part says it is loading', async () => {
      const wrapper = mountOpen({ props: { items: [], loading: true } })
      await flushPromises()

      expect(wrapper.find('[data-slot="autocomplete-empty"]').text()).toBe('Loading')
      expect(wrapper.find('[data-slot="autocomplete-list"]').attributes('aria-busy')).toBe('true')
      wrapper.unmount()
    })

    test('the status slot gets the count', async () => {
      const status = vi.fn(() => '')
      const wrapper = mountOpen({ slots: { status } })
      await flushPromises()

      expect(status).toHaveBeenLastCalledWith(expect.objectContaining({ status: 'idle', loading: false, count: items.length }))
      wrapper.unmount()
    })
  })

  describe('controller', () => {
    test('drives the text and the suggestions', async () => {
      const controller = createAutocompleteController()
      const wrapper = mount(Autocomplete, { attachTo: document.body, props: { items, controller }, attrs: { 'aria-label': 'Status' } })
      await flushPromises()

      controller.setValue('do')
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')).toEqual([['do']])
      expect((wrapper.emitted('valueChange')![0]![1] as any).reason).toBe('imperative')

      controller.setOpen(true)
      await flushPromises()
      expect(wrapper.find(input).attributes('aria-expanded')).toBe('true')
      expect(options(wrapper)).toEqual(['Todo', 'Done'])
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
          <UAutocomplete :items="items" />
        </UField>
        `
      })

      const field = wrapper.find(input)
      expect(wrapper.find('label').attributes('for')).toBe(field.attributes('id'))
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
          <UAutocomplete id="input" v-model="state.value" :items="items" />
        </UField>
        `
      })

      return wrapper
    }

    test('validate on blur works', async () => {
      const wrapper = await createForm(['blur'])
      const field = wrapper.find(input)

      await field.setValue('Option 1')
      await field.trigger('blur')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await field.setValue('Option 2')
      await field.trigger('blur')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test.each(['change', 'input'] as const)('validate on %s works', async (event) => {
      const wrapper = await createForm([event])
      const field = wrapper.find(input)

      await field.setValue('Option 1')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await field.setValue('Option 2')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('should have the correct types', () => {
      // with object item
      expectEmitPayloadType('update:modelValue', () => Autocomplete({
        items: [{ label: 'foo', value: 'bar' }]
      })).toEqualTypeOf<[string]>()

      // with string item
      expectEmitPayloadType('update:modelValue', () => Autocomplete({
        items: ['foo']
      })).toEqualTypeOf<[string]>()

      // with groups
      expectEmitPayloadType('update:modelValue', () => Autocomplete({
        items: [{ type: 'group' as const, items: ['foo'] }]
      })).toEqualTypeOf<[string]>()

      // with custom fields
      const users: AutocompleteItem<{ email: string }>[] = [{ label: 'Ada', value: 'ada', email: 'ada@example.com' }]
      expectEmitPayloadType('update:modelValue', () => Autocomplete({
        items: users
      })).toEqualTypeOf<[string]>()
    })
  })
})
