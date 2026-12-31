import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { nextTick, ref } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import type { AppConfig } from '@nuxt/schema'
import NavigationMenu from '../../src/runtime/components/NavigationMenu.vue'
import type { ComponentConfig } from '../../src/runtime/types/tv'
import { expectSlotProps } from '../utils/types'
import theme from '#build/ui/navigation-menu'

type NavigationMenu = ComponentConfig<typeof theme, AppConfig, 'navigationMenu'>

describe('NavigationMenu', () => {
  const variants = Object.keys(theme.variants.variant) as any

  const items = [
    [{
      label: 'Links',
      type: 'label'
    }, {
      label: 'Documentation',
      icon: 'i-lucide-book-open',
      badge: 10,
      children: [{
        label: 'Introduction',
        description: 'Fully styled and customizable components for Nuxt.',
        icon: 'i-lucide-house'
      }, {
        label: 'Installation',
        description: 'Learn how to install and configure Nuxt UI in your application.',
        icon: 'i-lucide-cloud-download'
      }, {
        label: 'Theming',
        description: 'Learn how to customize the look and feel of the components.',
        icon: 'i-lucide-swatch-book'
      }, {
        label: 'Shortcuts',
        description: 'Learn how to display and define keyboard shortcuts in your app.',
        icon: 'i-lucide-monitor'
      }]
    }, {
      label: 'Components',
      icon: 'i-lucide-box',
      active: true,
      children: [{
        label: 'Link',
        icon: 'i-lucide-file',
        description: 'Use NuxtLink with superpowers.',
        to: '/components/link'
      }, {
        label: 'Modal',
        icon: 'i-lucide-file',
        description: 'Display a modal within your application.',
        to: '/components/modal'
      }, {
        label: 'NavigationMenu',
        icon: 'i-lucide-file',
        description: 'Display a list of links.',
        to: '/components/navigation-menu'
      }, {
        label: 'Pagination',
        icon: 'i-lucide-file',
        description: 'Display a list of pages.',
        to: '/components/pagination'
      }, {
        label: 'Popover',
        icon: 'i-lucide-file',
        description: 'Display a non-modal dialog that floats around a trigger element.',
        to: '/components/popover'
      }, {
        label: 'Progress',
        icon: 'i-lucide-file',
        description: 'Show a horizontal bar to indicate task progression.',
        to: '/components/progress'
      }]
    }], [{
      label: 'GitHub',
      icon: 'i-simple-icons-github',
      to: 'https://github.com/nuxt/ui',
      target: '_blank'
    }, {
      label: 'Help',
      icon: 'i-lucide-circle-help',
      disabled: true
    }]
  ]

  const props = { items }

  renderEach(NavigationMenu, [
    // Props
    ['with items', { props }],
    ['with modelValue', { props: { ...props, modelValue: 'item-0' } }],
    ['with defaultValue', { props: { ...props, defaultValue: 'item-0' } }],
    ['with valueKey', { props: { ...props, valueKey: 'label', defaultValue: 'Documentation' } }],
    ['with labelKey', { props: { ...props, labelKey: 'icon' } }],
    ['with arrow', { props: { ...props, arrow: true, modelValue: 'item-0' } }],
    ['with orientation vertical', { props: { ...props, orientation: 'vertical', modelValue: 'item-0' } }],
    ['with orientation vertical and collapsed', { props: { ...props, orientation: 'vertical', modelValue: 'item-0', collapsed: true } }],
    ['with content orientation vertical', { props: { ...props, contentOrientation: 'vertical', modelValue: 'item-0' } }],
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { ...props, variant } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { ...props, variant, color: 'neutral' } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { ...props, variant, highlight: true } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { ...props, variant, color: 'neutral', highlight: true } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight neutral`, { props: { ...props, variant, color: 'neutral', highlight: true, highlightColor: 'neutral' } }]),
    ['with chip', { props: { items: [[{ label: 'Guide', icon: 'i-lucide-book-open', chip: true }, { label: 'Components', icon: 'i-lucide-box', chip: { color: 'error' } }]] } }],
    ['with trailingIcon', { props: { ...props, trailingIcon: 'i-lucide-plus' } }],
    ['with externalIcon', { props: { ...props, externalIcon: 'i-lucide-external-link' } }],
    ['without externalIcon', { props: { ...props, externalIcon: false } }],
    ['with unmountOnHide', { props: { ...props, unmountOnHide: false } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'w-48' } }],
    ['with ui', { props: { ...props, ui: { itemLeadingIcon: 'size-4' } } }],
    // Slots
    ['with item slot', { props, slots: { item: () => 'Item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'Item leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'Item label slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Item trailing slot' } }],
    ['with custom slot', { props, slots: { custom: () => 'Custom slot' } }]
  ])

  it('renders a single accordion trigger for a vertical item without `to`', async () => {
    const wrapper = await mountSuspended(NavigationMenu, {
      props: {
        orientation: 'vertical',
        items: [{ label: 'Group', children: [{ label: 'Child', to: '/child' }] }]
      }
    })

    const link = wrapper.find('[data-slot="link"]')
    expect(wrapper.findAll(`[id="${link.attributes('id')}"]`)).toHaveLength(1)

    await wrapper.find('[data-slot="linkTrailing"]').trigger('click')
    expect(wrapper.find('[data-slot="link"]').attributes('data-state')).toBe('open')
  })

  it('keeps the trailing accordion trigger for a vertical item with `to`', async () => {
    const wrapper = await mountSuspended(NavigationMenu, {
      props: {
        orientation: 'vertical',
        items: [{ label: 'Group', to: '/group', children: [{ label: 'Child', to: '/child' }] }]
      }
    })

    expect(wrapper.find('[data-slot="link"]').element.tagName).toBe('A')

    await wrapper.find('[data-slot="linkTrailing"]').trigger('click')
    expect(wrapper.find('[data-slot="content"]').attributes('data-state')).toBe('open')
  })

  it('keeps nested vertical sections out of `modelValue`', async () => {
    const wrapper = await mountSuspended(NavigationMenu, {
      props: {
        orientation: 'vertical',
        valueKey: 'label',
        modelValue: ['Parent'],
        items: [{
          label: 'Parent',
          children: [
            { label: 'Page', to: '/page' },
            { label: 'Nested', children: [{ label: 'Child', to: '/child' }] }
          ]
        }]
      }
    })

    const nested = wrapper.findAll('[data-slot="childItem"] [data-slot="link"]').find(link => link.text().includes('Nested'))
    await nested!.trigger('click')

    expect(nested!.attributes('data-state')).toBe('open')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('toggles a horizontal item with `to` from its trailing area', async () => {
    const wrapper = await mountSuspended(NavigationMenu, {
      props: {
        orientation: 'horizontal',
        items: [{ label: 'Group', to: 'https://nuxt.com', children: [{ label: 'Child', to: '/child' }] }]
      }
    })

    let event: Event | undefined
    wrapper.element.addEventListener('click', (e: Event) => event = e)

    await wrapper.find('[data-slot="linkTrailing"]').trigger('click')

    expect(event?.defaultPrevented).toBe(true)
    expect(wrapper.find('[data-slot="link"]').attributes('data-state')).toBe('open')
  })

  it('does not add a dropdown to a horizontal item whose content slot renders nothing', async () => {
    const wrapper = await mountSuspended(NavigationMenu, {
      props: {
        orientation: 'horizontal',
        modelValue: 'item-1',
        items: [{ label: 'Products', children: [{ label: 'A' }] }, { label: 'Pricing', to: '/pricing' }]
      },
      slots: {
        'item-content': '<template #item-content="{ item }"><span v-if="item.children">More info...</span></template>'
      }
    })

    const [products, pricing] = wrapper.findAll('[data-slot="link"]')
    expect(products!.attributes('aria-expanded')).toBe('false')
    expect(pricing!.attributes('aria-expanded')).toBeUndefined()
    expect(pricing!.find('[data-slot="linkTrailingIcon"]').exists()).toBe(false)
    expect(wrapper.find('[data-slot="content"]').exists()).toBe(false)
  })

  it('opens a dropdown for a horizontal item without children from the shared content slot', async () => {
    const wrapper = await mountSuspended(NavigationMenu, {
      props: {
        orientation: 'horizontal',
        modelValue: 'item-0',
        items: [{ label: 'Docs' }]
      },
      slots: {
        'item-content': () => 'Docs content'
      }
    })

    expect(wrapper.find('[data-slot="link"]').attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('[data-slot="content"]').text()).toContain('Docs content')
  })

  it('keeps the dropdown of a horizontal item with its own content slot that renders nothing', async () => {
    const wrapper = await mountSuspended(NavigationMenu, {
      props: {
        orientation: 'horizontal',
        items: [{ label: 'Docs', slot: 'docs' }]
      },
      slots: {
        'docs-content': '<template #docs-content><span v-if="false">Docs content</span></template>'
      }
    })

    expect(wrapper.find('[data-slot="link"]').attributes('aria-expanded')).toBe('false')
  })

  it('adds a dropdown once the shared content slot renders something', async () => {
    const ready = ref(false)
    const wrapper = await mountSuspended(NavigationMenu, {
      props: {
        orientation: 'horizontal',
        items: [{ label: 'Docs' }]
      },
      slots: {
        'item-content': () => ready.value ? 'Docs content' : []
      }
    })

    expect(wrapper.find('[data-slot="link"]').attributes('aria-expanded')).toBeUndefined()

    ready.value = true
    await nextTick()

    expect(wrapper.find('[data-slot="link"]').attributes('aria-expanded')).toBe('false')
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(NavigationMenu, {
      props: {
        items,
        modelValue: 'item-0'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  test('should have the correct types', () => {
    // normal
    expectSlotProps('item', () => NavigationMenu({
      items: [{ label: 'foo', value: 'bar' }]
    })).toEqualTypeOf<{ item: { label: string, value: string }, index: number, active: boolean, ui: NavigationMenu['ui'] }>()

    // groups
    expectSlotProps('item', () => NavigationMenu({
      items: [[{ label: 'foo', value: 'bar' }]]
    })).toEqualTypeOf<{ item: { label: string, value: string }, index: number, active: boolean, ui: NavigationMenu['ui'] }>()

    // custom
    expectSlotProps('item', () => NavigationMenu({
      items: [{ label: 'foo', value: 'bar', custom: 'nice' }]
    })).toEqualTypeOf<{ item: { label: string, value: string, custom: string }, index: number, active: boolean, ui: NavigationMenu['ui'] }>()

    // custom + groups
    expectSlotProps('item', () => NavigationMenu({
      items: [[{ label: 'foo', value: 'bar', custom: 'nice' }]]
    })).toEqualTypeOf<{ item: { label: string, value: string, custom: string }, index: number, active: boolean, ui: NavigationMenu['ui'] }>()
  })
})
