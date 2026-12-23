import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import CommandPalette from '../../src/runtime/components/CommandPalette.vue'
import theme from '#build/ui/command-palette'

describe('CommandPalette', () => {
  const sizes = Object.keys(theme.variants.size) as any

  const groups = [{
    id: 'actions',
    items: [{
      label: 'Add new file',
      suffix: 'Create a new file in the current directory or workspace.',
      icon: 'i-lucide-file-plus',
      kbds: ['meta', 'N'],
      active: true
    }, {
      label: 'Add new folder',
      suffix: 'Create a new folder in the current directory or workspace.',
      icon: 'i-lucide-folder-plus',
      kbds: ['meta', 'F']
    }, {
      label: 'Add hashtag',
      suffix: 'Add a hashtag to the current item.',
      icon: 'i-lucide-hash',
      kbds: ['meta', 'H'],
      disabled: true
    }, {
      label: 'Add label',
      suffix: 'Add a label to the current item.',
      icon: 'i-lucide-tag',
      kbds: ['meta', 'L'],
      slot: 'custom'
    }]
  }, {
    id: 'labels',
    label: 'Labels',
    items: [{
      label: 'bug',
      chip: {
        color: 'error' as const
      }
    }, {
      label: 'feature',
      chip: {
        color: 'success' as const
      }
    }, {
      label: 'enhancement',
      chip: {
        color: 'info' as const
      }
    }]
  }, {
    id: 'users',
    label: 'Users',
    items: [{
      label: 'benjamincanac',
      avatar: {
        src: 'https://github.com/benjamincanac.png',
        alt: 'Benjamin Canac'
      },
      to: 'https://github.com/benjamincanac',
      target: '_blank'
    }]
  }]

  const groupsWithDescription = [{
    id: 'actions',
    items: [{
      label: 'Create Project',
      description: 'Start a new project from scratch',
      icon: 'i-lucide-folder-plus',
      kbds: ['meta', 'N']
    }, {
      label: 'Open File',
      description: 'Browse and open an existing file',
      icon: 'i-lucide-file',
      kbds: ['meta', 'O']
    }, {
      label: 'Settings',
      description: 'Configure your preferences',
      icon: 'i-lucide-settings',
      kbds: ['meta', ',']
    }]
  }, {
    id: 'recent',
    label: 'Recent Files',
    items: [{
      label: 'index.vue',
      description: '/src/pages/index.vue',
      icon: 'i-lucide-file-code'
    }, {
      label: 'app.vue',
      description: '/app.vue',
      icon: 'i-lucide-file-code'
    }]
  }]

  const groupsWithSlot = groups.map(g => g.id === 'users' ? { ...g, slot: 'users' } : g)

  const props = { groups }

  renderEach(CommandPalette, [
    // Props
    ['with groups', { props }],
    ['with groups with description', { props: { groups: groupsWithDescription } }],
    ['without groups', {}],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size } }]),
    ['with modelValue', { props: { ...props, modelValue: groups[2]?.items[0] } }],
    ['with defaultValue', { props: { ...props, defaultValue: groups[2]?.items[0] } }],
    ['with searchTerm', { props: { ...props, searchTerm: 'f' } }],
    ['with searchTerm and preserveGroupOrder', { props: { ...props, searchTerm: 'f', preserveGroupOrder: true } }],
    ['with ignoreFilter', { props: { ...props, searchTerm: 'f', ignoreFilter: true } }],
    ['with valueKey', { props: { ...props, valueKey: 'label', defaultValue: 'Add new file' } }],
    ['with by', { props: { ...props, by: 'label', defaultValue: groups[0]?.items[0] } }],
    ['with labelKey', { props: { ...props, labelKey: 'icon' } }],
    ['with descriptionKey', { props: { groups: groupsWithDescription, descriptionKey: 'label' } }],
    ['with placeholder', { props: { ...props, placeholder: 'Search...' } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with icon', { props: { ...props, icon: 'i-lucide-terminal' } }],
    ['with trailingIcon', { props: { ...props, trailingIcon: 'i-lucide-settings' } }],
    ['with childrenIcon', { props: { ...props, childrenIcon: 'i-lucide-arrow-right' } }],
    ['with loading', { props: { ...props, loading: true } }],
    ['with loadingIcon', { props: { ...props, loading: true, loadingIcon: 'i-lucide-loader' } }],
    ['with selectedIcon', { props: { ...props, selectedIcon: 'i-lucide-badge-check', modelValue: groups[2]?.items[0] } }],
    ['with close', { props: { ...props, close: true } }],
    ['with closeIcon', { props: { ...props, close: true, closeIcon: 'i-lucide-trash' } }],
    ['with virtualize', { props: { ...props, virtualize: true } }],
    ['without input', { props: { ...props, input: false } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'divide-accented' } }],
    ['with ui', { props: { ...props, ui: { input: '[&>input]:h-10' } } }],
    // Slots
    ['with empty slot', { props, slots: { empty: () => 'Empty slot' } }],
    ['with item slot', { props, slots: { item: () => 'Item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'Item leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'Item label slot' } }],
    ['with item-description slot', { props: { groups: groupsWithDescription }, slots: { 'item-description': () => 'Item description slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Item trailing slot' } }],
    ['with custom slot', { props, slots: { custom: () => 'Custom slot' } }],
    ['with group-label slot', { props, slots: { 'group-label': () => 'Group label slot' } }],
    ['with users-group-label slot', { props: { groups: groupsWithSlot }, slots: { 'users-group-label': () => 'Users group label slot' } }],
    ['with close slot', { props: { ...props, close: true }, slots: { close: () => 'Close slot' } }],
    ['with footer slot', { props, slots: { footer: () => 'Footer slot' } }]
  ])

  it('hides the input icon when icon is false', async () => {
    const withIcon = await mountSuspended(CommandPalette, { props })
    expect(withIcon.find('[data-slot="leadingIcon"]').exists()).toBe(true)

    const withoutIcon = await mountSuspended(CommandPalette, { props: { ...props, icon: false } })
    expect(withoutIcon.find('[data-slot="leadingIcon"]').exists()).toBe(false)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(CommandPalette, {
      props: {
        groups,
        close: true,
        modelValue: [groups[2]?.items[0], groups[1]?.items[0]],
        multiple: true
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('renders the empty state without a listbox when the search has no results', async () => {
    const wrapper = await mountSuspended(CommandPalette, { props: { ...props, ui: { content: 'custom-content' } } })
    const input = wrapper.get('input')
    const content = wrapper.get('[data-slot="content"]')

    expect(content.attributes('role')).toBe('listbox')
    expect(content.get('[data-slot="viewport"]').attributes('role')).toBe('presentation')
    expect(content.find('[role="option"]').exists()).toBe(true)

    await input.setValue('zzz')
    await vi.waitFor(() => expect(wrapper.get('[data-slot="empty"]').text()).toBe('No matching data'))
    expect(wrapper.find('[role="listbox"]').exists()).toBe(false)
    const emptyContent = wrapper.get('[data-slot="content"]')
    expect(emptyContent.classes()).toContain('custom-content')
    expect(emptyContent.find('[data-slot="empty"]').exists()).toBe(true)

    await input.setValue('')
    await vi.waitFor(() => expect(wrapper.get('[data-slot="content"][role="listbox"]').find('[role="option"]').exists()).toBe(true))
    expect(wrapper.find('[data-slot="empty"]').exists()).toBe(false)
  })

  it('does not filter any group when ignoreFilter is set', async () => {
    const wrapper = await mountSuspended(CommandPalette, { props: { ...props, searchTerm: 'zzz', ignoreFilter: true } })

    const labels = wrapper.findAll('[data-slot="itemLabelBase"]').map(label => label.text())
    expect(labels).toEqual(groups.flatMap(group => group.items.map(item => item.label)))
    expect(wrapper.find('[data-slot="empty"]').exists()).toBe(false)
  })

  it('filters a group that sets ignoreFilter to false when ignoreFilter is set', async () => {
    const wrapper = await mountSuspended(CommandPalette, {
      props: {
        groups: groups.map(group => group.id === 'actions' ? { ...group, ignoreFilter: false } : group),
        searchTerm: 'folder',
        ignoreFilter: true
      }
    })

    const labels = wrapper.findAll('[data-slot="itemLabelBase"]').map(label => label.text())
    expect(labels).toEqual(['Add new folder', 'bug', 'feature', 'enhancement', 'benjamincanac'])
  })

  it('filters children of an item when ignoreFilter is set', async () => {
    const wrapper = await mountSuspended(CommandPalette, {
      props: {
        groups: [{ id: 'fruits', items: [{ label: 'Fruits', children: [{ label: 'apple' }, { label: 'banana' }] }, { label: 'Vegetables' }] }],
        ignoreFilter: true
      }
    })
    const input = wrapper.find('input')
    const labels = async (searchTerm: string) => {
      await input.setValue(searchTerm)
      await new Promise(resolve => setTimeout(resolve, 30))
      return wrapper.findAll('[data-slot="itemLabelBase"]').map(label => label.text())
    }

    expect(await labels('apple')).toEqual(['Fruits', 'Vegetables'])

    await input.setValue('')
    await wrapper.find('[data-slot="item"]').trigger('click')
    expect(await labels('apple')).toEqual(['apple'])

    await input.setValue('')
    await input.trigger('keydown', { key: 'Backspace' })
    expect(await labels('apple')).toEqual(['Fruits', 'Vegetables'])
  })

  it('changes the active descendant when filtering items', async () => {
    const wrapper = await mountSuspended(CommandPalette, {
      props: {
        groups: [{ id: 'fruits', items: [{ id: 'apple', label: 'Apple' }, { id: 'apricot', label: 'Apricot' }, { id: 'banana', label: 'Banana' }] }]
      }
    })
    const input = wrapper.find('input')
    const activeId = async (searchTerm: string) => {
      await input.setValue(searchTerm)
      await new Promise(resolve => setTimeout(resolve, 30))
      const id = input.attributes('aria-activedescendant')
      return { id, label: wrapper.find(`[id="${id}"]`).text() }
    }

    const banana = await activeId('ban')
    const apricot = await activeId('apr')
    expect(banana.label).toBe('Banana')
    expect(apricot.label).toBe('Apricot')
    expect(apricot.id).not.toBe(banana.id)
  })

  it('keeps item keys unique when postFilter adds items', async () => {
    const warn = vi.spyOn(console, 'warn')
    const wrapper = await mountSuspended(CommandPalette, {
      props: {
        groups: [{ id: 'fruits', items: [{ label: 'Apple' }, { label: 'Banana' }], postFilter: (_: string, items: any[]) => [...items, { label: 'Create' }] }]
      }
    })
    await wrapper.find('input').setValue('ban')
    await new Promise(resolve => setTimeout(resolve, 30))

    expect(wrapper.findAll('[data-slot="itemLabelBase"]').map(label => label.text())).toEqual(['Banana', 'Create'])
    expect(warn.mock.calls.some(([message]) => String(message).includes('Duplicate keys'))).toBe(false)
    warn.mockRestore()
  })

  it('keeps item keys unique when postFilter clones a result', async () => {
    const warn = vi.spyOn(console, 'warn')
    const wrapper = await mountSuspended(CommandPalette, {
      props: {
        groups: [{ id: 'fruits', items: [{ label: 'Apple' }, { label: 'Banana' }, { label: 'Cherry' }], postFilter: (_: string, items: any[]) => items.flatMap(item => [item, { ...item, label: `Buy ${item.label}` }]) }]
      }
    })
    await wrapper.find('input').setValue('ban')
    await new Promise(resolve => setTimeout(resolve, 30))

    expect(wrapper.findAll('[data-slot="itemLabelBase"]').map(label => label.text())).toEqual(['Banana', 'Buy Banana'])
    expect(warn.mock.calls.some(([message]) => String(message).includes('Duplicate keys'))).toBe(false)
    warn.mockRestore()
  })

  // Results arriving after mount (e.g. `useLazyFetch({ server: false })`) must
  // re-highlight the first item without scrolling the whole page to a palette
  // that is below the fold and was never interacted with.
  it('re-highlights without scrolling the page when results arrive without focus', async () => {
    const scrollSpy = vi.fn()
    const original = window.HTMLElement.prototype.scrollIntoView
    window.HTMLElement.prototype.scrollIntoView = scrollSpy

    try {
      const wrapper = await mountSuspended(CommandPalette, {
        props: { groups: [{ id: 'users', items: [] }], autofocus: false } as any,
        attachTo: document.body
      })
      await new Promise(resolve => setTimeout(resolve, 60))

      // Items arrive asynchronously while the palette is not focused
      await wrapper.setProps({
        groups: [{ id: 'users', items: Array.from({ length: 10 }, (_, i) => ({ label: `User ${i}` })) }]
      } as any)
      await new Promise(resolve => setTimeout(resolve, 60))

      // First item is highlighted for keyboard entry, but the page was not scrolled to it.
      expect(wrapper.find('[data-highlighted]').exists()).toBe(true)
      expect(scrollSpy).not.toHaveBeenCalled()

      // Once the palette has focus, a results change scrolls the highlight into view.
      ;(wrapper.find('input').element as HTMLInputElement).focus()
      await wrapper.setProps({
        groups: [{ id: 'users', items: Array.from({ length: 8 }, (_, i) => ({ label: `Person ${i}` })) }]
      } as any)
      await new Promise(resolve => setTimeout(resolve, 60))

      expect(scrollSpy).toHaveBeenCalled()
    } finally {
      window.HTMLElement.prototype.scrollIntoView = original
    }
  })
})
