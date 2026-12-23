import { describe, it, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h, ref } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import { createNavigationMenuController } from '@ui-sdk/vue/navigation-menu'
import { renderEach } from '../component-render'
import NavigationMenu from '../../src/runtime/components/NavigationMenu.vue'
import Sidebar from '../../src/runtime/components/Sidebar.vue'
import Tooltip from '../../src/runtime/components/Tooltip.vue'
import type { NavigationMenuItem } from '../../src/runtime/components/NavigationMenu.vue'
import type { ComponentConfig } from '../../src/runtime/types/tv'
import { expectSlotProps } from '../utils/types'
import type theme from '#build/ui/navigation-menu'

type NavigationMenu = ComponentConfig<typeof theme, AppConfig, 'navigationMenu'>

describe('NavigationMenu', () => {
  const items: NavigationMenuItem[] = [{
    label: 'Documentation',
    value: 'docs',
    icon: 'i-lucide-book-open',
    badge: 10,
    children: [{
      label: 'Introduction',
      description: 'Fully styled and customizable components for Nuxt.',
      icon: 'i-lucide-house',
      to: '/introduction'
    }, {
      label: 'Installation',
      description: 'Learn how to install and configure Nuxt UI in your application.',
      icon: 'i-lucide-cloud-download',
      to: '/installation'
    }]
  }, {
    label: 'Components',
    value: 'components',
    icon: 'i-lucide-box',
    to: '/components',
    active: true,
    children: [{
      label: 'Link',
      icon: 'i-lucide-file',
      description: 'Use NuxtLink with superpowers.',
      to: '/components/link'
    }, {
      label: 'Dialog',
      icon: 'i-lucide-file',
      description: 'Display a dialog within your application.',
      to: '/components/dialog'
    }]
  }, { type: 'separator' }, {
    type: 'group',
    label: 'More',
    items: [{
      label: 'GitHub',
      icon: 'i-simple-icons-github',
      to: 'https://github.com/nuxt/ui',
      target: '_blank'
    }, {
      label: 'Help',
      icon: 'i-lucide-circle-help',
      disabled: true
    }]
  }]

  const props = { items, 'aria-label': 'Main' }

  renderEach(NavigationMenu, [
    // Props
    ['with items', { props }],
    ['with modelValue', { props: { ...props, modelValue: 'docs' } }],
    ['with defaultValue', { props: { ...props, defaultValue: 'components' } }],
    ['with arrow', { props: { ...props, arrow: true, modelValue: 'docs' } }],
    ['with orientation vertical', { props: { ...props, orientation: 'vertical', modelValue: 'docs' } }],
    ['with orientation vertical and collapsed', { props: { ...props, orientation: 'vertical', modelValue: 'docs', collapsed: true, tooltip: true } }],
    ['with content orientation vertical', { props: { ...props, contentOrientation: 'vertical', modelValue: 'docs' } }],
    ['with chip', { props: { items: [{ label: 'Guide', icon: 'i-lucide-book-open', chip: true }, { label: 'Components', icon: 'i-lucide-box', chip: { color: 'error' } }] } }],
    ['with trailingIcon', { props: { ...props, trailingIcon: 'i-lucide-plus' } }],
    ['with externalIcon', { props: { ...props, externalIcon: 'i-lucide-external-link' } }],
    ['without externalIcon', { props: { ...props, externalIcon: false } }],
    ['with content keepMounted', { props: { ...props, content: { keepMounted: true } } }],
    ['with square', { props: { ...props, square: true } }],
    ['with class', { props: { ...props, class: 'w-48' } }],
    ['with ui', { props: { ...props, ui: { linkIcon: 'size-4' } } }],
    // Slots
    ['with item slot', { props, slots: { item: () => 'Item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'Item leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'Item label slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Item trailing slot' } }],
    ['with item-content slot', { props: { ...props, modelValue: 'docs' }, slots: { 'item-content': () => 'Item content slot' } }],
    ['with list-leading slot', { props, slots: { 'list-leading': () => 'List leading slot' } }],
    ['with list-trailing slot', { props, slots: { 'list-trailing': () => 'List trailing slot' } }],
    ['with custom slot', { props: { items: [{ label: 'Custom', slot: 'custom' as const }] }, slots: { custom: () => 'Custom slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(NavigationMenu, { props: { ...props, modelValue: 'docs' } })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('passes accessibility tests in a collapsed vertical menu', async () => {
    const wrapper = await mountSuspended(NavigationMenu, { props: { ...props, orientation: 'vertical', collapsed: true, modelValue: 'docs' } })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('structure', () => {
    it('renders a navigation landmark with UI SDK parts', async () => {
      const wrapper = await mountSuspended(NavigationMenu, { props })

      const nav = wrapper.find('nav')

      expect(nav.attributes('data-slot')).toBe('navigation-menu')
      expect(nav.attributes('aria-label')).toBe('Main')
      expect(wrapper.find('[data-slot="navigation-menu-list"]').exists()).toBe(true)
      expect(wrapper.find('[data-slot="navigation-menu-viewport"]').exists()).toBe(true)
    })

    it('renders an item with children and no link as a trigger', async () => {
      const wrapper = await mountSuspended(NavigationMenu, { props })
      const trigger = wrapper.findAll('[data-slot="navigation-menu-trigger"]')[0]!

      expect(trigger.element.tagName).toBe('BUTTON')
      expect(trigger.text()).toContain('Documentation')
      expect(trigger.attributes('aria-expanded')).toBe('false')
    })

    it('renders an item with a link and children as a link and a trigger beside it', async () => {
      const wrapper = await mountSuspended(NavigationMenu, { props })
      const item = wrapper.findAll('[data-slot="navigation-menu-item"]')[1]!
      const link = item.find('[data-slot="navigation-menu-link"]')
      const trigger = item.find('[data-slot="navigation-menu-trigger"]')

      expect(link.element.tagName).toBe('A')
      expect(link.attributes('href')).toBe('/components')
      expect(link.attributes('aria-current')).toBe('page')
      expect(trigger.attributes('aria-label')).toBe('More Components pages')
    })

    it('renders an item without a link as its `as`', async () => {
      const wrapper = await mountSuspended(NavigationMenu, { props: { items: [{ label: 'More', as: 'span' }] } })

      expect(wrapper.find('[data-slot="navigation-menu-link"]').element.tagName).toBe('SPAN')
    })

    it('names the links of a panel after UI SDK\'s link part, with the classes of `childLink`', async () => {
      const wrapper = await mountSuspended(NavigationMenu, { props: { ...props, content: { keepMounted: true }, ui: { childLink: 'child-link-class' } } })
      const links = wrapper.findAll('[data-slot="navigation-menu-content"] a')

      expect(links.length).toBeGreaterThan(0)
      for (const link of links) {
        expect(link.attributes('data-slot')).toBe('navigation-menu-link')
        expect(link.classes()).toContain('child-link-class')
      }
    })

    it('renders groups and separators', async () => {
      const wrapper = await mountSuspended(NavigationMenu, { props })

      expect(wrapper.find('[data-slot="navigation-menu-separator"]').attributes('aria-hidden')).toBe('true')
      expect(wrapper.find('[data-slot="navigation-menu-group-list"]').attributes('aria-label')).toBe('More')
      expect(wrapper.find('[data-slot="navigation-menu-group-label"]').text()).toBe('More')
    })

    it('renders no viewport with `viewport: false`, each panel is its own popup', async () => {
      const wrapper = await mountSuspended(NavigationMenu, { props: { ...props, viewport: false, defaultValue: 'docs' } })
      await flushPromises()

      expect(wrapper.find('[data-slot="navigation-menu-viewport"]').exists()).toBe(false)
      expect(wrapper.find('[data-slot="navigation-menu-content"]').exists()).toBe(true)
    })

    it('marks a collapsed vertical menu', async () => {
      const wrapper = await mountSuspended(NavigationMenu, { props: { ...props, orientation: 'vertical', collapsed: true } })

      const nav = wrapper.find('nav')

      expect(nav.attributes('data-orientation')).toBe('vertical')
      expect(nav.attributes('data-collapsed')).toBeDefined()
      // A collapsed item with a link and children is a trigger alone, its panel holds its label
      expect(wrapper.findAll('[data-slot="navigation-menu-item"]')[1]!.find('[data-slot="navigation-menu-link"]').exists()).toBe(false)
    })
  })

  describe('in a collapsed sidebar', () => {
    const InSidebar = defineComponent({
      props: { open: Boolean },
      setup(p) {
        const open = ref(p.open)

        return () => h(Sidebar, {
          'collapsible': 'icon',
          'breakpoint': 'sm',
          'open': open.value,
          'onUpdate:open': (value: boolean) => {
            open.value = value
          }
        }, { default: () => h(NavigationMenu, { ...props, orientation: 'vertical' }) })
      }
    })

    it('follows the sidebar\'s `data-collapsible` and gives each item a tooltip', async () => {
      const wrapper = await mountSuspended(InSidebar)

      expect(wrapper.find('[data-slot="sidebar"]').attributes('data-collapsible')).toBe('icon')
      expect(wrapper.find('[data-slot="navigation-menu-link-label"]').classes()).toContain('group-data-[collapsible=icon]/sidebar:sr-only')
      expect(wrapper.findAllComponents(Tooltip).length).toBeGreaterThan(0)
    })

    it('shows no tooltip once the sidebar is expanded', async () => {
      const wrapper = await mountSuspended(InSidebar, { props: { open: true } })

      expect(wrapper.findAllComponents(Tooltip)).toHaveLength(0)
    })
  })

  describe('behavior', () => {
    it('opens the panel of a trigger on press', async () => {
      const wrapper = await mountSuspended(NavigationMenu, { props })

      await wrapper.find('[data-slot="navigation-menu-trigger"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['docs'])
      expect(wrapper.emitted('valueChange')?.[0]?.[1]).toMatchObject({ reason: 'trigger-press' })
      expect(wrapper.find('[data-slot="navigation-menu-content"]').text()).toContain('Introduction')
    })

    it('opens the panel of a link from the trigger beside it', async () => {
      const wrapper = await mountSuspended(NavigationMenu, { props })

      await wrapper.findAll('[data-slot="navigation-menu-item"]')[1]!.find('[data-slot="navigation-menu-trigger"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['components'])
    })

    it('follows a controlled value', async () => {
      const wrapper = await mountSuspended(NavigationMenu, { props: { ...props, modelValue: 'docs' } })

      expect(wrapper.findAll('[data-slot="navigation-menu-trigger"]')[0]!.attributes('aria-expanded')).toBe('true')

      await wrapper.setProps({ modelValue: null })
      await flushPromises()

      expect(wrapper.findAll('[data-slot="navigation-menu-trigger"]')[0]!.attributes('aria-expanded')).toBe('false')
    })

    it('opens and closes from a controller', async () => {
      const controller = createNavigationMenuController()
      const wrapper = await mountSuspended(NavigationMenu, { props: { ...props, controller } })

      controller.setValue('components')
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['components'])

      controller.close()
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([null])
    })

    it('closes the menu from the `item-content` slot', async () => {
      const wrapper = await mountSuspended(NavigationMenu, {
        props: { ...props, defaultValue: 'docs' },
        slots: { 'item-content': ({ close }: { close: () => void }) => [h('button', { 'data-test': 'close', 'onClick': close }, 'Close')] }
      })

      await wrapper.find('[data-test="close"]').trigger('click')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([null])
    })

    it('runs the onClick of an item without `to`, unless it is disabled', async () => {
      const onClick = vi.fn()
      const wrapper = await mountSuspended(NavigationMenu, { props: { items: [{ label: 'Log out', onClick }, { label: 'API', disabled: true, onClick }] } })

      await wrapper.findAll('[data-slot="navigation-menu-link"]')[1]!.trigger('click')
      expect(onClick).not.toHaveBeenCalled()

      await wrapper.findAll('[data-slot="navigation-menu-link"]')[0]!.trigger('click')
      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick.mock.calls[0]![0]).toBeInstanceOf(MouseEvent)
    })

    it('runs the onClick of an item that opens a panel, and of a link once', async () => {
      const onClick = vi.fn()
      const wrapper = await mountSuspended(NavigationMenu, { props: { items: [{ label: 'Docs', onClick, children: [{ label: 'Button' }] }, { label: 'Home', to: '/', onClick }] } })

      await wrapper.find('[data-slot="navigation-menu-trigger"]').trigger('click')
      expect(onClick).toHaveBeenCalledTimes(1)

      await wrapper.find('a').trigger('click')
      expect(onClick).toHaveBeenCalledTimes(2)
    })

    it('calls `onSelect` of a link', async () => {
      let selected = false
      const wrapper = await mountSuspended(NavigationMenu, { props: { items: [{ label: 'Action', onSelect: () => {
        selected = true
      } }] } })

      await wrapper.find('[data-slot="navigation-menu-link"]').trigger('click')

      expect(selected).toBe(true)
    })

    it('opens a nested menu for children with children', async () => {
      const wrapper = await mountSuspended(NavigationMenu, {
        props: {
          defaultValue: 'components',
          items: [{
            label: 'Components',
            value: 'components',
            children: [{ label: 'Overlays', children: [{ label: 'Dialog', to: '/dialog' }] }, { label: 'Link', to: '/link' }]
          }]
        }
      })

      const nested = wrapper.find('[data-slot="navigation-menu-content"] [data-slot="navigation-menu"]')
      expect(nested.exists()).toBe(true)
      expect(nested.attributes('data-nested')).toBeDefined()
      expect(nested.find('[data-slot="navigation-menu-trigger"]').text()).toContain('Overlays')
    })
  })

  test('should have the correct types', () => {
    // normal
    expectSlotProps('item', () => NavigationMenu({
      items: [{ label: 'foo', value: 'bar' }]
    })).toEqualTypeOf<{ item: { label: string, value: string }, index: number, active: boolean, ui: NavigationMenu['ui'] }>()

    // groups
    expectSlotProps('item', () => NavigationMenu({
      items: [{ type: 'group', items: [{ label: 'foo', value: 'bar' }] }]
    })).toEqualTypeOf<{ item: { label: string, value: string }, index: number, active: boolean, ui: NavigationMenu['ui'] }>()

    // custom
    expectSlotProps('item', () => NavigationMenu({
      items: [{ label: 'foo', value: 'bar', custom: 'nice' }]
    })).toEqualTypeOf<{ item: { label: string, value: string, custom: string }, index: number, active: boolean, ui: NavigationMenu['ui'] }>()
  })
})
