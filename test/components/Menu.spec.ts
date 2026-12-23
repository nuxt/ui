import { h } from 'vue'
import { describe, it, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { MenuContent } from '@ui-sdk/vue/menu'
import { createMenuController } from '../../src/runtime/composables/controllers'
import type { AppConfig } from '@nuxt/schema'
import type { Router } from 'vue-router'
import { renderEach } from '../component-render'
import Menu from '../../src/runtime/components/Menu.vue'
import type { MenuItem } from '../../src/runtime/components/Menu.vue'
import type { ComponentConfig } from '../../src/runtime/types/tv'
import { expectSlotProps } from '../utils/types'
import type theme from '#build/ui/menu'

type Menu = ComponentConfig<typeof theme, AppConfig, 'menu'>

describe('Menu', () => {
  const items: MenuItem[] = [{
    type: 'group',
    label: 'My account',
    items: [{
      label: 'Profile',
      icon: 'i-lucide-user',
      slot: 'custom'
    }, {
      label: 'Billing',
      icon: 'i-lucide-credit-card',
      shortcut: 'mod+b'
    }, {
      label: 'Settings',
      avatar: { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac' }
    }]
  }, {
    type: 'separator'
  }, {
    type: 'submenu',
    label: 'Invite users',
    icon: 'i-lucide-user-plus',
    open: true,
    items: [{
      label: 'Invite by email',
      icon: 'i-lucide-send-horizontal'
    }, {
      type: 'separator'
    }, {
      type: 'submenu',
      label: 'More',
      icon: 'i-lucide-circle-plus',
      items: ['Import from Slack', 'Import from Trello']
    }]
  }, {
    type: 'checkbox',
    value: 'bookmarks',
    label: 'Show bookmarks',
    defaultChecked: true
  }, {
    type: 'radio-group',
    name: 'position',
    label: 'Panel position',
    defaultValue: 'bottom',
    items: [{ value: 'top', label: 'Top' }, { value: 'bottom', label: 'Bottom' }]
  }, {
    type: 'separator'
  }, {
    label: 'GitHub',
    icon: 'i-simple-icons-github',
    to: 'https://github.com/nuxt/ui',
    target: '_blank'
  }, {
    label: 'Support',
    icon: 'i-lucide-life-buoy',
    to: '/components/menu'
  }, {
    label: 'API',
    icon: 'i-lucide-box',
    disabled: true
  }, {
    label: 'New team',
    icon: 'i-lucide-plus',
    loading: true
  }, {
    label: 'Delete',
    destructive: true
  }, {
    label: 'Logout',
    color: 'error',
    icon: 'i-lucide-log-out',
    shortcut: 'mod+shift+q'
  }]

  const itemsWithDescription: MenuItem[] = [{
    label: 'Profile',
    description: 'View your profile',
    icon: 'i-lucide-user',
    slot: 'custom'
  }, {
    label: 'Billing',
    description: 'Manage billing',
    icon: 'i-lucide-credit-card'
  }]

  const props = { open: true, items }

  renderEach(Menu, [
    // Props
    ['with items', { props }],
    ['with items as strings', { props: { open: true, items: ['Back', 'Forward', 'Reload'] } }],
    ['with items with description', { props: { ...props, items: itemsWithDescription } }],
    ['with disabled', { props: { ...props, disabled: true }, slots: { default: () => 'Open' } }],
    ['with arrow', { props: { ...props, arrow: true } }],
    ['with content keepMounted', { props: { ...props, open: false, content: { keepMounted: true } } }],
    ['with checkedIcon', { props: { ...props, checkedIcon: 'i-lucide-circle-check' } }],
    ['with loadingIcon', { props: { ...props, loadingIcon: 'i-lucide-loader' } }],
    ['with externalIcon', { props: { ...props, externalIcon: 'i-lucide-external-link' } }],
    ['without externalIcon', { props: { ...props, externalIcon: false } }],
    ['with trigger', { props: { ...props, trigger: { shortcut: 'mod+j', focusableWhenDisabled: true, disabled: true } }, slots: { default: () => 'Open' } }],
    ['with class', { props: { ...props, class: 'min-w-96' } }],
    ['with ui', { props: { ...props, ui: { itemIcon: 'size-4' } } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with default slot as an element', { props, slots: { default: () => h('a', { href: '#' }, 'Default slot') } }],
    ['with context slot', { props, slots: { context: () => h('div', { tabindex: 0 }, 'Context slot') } }],
    ['with default and context slots', { props, slots: { default: () => 'Default slot', context: () => 'Context slot' } }],
    ['with item slot', { props, slots: { item: () => 'Item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'Item leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'Item label slot' } }],
    ['with item-description slot', { props: { ...props, items: itemsWithDescription }, slots: { 'item-description': () => 'Item description slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Item trailing slot' } }],
    ['with custom slot', { props, slots: { custom: () => 'Custom slot' } }],
    ['with content-top slot', { props, slots: { 'content-top': () => 'Content top slot' } }],
    ['with content-bottom slot', { props, slots: { 'content-bottom': () => 'Content bottom slot' } }]
  ])

  it('renders the parts of UI SDK with their data-slot', async () => {
    const wrapper = await mountSuspended(Menu, {
      props: { ...props, arrow: true },
      slots: { default: () => 'Open', context: () => 'Area' }
    })

    const slots = new Set(wrapper.findAll('[data-slot]').map(el => el.attributes('data-slot')))

    expect([...slots].sort()).toEqual([
      'avatar-fallback',
      'avatar-image',
      'kbd',
      'menu-arrow',
      'menu-checkbox-item',
      'menu-content',
      'menu-context-trigger',
      'menu-group',
      'menu-group-label',
      'menu-item',
      'menu-item-icon',
      'menu-item-indicator',
      'menu-item-label',
      'menu-item-label-external-icon',
      'menu-item-leading-avatar',
      'menu-item-trailing',
      'menu-item-trailing-icon',
      'menu-item-wrapper',
      'menu-list',
      'menu-radio-group',
      'menu-radio-item',
      'menu-separator',
      'menu-shortcut',
      'menu-trigger'
    ])
  })

  it('renders the roles of the menu pattern', async () => {
    const wrapper = await mountSuspended(Menu, { props, slots: { default: () => 'Open' } })

    const trigger = wrapper.find('button')
    expect(trigger.attributes('aria-haspopup')).toBe('menu')
    expect(trigger.attributes('aria-expanded')).toBe('true')

    const content = wrapper.find('[data-slot="menu-content"]')
    expect(content.attributes('role')).toBe('menu')
    expect(content.attributes('aria-labelledby')).toBe(trigger.attributes('id'))

    expect(wrapper.find('[data-slot="menu-checkbox-item"]').attributes()).toMatchObject({ 'role': 'menuitemcheckbox', 'aria-checked': 'true' })
    expect(wrapper.findAll('[data-slot="menu-radio-item"]').map(el => el.attributes('aria-checked'))).toEqual(['false', 'true'])
    expect(wrapper.find('[data-slot="menu-radio-group"]').attributes('role')).toBe('group')
    expect(wrapper.find('[data-slot="menu-content"] [data-slot="menu-trigger"]').attributes()).toMatchObject({ 'role': 'menuitem', 'aria-haspopup': 'menu', 'aria-expanded': 'true' })
    expect(wrapper.find('[data-slot="menu-content"][data-nested]').exists()).toBe(true)

    // A disabled item keeps the focus, so it is `aria-disabled`
    const disabled = wrapper.findAll('[data-slot="menu-item"]').find(el => el.text() === 'API')!
    expect(disabled.attributes()).toMatchObject({ 'aria-disabled': 'true', 'tabindex': '-1' })

    const destructive = wrapper.findAll('[data-slot="menu-item"]').find(el => el.text() === 'Delete')!
    expect(destructive.attributes('data-destructive')).toBe('')

    const shortcut = wrapper.findAll('[data-slot="menu-item"]').find(el => el.text().startsWith('Billing'))!
    expect(shortcut.attributes('aria-keyshortcuts')).toBeTruthy()
    // The keys are `UKbd`s in the part of UI SDK, `mod` being `meta`
    const keys = shortcut.find('[data-slot="menu-item-trailing"] [data-slot="menu-shortcut"]')
    expect(keys.attributes('aria-hidden')).toBe('true')
    expect(keys.findAll('[data-slot="kbd"]')).toHaveLength(2)
  })

  it('renders an item with `to` as a link', async () => {
    const wrapper = await mountSuspended(Menu, { props })

    const link = wrapper.find('a[data-slot="menu-item"]')
    expect(link.attributes()).toMatchObject({ href: 'https://github.com/nuxt/ui', target: '_blank', role: 'menuitem' })
  })

  it('puts `class` and the attributes on the trigger', async () => {
    const wrapper = await mountSuspended(Menu, {
      props: { ...props, class: 'w-full' },
      attrs: { 'aria-label': 'Actions', 'data-agent-hidden': '' },
      slots: { default: () => h('button', 'Open') }
    })

    const trigger = wrapper.find('button')
    expect(trigger.classes()).toContain('w-full')
    expect(trigger.attributes()).toMatchObject({ 'aria-label': 'Actions', 'data-agent-hidden': '' })
    expect(wrapper.find('[data-slot="menu-content"]').classes()).not.toContain('w-full')
  })

  it('keeps a caller\'s listeners on the trigger next to its own', async () => {
    const onClick = vi.fn()
    const onKeydown = vi.fn()
    const wrapper = await mountSuspended(Menu, {
      props,
      attrs: { onClick, onKeydown },
      slots: { default: () => h('button', 'Open') }
    })

    const trigger = wrapper.find('button')
    await trigger.trigger('click')
    await trigger.trigger('keydown', { key: 'a' })
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onKeydown).toHaveBeenCalledTimes(1)
    expect(trigger.attributes('aria-expanded')).toBe('true')
  })

  it('puts `class` and the attributes on the right click area without a trigger', async () => {
    const wrapper = await mountSuspended(Menu, {
      props: { ...props, class: 'w-full' },
      attrs: { id: 'area' },
      slots: { context: () => h('div', 'Area') }
    })

    const area = wrapper.find('[data-slot="menu-context-trigger"]')
    expect(area.classes()).toContain('w-full')
    expect(area.attributes('id')).toBe('area')
  })

  it('keeps the gap of the trigger off a right click in the area', async () => {
    const wrapper = await mountSuspended(Menu, {
      props: { items, content: { keepMounted: true } },
      slots: { default: () => 'Open', context: () => h('div', { tabindex: 0 }, 'Area') }
    })

    const content = wrapper.findComponent(MenuContent)
    expect(content.props('sideOffset')).toBe(8)

    await wrapper.find('[data-slot="menu-context-trigger"]').trigger('contextmenu')
    expect(content.props('sideOffset')).toBeUndefined()
  })

  it('puts `class` and the attributes on the content without a trigger or an area', async () => {
    const wrapper = await mountSuspended(Menu, {
      props: { ...props, class: 'w-full' },
      attrs: { 'aria-label': 'Actions' }
    })

    const content = wrapper.find('[data-slot="menu-content"]')
    expect(content.classes()).toContain('w-full')
    expect(content.attributes('aria-label')).toBe('Actions')
  })

  it('puts the `aria-*` and `data-*` attributes of an item on its row', async () => {
    const wrapper = await mountSuspended(Menu, {
      props: { open: true, items: [{ 'icon': 'i-lucide-trash', 'aria-label': 'Delete', 'data-test': 'delete' }] }
    })

    expect(wrapper.find('[role="menuitem"]').attributes()).toMatchObject({ 'aria-label': 'Delete', 'data-test': 'delete' })
  })

  it('gives a bare text its own button', async () => {
    const wrapper = await mountSuspended(Menu, { props: { items }, slots: { default: () => 'Open' } })

    expect(wrapper.find('button[data-slot="menu-trigger"]').text()).toBe('Open')
  })

  describe('emits', () => {
    it('opens from the trigger with openChange, then update:open', async () => {
      const wrapper = await mountSuspended(Menu, { props: { items }, slots: { default: () => h('button', 'Open') } })

      await wrapper.find('button').trigger('click')

      expect(wrapper.emitted('openChange')![0]).toMatchObject([true, { reason: 'trigger-press' }])
      expect(wrapper.emitted('update:open')).toEqual([[true]])
      await vi.waitFor(() => expect(wrapper.find('[data-slot="menu-content"]').exists()).toBe(true))
    })

    it('stays closed when openChange is canceled', async () => {
      const wrapper = await mountSuspended(Menu, {
        props: { items, onOpenChange: (_open: boolean, details: { cancel: () => void }) => details.cancel() },
        slots: { default: () => h('button', 'Open') }
      })

      await wrapper.find('button').trigger('click')

      expect(wrapper.emitted('update:open')).toBeUndefined()
      expect(wrapper.find('[data-slot="menu-content"]').exists()).toBe(false)
    })

    it('does not open from a disabled trigger', async () => {
      const wrapper = await mountSuspended(Menu, { props: { items, disabled: true }, slots: { default: () => h('button', 'Open') } })

      expect(wrapper.find('button').attributes('disabled')).toBeDefined()
      await wrapper.find('button').trigger('click')

      expect(wrapper.emitted('openChange')).toBeUndefined()
    })

    it('runs the onSelect of an item, then the action of the menu, and closes', async () => {
      const onSelect = vi.fn()
      const onAction = vi.fn()
      const wrapper = await mountSuspended(Menu, {
        props: { defaultOpen: true, items: [{ label: 'Rename', onSelect }, { label: 'Duplicate', value: 'copy' }], onAction }
      })

      await wrapper.findAll('[role="menuitem"]')[0]!.trigger('click')

      expect(onSelect).toHaveBeenCalledTimes(1)
      // An item without a `value` reports its label
      expect(onAction).toHaveBeenCalledTimes(1)
      expect(onAction.mock.calls[0]![0]).toBe('Rename')
      expect(wrapper.emitted('openChange')!.at(-1)).toMatchObject([false, { reason: 'item-press' }])
    })

    it('hands the details of UI SDK to the onSelect of an item', async () => {
      const onSelect = vi.fn()
      const wrapper = await mountSuspended(Menu, {
        props: { defaultOpen: true, items: [{ label: 'Rename', onSelect }] }
      })

      await wrapper.find('[role="menuitem"]').trigger('click')

      expect(onSelect).toHaveBeenCalledTimes(1)
      expect(onSelect.mock.calls[0]![0]).toBeInstanceOf(Event)
      expect(onSelect.mock.calls[0]![1]).toMatchObject({ source: expect.any(String) })
    })

    it('reports the value of an item to the action', async () => {
      const onAction = vi.fn()
      const wrapper = await mountSuspended(Menu, {
        props: { defaultOpen: true, items: [{ label: 'Duplicate', value: 'copy' }, 'Reload'], onAction }
      })

      await wrapper.findAll('[role="menuitem"]')[0]!.trigger('click')
      expect(onAction.mock.calls[0]![0]).toBe('copy')
    })

    it('keeps the menu open and skips the action when onSelect prevents the default', async () => {
      const onAction = vi.fn()
      const wrapper = await mountSuspended(Menu, {
        props: { defaultOpen: true, items: [{ label: 'Zoom in', onSelect: (event: Event) => event.preventDefault() }], onAction }
      })

      await wrapper.find('[role="menuitem"]').trigger('click')

      expect(onAction).not.toHaveBeenCalled()
      expect(wrapper.emitted('openChange')).toBeUndefined()
    })

    it('keeps the menu open with closeOnSelect false', async () => {
      const onAction = vi.fn()
      const wrapper = await mountSuspended(Menu, {
        props: { defaultOpen: true, items: [{ label: 'Zoom in', closeOnSelect: false }], onAction }
      })

      await wrapper.find('[role="menuitem"]').trigger('click')

      expect(onAction).toHaveBeenCalledTimes(1)
      expect(wrapper.emitted('openChange')).toBeUndefined()
    })

    it('does not run a disabled item', async () => {
      const onSelect = vi.fn()
      const wrapper = await mountSuspended(Menu, {
        props: { defaultOpen: true, items: [{ label: 'API', disabled: true, onSelect }] }
      })

      await wrapper.find('[role="menuitem"]').trigger('click')
      expect(onSelect).not.toHaveBeenCalled()
    })

    it('runs the onClick of an item without `to`, unless it is disabled', async () => {
      const onClick = vi.fn()
      const wrapper = await mountSuspended(Menu, { props: { defaultOpen: true, items: [{ label: 'Log out', onClick }, { label: 'API', disabled: true, onClick }] } })

      await wrapper.findAll('[role="menuitem"]')[1]!.trigger('click')
      expect(onClick).not.toHaveBeenCalled()

      await wrapper.findAll('[role="menuitem"]')[0]!.trigger('click')
      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick.mock.calls[0]![0]).toBeInstanceOf(MouseEvent)
    })

    it('keeps an item pending while the Promise of its onSelect runs', async () => {
      let done!: () => void
      const wrapper = await mountSuspended(Menu, {
        props: { defaultOpen: true, items: [{ label: 'Save', icon: 'i-lucide-save', onSelect: () => new Promise<void>(resolve => done = resolve) }] }
      })

      const item = wrapper.find('[role="menuitem"]')
      await item.trigger('click')

      await vi.waitFor(() => expect(item.attributes()).toMatchObject({ 'data-pending': '', 'aria-busy': 'true', 'aria-disabled': 'true' }))
      expect(item.find('[data-slot="menu-item-icon"]').classes()).toContain('animate-spin')
      expect(wrapper.emitted('openChange')).toBeUndefined()

      done()
      await vi.waitFor(() => expect(wrapper.emitted('openChange')!.at(-1)).toMatchObject([false, { reason: 'item-press' }]))
    })

    it('toggles a checkbox item and keeps the menu open', async () => {
      const onCheckedChange = vi.fn()
      const wrapper = await mountSuspended(Menu, {
        props: { defaultOpen: true, items: [{ type: 'checkbox', value: 'bookmarks', label: 'Show bookmarks', onCheckedChange }] }
      })

      const item = wrapper.find('[role="menuitemcheckbox"]')
      expect(item.attributes('aria-checked')).toBe('false')

      await item.trigger('click')

      await vi.waitFor(() => expect(item.attributes('aria-checked')).toBe('true'))
      expect(onCheckedChange.mock.calls[0]).toMatchObject([true, { reason: 'item-press' }])
      expect(wrapper.emitted('checkedChange')![0]).toMatchObject([true, { value: 'bookmarks' }])
      expect(wrapper.emitted('openChange')).toBeUndefined()
    })

    it('keeps a controlled checkbox item as it is passed', async () => {
      const wrapper = await mountSuspended(Menu, {
        props: { defaultOpen: true, items: [{ type: 'checkbox', value: 'bookmarks', label: 'Show bookmarks', checked: false }] }
      })

      const item = wrapper.find('[role="menuitemcheckbox"]')
      await item.trigger('click')

      expect(wrapper.emitted('checkedChange')![0]).toMatchObject([true, { value: 'bookmarks' }])
      expect(item.attributes('aria-checked')).toBe('false')
    })

    it('selects a radio item in its group and keeps the menu open', async () => {
      const onValueChange = vi.fn()
      const wrapper = await mountSuspended(Menu, {
        props: { defaultOpen: true, items: [{ type: 'radio-group', name: 'position', defaultValue: 'bottom', onValueChange, items: [{ value: 'top', label: 'Top' }, { value: 'bottom', label: 'Bottom' }] }] }
      })

      const radios = wrapper.findAll('[role="menuitemradio"]')
      await radios[0]!.trigger('click')

      await vi.waitFor(() => expect(radios.map(radio => radio.attributes('aria-checked'))).toEqual(['true', 'false']))
      expect(onValueChange.mock.calls[0]).toMatchObject(['top', { reason: 'item-press' }])
      expect(wrapper.emitted('valueChange')![0]).toMatchObject(['top', { group: 'position' }])
      expect(wrapper.emitted('openChange')).toBeUndefined()
    })

    it('hands the payload of the controller to the content slots', async () => {
      const controller = createMenuController<{ name: string }>()
      const wrapper = await mountSuspended(Menu, {
        props: { controller: controller as any, items: ['Open', 'Rename'] },
        slots: { 'content-top': ({ payload }: { payload?: { name: string } }) => h('p', payload?.name) } as any,
        attachTo: document.body
      })

      controller.open({ payload: { name: 'Roadmap.pdf' } })

      await vi.waitFor(() => expect(wrapper.find('[data-slot="menu-content"] p').text()).toBe('Roadmap.pdf'))
      expect(wrapper.emitted('payloadChange')![0]![0]).toEqual({ name: 'Roadmap.pdf' })
      expect(wrapper.emitted('openChange')![0]).toMatchObject([true, { reason: 'imperative' }])

      wrapper.unmount()
    })
  })

  describe('shortcuts', () => {
    // `mod` is Command on Apple platforms and Control elsewhere: one of the two runs it
    function press(key: string) {
      for (const modifier of ['ctrlKey', 'metaKey']) {
        document.body.dispatchEvent(new KeyboardEvent('keydown', { key, code: `Key${key.toUpperCase()}`, [modifier]: true, bubbles: true }))
      }
    }

    it('follows a link item through the router while the menu is closed', async () => {
      const onSelect = vi.fn()
      const wrapper = await mountSuspended(Menu, {
        props: { items: [{ label: 'Settings', to: '/?tab=settings', shortcut: 'mod+j', onSelect }] },
        slots: { default: () => 'Open' },
        attachTo: document.body
      })
      const vm = wrapper.vm as unknown as { $router: Router }
      const push = vi.spyOn(vm.$router, 'push')

      const click = vi.spyOn(HTMLAnchorElement.prototype, 'click')

      press('j')
      expect(onSelect).toHaveBeenCalledTimes(1)
      expect((click.mock.contexts[0] as HTMLAnchorElement).getAttribute('href')).toBe('/?tab=settings')
      // A link clicked in the Nuxt test app doesn't reach its router, a mounted `ULink` neither
      if (!('$nuxt' in vm)) {
        await vi.waitFor(() => expect(push).toHaveBeenCalledTimes(1))
        expect(vm.$router.resolve(push.mock.calls[0]![0]).fullPath).toBe('/?tab=settings')
      }
      // The link it clicked is gone
      expect(document.body.querySelector('a[href="/?tab=settings"]')).toBeNull()

      click.mockRestore()
      push.mockRestore()
      wrapper.unmount()
    })

    it('skips @action when the onSelect of a closed item prevents the default', async () => {
      const onAction = vi.fn()
      const onSelect = vi.fn((event: Event) => event.preventDefault())
      const wrapper = await mountSuspended(Menu, {
        props: { items: [{ label: 'Zoom in', shortcut: 'mod+i', onSelect }, { label: 'Zoom out', shortcut: 'mod+o' }], onAction },
        slots: { default: () => 'Open' },
        attachTo: document.body
      })

      press('i')
      expect(onSelect).toHaveBeenCalledTimes(1)
      expect(onAction).not.toHaveBeenCalled()

      press('o')
      expect(onAction).toHaveBeenCalledTimes(1)
      expect(onAction.mock.calls[0]![0]).toBe('Zoom out')

      wrapper.unmount()
    })

    it('clicks a link like the item would, with its target', async () => {
      const clicked: { href: string | null, target: string | null }[] = []
      const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
        clicked.push({ href: this.getAttribute('href'), target: this.getAttribute('target') })
      })
      try {
        const wrapper = await mountSuspended(Menu, {
          props: { items: [
            { label: 'Docs', to: 'https://ui.nuxt.com', target: '_blank', shortcut: 'mod+k' },
            { label: 'Prevented', to: '/prevented', shortcut: 'mod+l', onSelect: (event: Event) => event.preventDefault() }
          ] },
          slots: { default: () => 'Open' },
          attachTo: document.body
        })

        press('k')
        press('l')
        expect(clicked).toEqual([{ href: 'https://ui.nuxt.com', target: '_blank' }])

        wrapper.unmount()
      } finally {
        click.mockRestore()
      }
    })
  })

  it('keeps the closed content in the page with content.keepMounted', async () => {
    const wrapper = await mountSuspended(Menu, { props: { open: false, items, content: { keepMounted: true } } })

    const content = wrapper.find('[data-slot="menu-content"]')
    expect(content.exists()).toBe(true)
    expect(content.attributes('data-closed')).toBe('')
  })

  it('unmounts the closed content by default', async () => {
    const wrapper = await mountSuspended(Menu, { props: { open: false, items } })

    expect(wrapper.find('[data-slot="menu-content"]').exists()).toBe(false)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Menu, {
      props,
      slots: { default: () => h('button', 'Open') }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  test('should have the correct types', () => {
    // normal
    expectSlotProps('item', () => Menu({
      items: [{ label: 'foo', value: 'bar' }]
    })).toEqualTypeOf<{ item: { label: string, value: string }, index: number, active: boolean, checked: boolean | undefined, pending: boolean, error: unknown, ui: Menu['ui'] }>()

    // groups
    expectSlotProps('item', () => Menu({
      items: [{ type: 'group' as const, items: [{ label: 'foo', value: 'bar' }] }]
    })).toEqualTypeOf<{ item: { label: string, value: string }, index: number, active: boolean, checked: boolean | undefined, pending: boolean, error: unknown, ui: Menu['ui'] }>()

    // custom
    expectSlotProps('item', () => Menu({
      items: [{ label: 'foo', value: 'bar', custom: 'nice' }]
    })).toEqualTypeOf<{ item: { label: string, value: string, custom: string }, index: number, active: boolean, checked: boolean | undefined, pending: boolean, error: unknown, ui: Menu['ui'] }>()
  })
})
