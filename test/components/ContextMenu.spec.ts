import { h, defineComponent } from 'vue'
import { describe, it, expect, test, expectTypeOf, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import type { AppConfig } from '@nuxt/schema'
import { ContextMenuRoot } from 'reka-ui'
import ContextMenu from '../../src/runtime/components/ContextMenu.vue'
import type { ContextMenuItem, ContextMenuProps } from '../../src/runtime/components/ContextMenu.vue'
import Theme from '../../src/runtime/components/Theme.vue'
import type { ComponentConfig } from '../../src/runtime/types/tv'
import { expectSlotProps } from '../utils/types'
import { renderEach } from '../component-render'
import theme from '#build/ui/context-menu'

type ContextMenu = ComponentConfig<typeof theme, AppConfig, 'contextMenu'>

const ContextMenuWrapper = defineComponent({
  components: {
    UContextMenu: ContextMenu as any
  },
  inheritAttrs: false,
  template: `<UContextMenu v-bind="$attrs">
<span>Right Click</span>

 <template v-for="(_, name) in $slots" #[name]="slotData">
    <slot :name="name" v-bind="slotData" />
  </template>
</UContextMenu>`
})

describe('ContextMenu', () => {
  const sizes = Object.keys(theme.variants.size) as any

  const items = [
    [{
      label: 'Appearance',
      children: [{
        label: 'System',
        icon: 'i-lucide-monitor'
      }, {
        label: 'Light',
        icon: 'i-lucide-sun'
      }, {
        label: 'Dark',
        icon: 'i-lucide-moon'
      }]
    }], [{
      label: 'Show Sidebar',
      color: 'primary',
      kbds: ['meta', 'S']
    }, {
      label: 'Show Toolbar',
      kbds: ['shift', 'meta', 'D']
    }, {
      label: 'Collapse Pinned Tabs',
      disabled: true
    }], [{
      label: 'Refresh the Page'
    }, {
      label: 'Clear Cookies and Refresh'
    }, {
      label: 'Clear Cache and Refresh'
    }, {
      type: 'separator' as const
    }, {
      label: 'Developer',
      children: [[{
        label: 'View Source',
        kbds: ['option', 'meta', 'U']
      }, {
        label: 'Developer Tools',
        kbds: ['option', 'meta', 'I']
      }], [{
        label: 'Inspect Elements',
        kbds: ['option', 'meta', 'C']
      }], [{
        label: 'JavaScript Console',
        kbds: ['option', 'meta', 'J'],
        slot: 'custom'
      }]]
    }], [{
      label: 'GitHub',
      icon: 'i-simple-icons-github',
      to: 'https://github.com/nuxt/ui',
      target: '_blank'
    }]
  ]

  const itemsWithDescription = [
    [{
      label: 'Profile',
      description: 'View and edit your profile',
      icon: 'i-lucide-user',
      children: [{
        label: 'Settings',
        description: 'Configure your preferences',
        icon: 'i-lucide-settings'
      }, {
        label: 'Logout',
        description: 'Sign out of your account',
        icon: 'i-lucide-log-out'
      }]
    }], [{
      label: 'Dashboard',
      description: 'Main overview page',
      color: 'primary',
      kbds: ['meta', 'D']
    }, {
      label: 'Analytics',
      description: 'View detailed statistics',
      kbds: ['shift', 'meta', 'A']
    }]
  ]

  const props = { portal: false, items }

  const radioGroup = {
    type: 'radiogroup',
    label: 'Appearance',
    modelValue: 1,
    children: [
      [{ label: 'Light', value: 1 }],
      [{ label: 'Dark', value: 2 }]
    ]
  } satisfies ContextMenuItem

  renderEach(
    ContextMenuWrapper,
    [
    // Props
      ['with items', { props }],
      ['with radio group items', { props: { ...props, items: [radioGroup] } }],
      ['with items with description', { props: { ...props, items: itemsWithDescription } }],
      ['with labelKey', { props: { ...props, labelKey: 'icon' } }],
      ['with descriptionKey', { props: { ...props, items: itemsWithDescription, descriptionKey: 'label' } }],
      ['with disabled', { props: { ...props, disabled: true } }],
      ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size } }]),
      ['with externalIcon', { props: { ...props, externalIcon: 'i-lucide-external-link' } }],
      ['without externalIcon', { props: { ...props, externalIcon: false } }],
      ['with class', { props: { ...props, class: 'min-w-96' } }],
      ['with ui', { props: { ...props, ui: { itemLeadingIcon: 'size-4' } } }],
      // Slots
      ['with default slot', { props, slots: { default: () => h('span', 'Default slot') } }],
      ['with item slot', { props, slots: { item: () => 'Item slot' } }],
      ['with item-leading slot', { props, slots: { 'item-leading': () => 'Item leading slot' } }],
      ['with item-label slot', { props, slots: { 'item-label': () => 'Item label slot' } }],
      ['with item-description slot', { props: { ...props, items: itemsWithDescription }, slots: { 'item-description': () => 'Item description slot' } }],
      ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Item trailing slot' } }],
      ['with custom slot', { props, slots: { custom: () => 'Custom slot' } }]
    ],
    async (_, options) => {
      const wrapper = await mountSuspended(ContextMenuWrapper, options)

      await wrapper.find('span').trigger('click.right')

      expect(wrapper.html()).toMatchSnapshot()
    }
  )

  it('resolves open and pressOpenDelay from Theme props', async () => {
    const wrapper = await mountSuspended({
      components: { UTheme: Theme, ContextMenuWrapper },
      setup: () => ({ props }),
      template: `<UTheme :props="{ contextMenu: { open: true, pressOpenDelay: 100 } }"><ContextMenuWrapper v-bind="props" /></UTheme>`
    })

    expect(wrapper.find('[data-slot="content"]').exists()).toBe(true)
    expect(wrapper.findComponent(ContextMenuRoot).props('pressOpenDelay')).toBe(100)
  })

  it('renders and selects radio options in place', async () => {
    const onSelect = vi.fn((event: Event) => event.preventDefault())
    const onUpdateModelValue = vi.fn()
    const options = radioGroup.children.flat()
    const group = {
      ...radioGroup,
      title: 'Appearance options',
      children: [options[0]!, { type: 'separator' as const }, { ...options[1]!, slot: 'choice', onSelect }],
      onUpdateModelValue
    }
    const wrapper = await mountSuspended(ContextMenu, {
      props: { ...props, open: true, labelKey: 'title', items: [group, { type: 'radiogroup', children: [[]] }] },
      slots: { 'default': () => h('span', 'Right Click'), 'choice-label': () => 'Dark mode' }
    })

    const content = wrapper.get('[role="menu"]')
    const radios = content.get('[role="group"][aria-label="Appearance options"]').findAll('[role="menuitemradio"]')
    expect(radios.map(radio => radio.attributes('aria-checked'))).toEqual(['true', 'false'])
    expect(radios[1]!.text()).toBe('Dark mode')
    expect(content.find('[role="menuitem"][aria-haspopup]').exists()).toBe(false)
    expect(content.text()).not.toContain('Appearance options')

    await radios[1]!.trigger('click')
    expect(onUpdateModelValue).toHaveBeenCalledExactlyOnceWith(2)
    expect(onSelect).toHaveBeenCalledExactlyOnceWith(expect.any(Event))

    await wrapper.setProps({ items: [{ ...group, modelValue: 2, disabled: true }] })
    expect(radios.map(radio => radio.attributes('aria-checked'))).toEqual(['false', 'true'])
    expect(radios.every(radio => radio.attributes('aria-disabled') === 'true')).toBe(true)

    await wrapper.setProps({ items: [{ ...group, modelValue: undefined, children: [{ label: 'Empty', value: '' }, { label: 'Null', value: null }, { label: 'No value' }] }] })
    expect(content.findAll('[role="menuitemradio"]').map(radio => radio.attributes('aria-checked'))).toEqual(['false', 'false', 'false'])
  })

  it.each([
    [true, false],
    [false, true]
  ])('with unmountOnHide %s keeps the content mounted after closing: %s', async (unmountOnHide, kept) => {
    const wrapper = await mountSuspended(ContextMenu, {
      props: { ...props, open: true, unmountOnHide },
      slots: { default: () => h('span', 'Right Click') }
    })

    expect(wrapper.find('[data-slot="content"]').attributes('data-state')).toBe('open')

    await wrapper.setProps({ open: false })

    await vi.waitFor(() => {
      const content = wrapper.find('[data-slot="content"]')
      expect(content.exists()).toBe(kept)
      if (kept) {
        expect(content.attributes('data-state')).toBe('closed')
        // `v-show` hides the popper wrapper around the content
        expect((content.element.parentElement as HTMLElement).style.display).toBe('none')
      }
    })
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(ContextMenuWrapper, {
      props
    })

    await wrapper.find('span').trigger('click.right')

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  test('should have the correct types', () => {
    expectTypeOf<ContextMenuProps['open']>().toEqualTypeOf<boolean | undefined>()
    expectTypeOf<ContextMenuProps['pressOpenDelay']>().toEqualTypeOf<number | undefined>()

    // normal
    expectSlotProps('item', () => ContextMenu({
      items: [{ label: 'foo', value: 'bar' }]
    })).toEqualTypeOf<{ item: { label: string, value: string }, index: number, active: boolean, ui: ContextMenu['ui'] }>()

    // groups
    expectSlotProps('item', () => ContextMenu({
      items: [[{ label: 'foo', value: 'bar' }]]
    })).toEqualTypeOf<{ item: { label: string, value: string }, index: number, active: boolean, ui: ContextMenu['ui'] }>()

    // custom
    expectSlotProps('item', () => ContextMenu({
      items: [{ label: 'foo', value: 'bar', custom: 'nice' }]
    })).toEqualTypeOf<{ item: { label: string, value: string, custom: string }, index: number, active: boolean, ui: ContextMenu['ui'] }>()

    // custom + groups
    expectSlotProps('item', () => ContextMenu({
      items: [[{ label: 'foo', value: 'bar', custom: 'nice' }]]
    })).toEqualTypeOf<{ item: { label: string, value: string, custom: string }, index: number, active: boolean, ui: ContextMenu['ui'] }>()
  })
})
