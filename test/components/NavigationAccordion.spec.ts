import { describe, it, expect, expectTypeOf, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { AppConfig } from '@nuxt/schema'
import type { DOMWrapper } from '@vue/test-utils'
import { createAccordionController } from '@ui-sdk/vue/accordion'
import { renderEach } from '../component-render'
import { defineComponent, h, ref } from 'vue'
import NavigationAccordion from '../../src/runtime/components/NavigationAccordion.vue'
import Sidebar from '../../src/runtime/components/Sidebar.vue'
import Tooltip from '../../src/runtime/components/Tooltip.vue'
import type { NavigationAccordionItem, NavigationAccordionLinkItem } from '../../src/runtime/components/NavigationAccordion.vue'
import type { NavigationMenuItem } from '../../src/runtime/components/NavigationMenu.vue'
import type { ComponentConfig } from '../../src/runtime/types/tv'
import { expectSlotProps } from '../utils/types'
import type theme from '#build/ui/navigation-accordion'

type NavigationAccordion = ComponentConfig<typeof theme, AppConfig, 'navigationAccordion'>

describe('NavigationAccordion', () => {
  const items = [{
    label: 'Getting Started',
    value: 'getting-started',
    icon: 'i-lucide-book-open',
    badge: 'New',
    children: [{
      label: 'Introduction',
      to: '/getting-started',
      active: true
    }, {
      label: 'Installation',
      to: '/getting-started/installation'
    }]
  }, {
    label: 'Components',
    value: 'components',
    icon: 'i-lucide-box',
    to: '/components',
    children: [{
      label: 'Link',
      to: '/components/link'
    }, {
      label: 'Modal',
      to: '/components/modal',
      disabled: true
    }]
  }, {
    type: 'separator' as const
  }, {
    type: 'group' as const,
    label: 'More',
    items: [{
      label: 'GitHub',
      icon: 'i-simple-icons-github',
      to: 'https://github.com/nuxt/ui',
      target: '_blank'
    }, {
      label: 'Help',
      icon: 'i-lucide-circle-help',
      slot: 'custom' as const
    }]
  }] satisfies NavigationAccordionItem[]

  const props = { items }

  renderEach(NavigationAccordion, [
    // Props
    ['with items', { props }],
    ['with modelValue', { props: { ...props, modelValue: ['components'] } }],
    ['with defaultValue', { props: { ...props, defaultValue: ['components'] } }],
    ['with multiple', { props: { ...props, multiple: true, defaultValue: ['getting-started', 'components'] } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with keepMounted', { props: { ...props, keepMounted: true } }],
    ['with trailingIcon', { props: { ...props, trailingIcon: 'i-lucide-plus' } }],
    ['without externalIcon', { props: { ...props, externalIcon: false } }],
    ['with externalIcon', { props: { ...props, externalIcon: 'i-lucide-external-link' } }],
    ['with class', { props: { ...props, class: 'w-48' } }],
    ['with ui', { props: { ...props, ui: { link: 'px-3' } } }],
    // Slots
    ['with item slot', { props, slots: { item: () => 'Item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'Item leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'Item label slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Item trailing slot' } }],
    ['with custom slot', { props, slots: { custom: () => 'Custom slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(NavigationAccordion, { props: { ...props, defaultValue: ['components'] } })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  type Wrapper = { findAll: (selector: string) => DOMWrapper<Element>[] }
  const triggers = (wrapper: Wrapper) => wrapper.findAll('[data-slot="accordion-trigger"]')

  describe('structure', () => {
    it('renders a navigation landmark with a list of sections', async () => {
      const wrapper = await mountSuspended(NavigationAccordion, { props, attrs: { 'aria-label': 'Docs' } })
      const nav = wrapper.find('nav')

      expect(nav.attributes('data-slot')).toBe('navigation-accordion')
      expect(nav.attributes('aria-label')).toBe('Docs')
      expect(wrapper.find('nav > ul[data-slot="accordion"] > li[data-slot="accordion-item"]').exists()).toBe(true)
    })

    it('runs the onClick of an item without `to`, unless it is disabled', async () => {
      const onClick = vi.fn()
      const wrapper = await mountSuspended(NavigationAccordion, { props: { items: [{ label: 'Log out', onClick }, { label: 'API', disabled: true, onClick }] } })

      await wrapper.findAll('[data-slot="navigation-accordion-link"]')[1]!.trigger('click')
      expect(onClick).not.toHaveBeenCalled()

      await wrapper.findAll('[data-slot="navigation-accordion-link"]')[0]!.trigger('click')
      expect(onClick).toHaveBeenCalledTimes(1)
      expect(onClick.mock.calls[0]![0]).toBeInstanceOf(MouseEvent)
    })

    it('runs the onClick of an item that opens a section, and of a link once', async () => {
      const onClick = vi.fn()
      const wrapper = await mountSuspended(NavigationAccordion, { props: { items: [{ label: 'Docs', onClick, children: [{ label: 'Button' }] }, { label: 'Home', to: '/', onClick }] } })

      await wrapper.find('button[aria-expanded]').trigger('click')
      expect(onClick).toHaveBeenCalledTimes(1)

      await wrapper.find('a').trigger('click')
      expect(onClick).toHaveBeenCalledTimes(2)
    })

    it('renders a section without a link as a trigger with its label', async () => {
      const wrapper = await mountSuspended(NavigationAccordion, { props })
      const trigger = triggers(wrapper)[0]!

      expect(trigger.element.tagName).toBe('BUTTON')
      expect(trigger.text()).toContain('Getting Started')
    })

    it('renders a section with a link as a link and a trigger beside it', async () => {
      const wrapper = await mountSuspended(NavigationAccordion, { props })
      const header = wrapper.findAll('[data-slot="accordion-header"]')[1]!

      expect(header.find('a').attributes('href')).toBe('/components')
      expect(header.find('[data-slot="accordion-trigger"]').attributes('aria-label')).toBe('More Components pages')
    })

    it('renders groups and separators', async () => {
      const wrapper = await mountSuspended(NavigationAccordion, { props })

      expect(wrapper.find('[data-slot="navigation-accordion-separator"]').attributes('aria-hidden')).toBe('true')
      expect(wrapper.find('[data-slot="navigation-accordion-group-list"]').attributes('aria-label')).toBe('More')
      expect(wrapper.find('[data-slot="navigation-accordion-group-label"]').text()).toBe('More')
    })

    it('styles a section through the `ui` of its item', async () => {
      const wrapper = await mountSuspended(NavigationAccordion, {
        props: {
          items: [{
            label: 'Guide',
            ui: { item: 'item-class', header: 'header-class', trigger: 'trigger-class', panel: 'panel-class' },
            children: [{ label: 'Introduction', to: '/guide', ui: { childItem: 'child-item-class', link: 'link-class' } }]
          }] satisfies NavigationAccordionItem[],
          keepMounted: true
        }
      })

      expect(wrapper.find('[data-slot="accordion-item"]').classes()).toContain('item-class')
      expect(wrapper.find('[data-slot="accordion-header"]').classes()).toContain('header-class')
      expect(wrapper.find('[data-slot="accordion-trigger"]').classes()).toContain('trigger-class')
      expect(wrapper.find('[data-slot="accordion-panel"]').classes()).toContain('panel-class')
      expect(wrapper.find('[data-slot="navigation-accordion-item"]').classes()).toContain('child-item-class')
      expect(wrapper.find('[data-slot="navigation-accordion-link"]').classes()).toContain('link-class')
    })

    it('marks the current page', async () => {
      const wrapper = await mountSuspended(NavigationAccordion, { props })

      expect(wrapper.find('a[aria-current="page"]').text()).toBe('Introduction')
    })
  })

  describe('value', () => {
    it('opens the sections that hold the current page', async () => {
      const wrapper = await mountSuspended(NavigationAccordion, { props })

      expect(triggers(wrapper).map(trigger => trigger.attributes('aria-expanded'))).toEqual(['true', 'false'])
    })

    it('opens a section on press and emits its value', async () => {
      const wrapper = await mountSuspended(NavigationAccordion, { props: { ...props, defaultValue: [] } })

      await triggers(wrapper)[1]!.trigger('click')
      await flushPromises()

      expect(triggers(wrapper)[1]!.attributes('aria-expanded')).toBe('true')
      expect(wrapper.emitted('update:modelValue')).toEqual([[['components']]])
      expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: 'trigger-press' })
    })

    it('follows a controlled value', async () => {
      const wrapper = await mountSuspended(NavigationAccordion, { props: { ...props, modelValue: ['components'] } })

      expect(triggers(wrapper).map(trigger => trigger.attributes('aria-expanded'))).toEqual(['false', 'true'])

      await wrapper.setProps({ modelValue: ['getting-started'] })

      expect(triggers(wrapper).map(trigger => trigger.attributes('aria-expanded'))).toEqual(['true', 'false'])
    })

    it('opens and closes sections with a controller', async () => {
      const controller = createAccordionController()
      const wrapper = await mountSuspended(NavigationAccordion, { props: { ...props, defaultValue: [], controller } })

      controller.open('components')
      await flushPromises()
      expect(triggers(wrapper)[1]!.attributes('aria-expanded')).toBe('true')

      controller.closeAll()
      await flushPromises()
      expect(triggers(wrapper)[1]!.attributes('aria-expanded')).toBe('false')
    })

    it('keeps the state of nested sections apart', async () => {
      const nested = [{
        label: 'Guide',
        value: 'guide',
        children: [{
          label: 'Advanced',
          value: 'advanced',
          children: [{ label: 'Hooks', to: '/guide/advanced/hooks' }]
        }]
      }]
      const wrapper = await mountSuspended(NavigationAccordion, { props: { items: nested, defaultValue: ['guide'] } })

      expect(triggers(wrapper).map(trigger => trigger.attributes('aria-expanded'))).toEqual(['true', 'false'])

      await triggers(wrapper)[1]!.trigger('click')
      await flushPromises()

      expect(triggers(wrapper).map(trigger => trigger.attributes('aria-expanded'))).toEqual(['true', 'true'])
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })
  })

  describe('in a collapsed sidebar', () => {
    const InSidebar = defineComponent({
      setup() {
        const open = ref(false)

        return () => h(Sidebar, {
          'collapsible': 'icon',
          'breakpoint': 'sm',
          'open': open.value,
          'onUpdate:open': (value: boolean) => {
            open.value = value
          }
        }, { default: () => h(NavigationAccordion, { ...props, defaultValue: [] }) })
      }
    })

    it('follows the sidebar\'s `data-collapsible` and gives each item a tooltip', async () => {
      const wrapper = await mountSuspended(InSidebar)

      expect(wrapper.find('[data-slot="sidebar"]').attributes('data-collapsible')).toBe('icon')
      expect(wrapper.find('[data-slot="navigation-accordion-link-label"]').classes()).toContain('group-data-[collapsible=icon]/sidebar:sr-only')
      expect(wrapper.findAllComponents(Tooltip).length).toBeGreaterThan(0)
    })

    it('expands the sidebar and opens the section on press', async () => {
      const wrapper = await mountSuspended(InSidebar)

      await triggers(wrapper)[0]!.trigger('click')
      await flushPromises()

      expect(wrapper.find('[data-slot="sidebar"]').attributes('data-state')).toBe('expanded')
      expect(triggers(wrapper)[0]!.attributes('aria-expanded')).toBe('true')
      expect(wrapper.findAllComponents(Tooltip)).toHaveLength(0)
    })
  })

  test('should have the correct types', () => {
    // the item `ui` holds this component's slots
    expectTypeOf<keyof NonNullable<NavigationAccordionLinkItem['ui']>>().toEqualTypeOf<'item' | 'header' | 'link' | 'trigger' | 'linkIcon' | 'linkLeadingAvatar' | 'linkLeadingChip' | 'linkLabel' | 'linkLabelExternalIcon' | 'linkTrailing' | 'linkTrailingBadge' | 'linkTrailingIcon' | 'panel' | 'childItem'>()
    // one list of items fits NavigationMenu too
    expectTypeOf<NavigationMenuItem[]>().toExtend<NavigationAccordionItem[]>()

    // normal
    expectSlotProps('item', () => NavigationAccordion({
      items: [{ label: 'foo', value: 'bar' }]
    })).toEqualTypeOf<{ item: { label: string, value: string }, index: number, active: boolean, open: boolean, ui: NavigationAccordion['ui'] }>()

    // groups
    expectSlotProps('item', () => NavigationAccordion({
      items: [{ type: 'group', items: [{ label: 'foo', value: 'bar' }] }]
    })).toEqualTypeOf<{ item: { label: string, value: string }, index: number, active: boolean, open: boolean, ui: NavigationAccordion['ui'] }>()
  })
})
