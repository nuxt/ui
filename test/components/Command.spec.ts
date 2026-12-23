import { describe, it, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import type { AppConfig } from '@nuxt/schema'
import { renderEach } from '../component-render'
import Command from '../../src/runtime/components/Command.vue'
import type { CommandItem } from '../../src/runtime/components/Command.vue'
import { createCommandController } from '../../src/runtime/composables/controllers'
import type { ComponentConfig } from '../../src/runtime/types/tv'
import { expectSlotProps } from '../utils/types'
import type theme from '#build/ui/command'

type Command = ComponentConfig<typeof theme, AppConfig, 'command'>

describe('Command', () => {
  const items: CommandItem[] = [{
    type: 'group',
    label: 'Actions',
    items: [{
      label: 'Add new file',
      description: 'Create a new file in the current directory or workspace.',
      icon: 'i-lucide-file-plus',
      shortcut: 'mod+n'
    }, {
      label: 'Add new folder',
      description: 'Create a new folder in the current directory or workspace.',
      icon: 'i-lucide-folder-plus',
      shortcut: 'mod+shift+f'
    }, {
      label: 'Add hashtag',
      icon: 'i-lucide-hash',
      disabled: true
    }, {
      label: 'Add label',
      icon: 'i-lucide-tag',
      keywords: ['sticker'],
      slot: 'custom'
    }]
  }, {
    type: 'separator'
  }, {
    type: 'group',
    label: 'Labels',
    items: [{
      label: 'bug',
      chip: { color: 'error' }
    }, {
      label: 'feature',
      chip: { color: 'success' }
    }, {
      label: 'Theme',
      icon: 'i-lucide-palette',
      placeholder: 'Pick a theme...',
      items: ['Light', 'Dark']
    }]
  }, {
    type: 'group',
    label: 'Users',
    items: [{
      label: 'benjamincanac',
      avatar: { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac' },
      to: 'https://github.com/benjamincanac',
      target: '_blank'
    }]
  }]

  const props = { items }

  renderEach(Command, [
    // Props
    ['with items', { props }],
    ['with strings', { props: { items: ['Copy', 'Paste', 'Cut'] } }],
    ['without items', {}],
    ['with modelValue', { props: { ...props, modelValue: 'Add new folder' } }],
    ['with defaultValue', { props: { ...props, defaultValue: 'feature' } }],
    ['with query', { props: { ...props, query: 'fold' } }],
    ['with query matching nothing', { props: { ...props, query: 'zzz' } }],
    ['with pages', { props: { ...props, pages: ['Theme'] } }],
    ['with emptyItems', { props: { ...props, emptyItems: [{ type: 'group', label: 'Recent', items: ['Add label'] }] } }],
    ['with input placeholder', { props: { ...props, input: { placeholder: 'Search...' } } }],
    ['with input icon', { props: { ...props, input: { icon: 'i-lucide-terminal' } } }],
    ['without input icon', { props: { ...props, input: { icon: false } } }],
    ['without input', { props: { ...props, input: false } }],
    ['with loading', { props: { ...props, loading: true } }],
    ['with loadingIcon', { props: { ...props, loading: true, loadingIcon: 'i-lucide-loader' } }],
    ['with status error', { props: { ...props, status: 'error' } }],
    ['with close', { props: { ...props, close: true } }],
    ['with closeIcon', { props: { ...props, close: true, closeIcon: 'i-lucide-trash' } }],
    ['with backIcon', { props: { ...props, pages: ['Theme'], backIcon: 'i-lucide-undo' } }],
    ['without back', { props: { ...props, pages: ['Theme'], back: false } }],
    ['with virtualize', { props: { ...props, virtualize: { estimate: () => 32 } } }],
    ['with class', { props: { ...props, class: 'divide-y' } }],
    ['with ui', { props: { ...props, ui: { inputGroup: 'mx-0' } } }],
    // Slots
    ['with empty slot', { props: { ...props, query: 'zzz' }, slots: { empty: () => 'Empty slot' } }],
    ['with status slot', { props, slots: { status: () => 'Status slot' } }],
    ['with item slot', { props, slots: { item: () => 'Item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'Item leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'Item label slot' } }],
    ['with item-description slot', { props, slots: { 'item-description': () => 'Item description slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Item trailing slot' } }],
    ['with custom slot', { props, slots: { custom: () => 'Custom slot' } }],
    ['with back slot', { props: { ...props, pages: ['Theme'] }, slots: { back: () => 'Back slot' } }],
    ['with close slot', { props: { ...props, close: true }, slots: { close: () => 'Close slot' } }],
    ['with footer slot', { props, slots: { footer: () => 'Footer slot' } }]
  ])

  function labels(wrapper: { findAll: (selector: string) => { text: () => string }[] }) {
    return wrapper.findAll('[role="option"] [data-slot="command-item-text"]').map(label => label.text())
  }

  it('renders the parts of UI SDK with their data-slot', async () => {
    const wrapper = await mountSuspended(Command, {
      props: { ...props, close: true },
      slots: { status: () => 'Status', footer: () => 'Footer' }
    })

    const slots = new Set(wrapper.findAll('[data-slot]').map(el => el.attributes('data-slot')))

    expect([...slots].sort()).toEqual([
      'avatar-fallback',
      'avatar-image',
      'button-leading-icon',
      'chip-base',
      'command',
      'command-close',
      'command-empty',
      'command-footer',
      'command-group',
      'command-group-label',
      'command-input',
      'command-input-group',
      'command-input-icon',
      'command-item',
      'command-item-description',
      'command-item-icon',
      'command-item-leading-avatar',
      'command-item-leading-chip',
      'command-item-text',
      'command-item-trailing',
      'command-item-trailing-icon',
      'command-item-wrapper',
      'command-list',
      'command-separator',
      'command-shortcut',
      'command-status',
      'kbd'
    ])
  })

  it('renders the roles of the combobox pattern', async () => {
    const wrapper = await mountSuspended(Command, { props })

    const input = wrapper.find('[data-slot="command-input"]')
    const list = wrapper.find('[role="listbox"]')
    expect(input.attributes('role')).toBe('combobox')
    expect(input.attributes('aria-controls')).toBe(list.attributes('id'))
    expect(wrapper.findAll('[role="group"]')).toHaveLength(3)
    expect(wrapper.findAll('[role="option"]')).toHaveLength(8)

    const shortcut = wrapper.findAll('[role="option"]')[0]!
    expect(shortcut.attributes('aria-keyshortcuts')).toBeTruthy()
    expect(shortcut.findAll('[data-slot="command-shortcut"] [data-slot="kbd"]')).toHaveLength(2)
  })

  it('renders an item with `to` as a link', async () => {
    const wrapper = await mountSuspended(Command, { props })

    const link = wrapper.find('a[data-slot="command-item"]')
    expect(link.attributes()).toMatchObject({ href: 'https://github.com/benjamincanac', target: '_blank', role: 'option' })
  })

  it('puts `class` and the attributes on the root', async () => {
    const wrapper = await mountSuspended(Command, { props: { ...props, class: 'w-96' }, attrs: { 'data-test': 'root' } })

    expect(wrapper.find('[data-slot="command"]').classes()).toContain('w-96')
    expect(wrapper.find('[data-slot="command"]').attributes('data-test')).toBe('root')
  })

  it('puts the `aria-*` and `data-*` attributes of an item on its row', async () => {
    const wrapper = await mountSuspended(Command, { props: { items: [{ 'label': 'Save', 'data-test': 'save', 'aria-description': 'Saves the file' }] } })

    expect(wrapper.find('[role="option"]').attributes()).toMatchObject({ 'data-test': 'save', 'aria-description': 'Saves the file' })
  })

  it('hides the search icon with `input.icon` false and shows the loading icon while loading', async () => {
    const withIcon = await mountSuspended(Command, { props })
    expect(withIcon.find('[data-slot="command-input-icon"]').exists()).toBe(true)

    const withoutIcon = await mountSuspended(Command, { props: { ...props, input: { icon: false } } })
    expect(withoutIcon.find('[data-slot="command-input-icon"]').exists()).toBe(false)

    const loading = await mountSuspended(Command, { props: { ...props, loading: true } })
    expect(loading.find('[data-slot="command-input-icon"]').classes()).toContain('animate-spin')
    expect(loading.find('[role="listbox"]').attributes('aria-busy')).toBe('true')
  })

  describe('search', () => {
    it('filters the commands by label and keywords, with `update:query`', async () => {
      const wrapper = await mountSuspended(Command, { props })
      const input = wrapper.find('[data-slot="command-input"]')

      await input.setValue('sticker')
      await flushPromises()

      expect(labels(wrapper)).toEqual(['Add label'])
      expect(wrapper.emitted('update:query')!.at(-1)).toEqual(['sticker'])
      expect((wrapper.emitted('queryChange')!.at(-1)![1] as any).reason).toBe('input-change')
    })

    it('does not search the description', async () => {
      const wrapper = await mountSuspended(Command, { props: { ...props, query: 'workspace' } })

      expect(labels(wrapper)).toEqual([])
      expect(wrapper.find('[data-slot="command-empty"]').text()).toBe('No matching data')
    })

    it('marks the matched letters of the label', async () => {
      const wrapper = await mountSuspended(Command, { props: { ...props, query: 'fold' } })

      expect(wrapper.find('[data-slot="command-item-text"] mark').text()).toBe('fold')
    })

    it('keeps every command with `filter` false', async () => {
      const wrapper = await mountSuspended(Command, { props: { items: ['Copy', 'Paste'], query: 'zzz', filter: false } })

      expect(labels(wrapper)).toEqual(['Copy', 'Paste'])
    })

    it('shows `emptyItems` while the search is empty', async () => {
      const wrapper = await mountSuspended(Command, { props: { items: ['Copy', 'Paste', 'Cut'], emptyItems: ['Paste'] } })
      expect(labels(wrapper)).toEqual(['Paste'])

      await wrapper.find('[data-slot="command-input"]').setValue('c')
      await flushPromises()
      // Ranked, best matches first
      expect(labels(wrapper)).toEqual(['Cut', 'Copy'])
    })

    it('renders the `empty` slot with the query', async () => {
      const wrapper = await mountSuspended(Command, {
        props: { ...props, query: 'zzz' },
        slots: { empty: (slotProps: any) => `Nothing for ${slotProps.query}` }
      })

      expect(wrapper.find('[data-slot="command-empty"]').text()).toBe('Nothing for zzz')
    })

    it('leaves out a group without commands and the empty text while loading', async () => {
      const wrapper = await mountSuspended(Command, { props: { items: [{ type: 'group', label: 'Users', items: [] }], filter: false, loading: true } })

      expect(wrapper.find('[data-slot="command-group-label"]').exists()).toBe(false)
      expect(wrapper.find('[data-slot="command-empty"]').text()).toBe('')

      await wrapper.setProps({ loading: false })
      expect(wrapper.find('[data-slot="command-empty"]').text()).toBe('No data')
    })
  })

  describe('actions', () => {
    it('runs the onSelect of a command, then the action of the root, with its value', async () => {
      const onSelect = vi.fn()
      const onAction = vi.fn()
      const wrapper = await mountSuspended(Command, {
        props: { items: [{ label: 'Rename', onSelect }, { label: 'Duplicate', value: 'copy' }], onAction }
      })

      await wrapper.findAll('[role="option"]')[0]!.trigger('click')
      expect(onSelect).toHaveBeenCalledTimes(1)
      // A command without a `value` reports its label
      expect(onAction.mock.calls[0]![0]).toBe('Rename')

      await wrapper.findAll('[role="option"]')[1]!.trigger('click')
      expect(onAction.mock.calls[1]![0]).toBe('copy')
      expect(onSelect).toHaveBeenCalledTimes(1)
    })

    it('runs the onClick of an item without `to`, unless it is disabled', async () => {
      const onClick = vi.fn()
      const wrapper = await mountSuspended(Command, { props: { items: [{ label: 'Log out', onClick }, { label: 'API', disabled: true, onClick }] } })

      await wrapper.findAll('[role="option"]')[1]!.trigger('click')
      expect(onClick).not.toHaveBeenCalled()

      await wrapper.findAll('[role="option"]')[0]!.trigger('click')
      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick.mock.calls[0]![0]).toBeInstanceOf(MouseEvent)
    })

    it('hands the details of UI SDK to the onSelect of a command', async () => {
      const onSelect = vi.fn()
      const wrapper = await mountSuspended(Command, { props: { items: [{ label: 'Rename', onSelect }] } })

      await wrapper.find('[role="option"]').trigger('click')

      expect(onSelect).toHaveBeenCalledTimes(1)
      expect(onSelect.mock.calls[0]![0]).toBeInstanceOf(Event)
      expect(onSelect.mock.calls[0]![1]).toMatchObject({ source: expect.any(String) })
    })

    it('runs the highlighted command with Enter', async () => {
      const onAction = vi.fn()
      const wrapper = await mountSuspended(Command, { props: { items: ['Copy', 'Paste'], onAction } })
      const input = wrapper.find('[data-slot="command-input"]')

      await input.trigger('keydown', { key: 'ArrowDown' })
      await input.trigger('keydown', { key: 'Enter' })

      expect(onAction.mock.calls[0]![0]).toBe('Paste')
    })

    it('skips the action when onSelect prevents the default', async () => {
      const onAction = vi.fn()
      const wrapper = await mountSuspended(Command, {
        props: { items: [{ label: 'Zoom in', onSelect: (event: Event) => event.preventDefault() }], onAction }
      })

      await wrapper.find('[role="option"]').trigger('click')
      expect(onAction).not.toHaveBeenCalled()
    })

    it('does not run a disabled command', async () => {
      const onSelect = vi.fn()
      const wrapper = await mountSuspended(Command, { props: { items: [{ label: 'API', disabled: true, onSelect }] } })

      await wrapper.find('[role="option"]').trigger('click')
      expect(onSelect).not.toHaveBeenCalled()
    })

    it('keeps a command pending while the Promise of its onSelect runs', async () => {
      let done!: () => void
      const wrapper = await mountSuspended(Command, {
        props: { items: [{ label: 'Save', icon: 'i-lucide-save', onSelect: () => new Promise<void>(resolve => done = resolve) }] }
      })

      const item = wrapper.find('[role="option"]')
      await item.trigger('click')

      await vi.waitFor(() => expect(item.attributes()).toMatchObject({ 'data-pending': '', 'aria-busy': 'true' }))
      expect(item.find('[data-slot="command-item-icon"]').classes()).toContain('animate-spin')

      done()
      await vi.waitFor(() => expect(item.attributes('data-pending')).toBeUndefined())
    })

    it('runs the onSelect of a command the search hides through its shortcut', async () => {
      const onSelect = vi.fn()
      const onAction = vi.fn()
      const wrapper = await mountSuspended(Command, {
        props: { items: [{ label: 'New file', shortcut: 'mod+k', onSelect }, 'Open'], query: 'open', onAction },
        attachTo: document.body
      })

      const mod = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent) ? { metaKey: true } : { ctrlKey: true }
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ...mod, bubbles: true }))
      await flushPromises()

      expect(onSelect).toHaveBeenCalledTimes(1)
      expect(onSelect.mock.calls[0]![1]).toEqual({ source: expect.any(String) })
      expect(onAction.mock.calls[0]![0]).toBe('New file')
      wrapper.unmount()
    })

    it('skips the action when the onSelect of a command the search hides prevents the default', async () => {
      const onSelect = vi.fn((event: Event) => event.preventDefault())
      const onAction = vi.fn()
      const wrapper = await mountSuspended(Command, {
        props: { items: [{ label: 'New file', shortcut: 'mod+k', onSelect }, 'Open'], query: 'open', onAction },
        attachTo: document.body
      })

      const mod = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent) ? { metaKey: true } : { ctrlKey: true }
      // Cancelable like a real keydown, which the shortcut prevents
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ...mod, bubbles: true, cancelable: true }))
      await flushPromises()

      expect(onSelect).toHaveBeenCalledTimes(1)
      expect(onAction).not.toHaveBeenCalled()
      wrapper.unmount()
    })
  })

  describe('highlight', () => {
    it('emits `valueChange` with its details, then `update:modelValue`', async () => {
      const wrapper = await mountSuspended(Command, { props: { items: ['Copy', 'Paste', 'Cut'] } })

      await wrapper.find('[data-slot="command-input"]').trigger('keydown', { key: 'ArrowDown' })

      const [value, details] = wrapper.emitted('valueChange')!.at(-1)! as [string, any]
      expect(value).toBe('Paste')
      expect(details.index).toBe(1)
      expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual(['Paste'])
    })

    it('keeps the highlight when `valueChange` is canceled', async () => {
      const wrapper = await mountSuspended(Command, {
        props: { items: ['Copy', 'Paste'], onValueChange: (_value: string | null, details: { cancel: () => void }) => details.cancel() }
      })

      await wrapper.find('[data-slot="command-input"]').trigger('keydown', { key: 'ArrowDown' })
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    it('highlights the controlled value', async () => {
      const wrapper = await mountSuspended(Command, { props: { ...props, modelValue: 'feature' } })

      expect(wrapper.find('[data-highlighted]').text()).toContain('feature')
    })
  })

  describe('pages', () => {
    const pages: CommandItem[] = [{ label: 'Theme', placeholder: 'Pick a theme...', items: ['Light', 'Dark'] }, 'Settings']

    it('opens the page of a command with `items`, then goes back with the back button', async () => {
      const wrapper = await mountSuspended(Command, { props: { items: pages } })

      await wrapper.find('[role="option"]').trigger('click')
      expect(wrapper.emitted('update:pages')!.at(-1)).toEqual([['Theme']])
      expect(labels(wrapper)).toEqual(['Light', 'Dark'])
      expect(wrapper.find('[data-slot="command-input"]').attributes('placeholder')).toBe('Pick a theme...')
      expect(wrapper.find('[data-slot="command-input-icon"]').exists()).toBe(false)

      await wrapper.find('[data-slot="command-back"]').trigger('click')
      await flushPromises()
      expect(wrapper.emitted('update:pages')!.at(-1)).toEqual([[]])
      expect(labels(wrapper)).toEqual(['Theme', 'Settings'])
    })

    it('goes back with Backspace in the empty field', async () => {
      const wrapper = await mountSuspended(Command, { props: { items: pages, defaultPages: ['Theme'] } })

      await wrapper.find('[data-slot="command-input"]').trigger('keydown', { key: 'Backspace' })
      expect(wrapper.emitted('update:pages')!.at(-1)).toEqual([[]])
      expect((wrapper.emitted('pagesChange')!.at(-1)![1] as any).reason).toBe('back')
    })

    it('goes back through the controller', async () => {
      const controller = createCommandController()
      const wrapper = await mountSuspended(Command, { props: { items: pages, defaultPages: ['Theme'], controller } })

      controller.pop()
      await flushPromises()
      expect(labels(wrapper)).toEqual(['Theme', 'Settings'])
    })
  })

  it('emits `update:open` false from the close button', async () => {
    const wrapper = await mountSuspended(Command, { props: { ...props, close: true } })

    await wrapper.find('[data-slot="command-close"]').trigger('click')
    expect(wrapper.emitted('update:open')).toEqual([[false]])
  })

  describe('virtualize', () => {
    const many = Array.from({ length: 1000 }, (_, index) => ({ label: `Item ${index + 1}` }))

    test('renders a window of the rows and gives each its position', async () => {
      const wrapper = await mountSuspended(Command, { props: { items: many, virtualize: { estimate: () => 32 } } })

      const options = wrapper.findAll('[role="option"]')
      expect(options.length).toBeGreaterThan(0)
      expect(options.length).toBeLessThan(many.length)
      expect(options[0]!.attributes('aria-posinset')).toBe('1')
      expect(options[0]!.attributes('aria-setsize')).toBe('1000')
    })

    test('renders the rows in view once the list is scrolled', async () => {
      const wrapper = await mountSuspended(Command, { props: { items: many, virtualize: { estimate: () => 32 } } })
      const list = wrapper.find('[data-slot="command-list"]')

      Object.defineProperties(list.element, { scrollTop: { value: 16000 }, clientHeight: { value: 320 } })
      await list.trigger('scroll')

      expect(wrapper.findAll('[role="option"]').some(option => option.attributes('aria-posinset') === '501')).toBe(true)
    })

    test('gives the rows of a page the height of a description', async () => {
      const wrapper = await mountSuspended(Command, { props: { items: [{ label: 'Theme', items: [{ label: 'Light', description: 'A light theme' }] }, 'Other'], virtualize: true } })
      const height = () => (wrapper.find('[role="option"]').element as HTMLElement).style.height

      const short = height()
      await wrapper.setProps({ pages: ['Theme'] })
      await flushPromises()

      expect(wrapper.find('[role="option"]').text()).toContain('Light')
      expect(Number.parseFloat(height())).toBeGreaterThan(Number.parseFloat(short))
    })
  })

  it('passes the item state to the item slots', async () => {
    const wrapper = await mountSuspended(Command, {
      props: { items: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b', disabled: true }, { label: 'C', value: 'c' }] },
      slots: { 'item-label': ({ item, highlighted, disabled }: any) => `${item.label}:${highlighted}:${disabled}` }
    })

    await wrapper.findAll('[role="option"]')[2]!.trigger('pointermove')
    await flushPromises()
    expect(wrapper.findAll('[role="option"]').map(option => option.text())).toEqual(['A:false:false', 'B:false:true', 'C:true:false'])
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Command, { props: { ...props, close: true } })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  test('should have the correct types', () => {
    // normal
    expectSlotProps('item', () => Command({
      items: [{ label: 'foo', value: 'bar' }]
    })).toEqualTypeOf<{ item: { label: string, value: string }, index: number, active: boolean, highlighted: boolean, disabled: boolean, pending: boolean, error: unknown, ui: Command['ui'] }>()

    // groups
    expectSlotProps('item', () => Command({
      items: [{ type: 'group' as const, items: [{ label: 'foo', value: 'bar' }] }]
    })).toEqualTypeOf<{ item: { label: string, value: string }, index: number, active: boolean, highlighted: boolean, disabled: boolean, pending: boolean, error: unknown, ui: Command['ui'] }>()

    // custom
    expectSlotProps('item', () => Command({
      items: [{ label: 'foo', value: 'bar', custom: 'nice' }]
    })).toEqualTypeOf<{ item: { label: string, value: string, custom: string }, index: number, active: boolean, highlighted: boolean, disabled: boolean, pending: boolean, error: unknown, ui: Command['ui'] }>()
  })
})
