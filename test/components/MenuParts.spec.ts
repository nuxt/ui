import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { createMenuController } from '@ui-sdk/vue/menu'
import UMenu from '../../src/runtime/components/Menu.vue'
import { Menu, MenuTrigger, MenuContent, MenuList, MenuGroup, MenuGroupLabel, MenuSeparator, MenuItem, MenuItemWrapper, MenuItemLabel, MenuCheckboxItem, MenuSub, MenuSubTrigger, MenuSubContent } from '../../src/runtime/parts/menu'
import { expectSameClasses } from '../utils/parts'

describe('Menu parts', () => {
  // A header above the list, which UMenu only takes through a slot of its own content
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    emits: ['select'],
    setup: (props, { emit }) => () => h(Menu, props.root, () => [
      h(MenuTrigger, { label: 'Open' }),
      h(MenuContent, () => [
        h('header', { class: 'account' }, 'Signed in as Ada'),
        h(MenuList, () => [
          h(MenuGroup, () => [
            h(MenuGroupLabel, () => 'Account'),
            h(MenuItem, { value: 'profile', onSelect: () => emit('select', 'profile') }, () => h(MenuItemWrapper, () => h(MenuItemLabel, () => 'Profile')))
          ]),
          h(MenuSeparator),
          h(MenuItem, { value: 'delete', color: 'error' }, () => h(MenuItemWrapper, () => h(MenuItemLabel, () => 'Delete'))),
          h(MenuCheckboxItem, { value: 'pinned' }, () => h(MenuItemWrapper, () => h(MenuItemLabel, () => 'Pinned')))
        ])
      ])
    ])
  })

  const items = [
    { type: 'group' as const, label: 'Account', items: [{ label: 'Profile', value: 'profile' }] },
    { type: 'separator' as const },
    { label: 'Delete', value: 'delete', color: 'error' as const }
  ]

  it.each([
    ['the defaults', {}],
    ['a size', { size: 'xs' }]
  ])('gives each part the classes UMenu gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: { defaultOpen: true, ...variants } } })
    const menu = await mountSuspended(UMenu, { props: { items, defaultOpen: true, ...variants } as any, slots: { default: () => h('button', 'Open') } })
    await flushPromises()

    expectSameClasses(parts, menu, ['menu-content', 'menu-list', 'menu-group', 'menu-group-label', 'menu-separator', 'menu-item', 'menu-item-wrapper', 'menu-item-label'])
  })

  it('renders the list between the menu and its items like UMenu, with a role of the app\'s first', async () => {
    const parts = await mountSuspended(Composed, { props: { root: { defaultOpen: true } } })
    const menu = await mountSuspended(UMenu, { props: { items, defaultOpen: true } as any, slots: { default: () => h('button', 'Open') } })
    await flushPromises()

    expect(parts.find('[data-slot="menu-list"]').attributes('role')).toBe('presentation')
    expect(parts.find('[data-slot="menu-list"]').attributes('role')).toBe(menu.find('[data-slot="menu-list"]').attributes('role'))

    const own = await mountSuspended(defineComponent({
      setup: () => () => h(Menu, { defaultOpen: true }, () => [h(MenuTrigger, { label: 'Open' }), h(MenuContent, () => h(MenuList, { role: 'group' }))])
    }))
    expect(own.find('[data-slot="menu-list"]').attributes('role')).toBe('group')
  })

  it('styles one item with its own variants', async () => {
    const parts = await mountSuspended(Composed, { props: { root: { defaultOpen: true } } })
    const menu = await mountSuspended(UMenu, { props: { items, defaultOpen: true } as any, slots: { default: () => h('button', 'Open') } })
    await flushPromises()

    const classes = (wrapper: { findAll: typeof parts['findAll'] }) => wrapper.findAll('[data-slot="menu-item"]').find(item => item.text() === 'Delete')!.classes().sort()
    expect(classes(parts)).toEqual(classes(menu))
    expect(parts.findAll('[data-slot="menu-item"]').find(item => item.text() === 'Delete')!.attributes('color')).toBeUndefined()
  })

  it('gives a checkbox item the classes of an item', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { defaultOpen: true } } })

    const checkbox = wrapper.find('[role="menuitemcheckbox"]')
    expect(checkbox.classes().sort()).toEqual(wrapper.find('[role="menuitem"]').classes().sort())
  })

  it('gives a submenu the classes of an item and of the content', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Menu, { defaultOpen: true }, () => [
        h(MenuTrigger, { label: 'Open' }),
        h(MenuContent, () => h(MenuList, () => [
          h(MenuItem, { value: 'profile' }, () => h(MenuItemWrapper, () => h(MenuItemLabel, () => 'Profile'))),
          h(MenuSub, { defaultOpen: true }, () => [
            h(MenuSubTrigger, () => h(MenuItemWrapper, () => h(MenuItemLabel, () => 'More'))),
            h(MenuSubContent, () => h(MenuList, () => h(MenuItem, { value: 'archive' }, () => h(MenuItemWrapper, () => h(MenuItemLabel, () => 'Archive')))))
          ])
        ]))
      ])
    }))
    await flushPromises()

    const item = wrapper.find('[role="menuitem"]:not([aria-haspopup])')
    const trigger = wrapper.find('[role="menuitem"][aria-haspopup]')
    expect(trigger.exists()).toBe(true)
    expect(trigger.classes().sort()).toEqual(item.classes().sort())

    const contents = wrapper.findAll('[role="menu"]')
    expect(contents).toHaveLength(2)
    expect(contents[1]!.classes().sort()).toEqual(contents[0]!.classes().sort())
  })

  it('opens a menu from a trigger outside its root, through a controller', async () => {
    const controller = createMenuController()
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => [
        h(MenuTrigger, { controller, 'icon': 'i-lucide-ellipsis', 'aria-label': 'Actions' }),
        h(UMenu, { controller, items: items as any })
      ]
    }))

    const trigger = wrapper.find('[aria-label="Actions"]')
    expect(trigger.attributes('data-slot')).toBe('menu-trigger')
    expect(trigger.attributes('aria-haspopup')).toBe('menu')

    await trigger.trigger('click')
    await flushPromises()

    expect(wrapper.find('[data-slot="menu-content"]').exists()).toBe(true)
    expect(trigger.attributes('aria-expanded')).toBe('true')
  })

  it('renders one content, the app\'s, and runs an item', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { defaultOpen: true } } })

    expect(wrapper.findAll('[data-slot="menu-content"]')).toHaveLength(1)
    expect(wrapper.find('[data-slot="menu-content"] > .account').exists()).toBe(true)

    await wrapper.find('[role="menuitem"]').trigger('click')
    await flushPromises()

    expect(wrapper.emitted('select')).toEqual([['profile']])
  })
})
