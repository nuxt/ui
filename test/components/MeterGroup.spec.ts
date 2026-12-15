import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import type { MeterGroupItem } from '../../src/runtime/components/MeterGroup.vue'
import MeterGroup from '../../src/runtime/components/MeterGroup.vue'
import theme from '#build/ui/meter-group'

describe('MeterGroup', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const orientations = Object.keys(theme.variants.orientation) as any

  const items: MeterGroupItem[] = [
    { label: 'System', value: 24, color: 'neutral', icon: 'i-lucide-cog' },
    { label: 'Apps', value: 8, color: 'error', icon: 'i-lucide-app-window' },
    { label: 'Documents', value: 12, color: 'warning' },
    { label: 'Multimedia', value: 42, color: 'success' }
  ]

  const props = { items, max: 128 }

  renderEach(MeterGroup, [
    // Props
    ['with items', { props: { items } }],
    ['without items', { props: {} }],
    ['with max', { props }],
    ['with invalid max', { props: { items, max: 0 } }],
    ['with status', { props: { ...props, status: true } }],
    ['with values above max', { props: { items: [{ label: 'System', value: 96 }, { label: 'Apps', value: 64 }], max: 128, status: true } }],
    ['with value out of bounds', { props: { items: [{ label: 'System', value: -8 }, { label: 'Apps', value: 512 }], max: 128 } }],
    ['without labels', { props: { items: [{ value: 24 }, { value: 8 }], max: 128 } }],
    ['with format', { props: { ...props, format: { style: 'unit', unit: 'gigabyte' } } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size, status: true } }]),
    ...orientations.map((orientation: string) => [`with orientation ${orientation}`, { props: { ...props, orientation, status: true } }]),
    ['with color', { props: { items: [{ label: 'System', value: 24 }, { label: 'Apps', value: 8 }], max: 128, color: 'neutral' } }],
    ['with custom color', { props: { items: [{ label: 'System', value: 24, color: '#8b5cf6' }, { label: 'Apps', value: 8 }], max: 128, color: 'var(--color-green-400)' } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'w-48' } }],
    ['with ui', { props: { ...props, ui: { track: 'bg-default' } } }],
    ['with item ui', { props: { items: [{ label: 'System', value: 24, ui: { itemLabel: 'font-bold' } }], max: 128 } }],
    ['with item class', { props: { items: [{ label: 'System', value: 24, class: 'font-bold' }], max: 128 } }],
    ['with item slot', { props: { items: [{ label: 'System', value: 24, slot: 'custom' }], max: 128 }, slots: { custom: () => 'Custom slot' } }],
    // Slots
    ['with status slot', { props: { ...props, status: true }, slots: { status: () => 'Status slot' } }],
    ['with item slot', { props, slots: { item: () => 'Item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'Leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'Label slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'Trailing slot' } }]
  ])

  it('reads an added color\'s variable and falls back to a CSS color name', async () => {
    const wrapper = await mountSuspended(MeterGroup, {
      props: {
        items: [{ label: 'System', value: 24, color: 'tertiary' }, { label: 'Apps', value: 8, color: 'red' }, { label: 'Other', value: 4, color: '#8b5cf6' }],
        max: 128
      }
    })
    const meters = wrapper.findAll('[data-slot="meter"]')

    expect(meters[0]!.classes()).toContain('[--ui-accent:var(--ui-tertiary)]')
    expect(meters[0]!.attributes('style')).toContain('background-color: var(--ui-tertiary, tertiary)')
    expect(meters[1]!.attributes('style')).toContain('background-color: var(--ui-red, red)')
    expect(meters[2]!.attributes('style')).toContain('background-color: #8b5cf6')
  })

  it('renders each segment as a meter named after its item', async () => {
    const wrapper = await mountSuspended(MeterGroup, { props })
    const meter = wrapper.find('[data-slot="meter"]')

    expect(meter.attributes('role')).toBe('meter')
    expect(meter.attributes('aria-label')).toBe('System')
    expect(meter.attributes('aria-valuenow')).toBe('24')
    expect(meter.attributes('aria-valuemax')).toBe('128')
    expect(meter.attributes('aria-valuetext')).toBe('19%')
    expect(meter.attributes('style')).toContain('--meter-value: 18.75%')
  })

  it('clamps each segment to the range', async () => {
    const wrapper = await mountSuspended(MeterGroup, { props: { items: [{ label: 'System', value: -8 }, { label: 'Apps', value: 512 }], max: 128, status: true } })
    const meters = wrapper.findAll('[data-slot="meter"]')

    expect(meters[0]!.attributes('aria-valuenow')).toBe('0')
    expect(meters[1]!.attributes('aria-valuenow')).toBe('128')
    expect(wrapper.find('[data-slot="meter-group-status"]').text()).toBe('100%')
  })

  it('formats the total and the legend like the meters read them, in the locale', async () => {
    const wrapper = await mountSuspended(MeterGroup, { props: { ...props, status: true, locale: 'de-DE' } })
    const meters = wrapper.findAll('[data-slot="meter"]')
    const legend = wrapper.findAll('[data-slot="meter-group-item-trailing"]')

    expect(wrapper.find('[data-slot="meter-group-status"]').text()).toBe('67\u00A0%')
    expect(legend.map(value => value.text())).toEqual(['19\u00A0%', '6\u00A0%', '9\u00A0%', '33\u00A0%'])
    expect(legend.map(value => value.text())).toEqual(meters.map(meter => meter.attributes('aria-valuetext')))
  })

  it('formats the total and the legend with the format of the meters', async () => {
    const wrapper = await mountSuspended(MeterGroup, { props: { ...props, status: true, format: { style: 'unit', unit: 'gigabyte' } } })
    const meters = wrapper.findAll('[data-slot="meter"]')
    const legend = wrapper.findAll('[data-slot="meter-group-item-trailing"]')

    expect(wrapper.find('[data-slot="meter-group-status"]').text()).toBe('86 GB')
    expect(legend.map(value => value.text())).toEqual(meters.map(meter => meter.attributes('aria-valuetext')))
    expect(legend[0]!.text()).toBe('24 GB')
  })

  it('hides the legend values from screen readers, unless a slot replaces them', async () => {
    const wrapper = await mountSuspended(MeterGroup, { props })
    const slotted = await mountSuspended(MeterGroup, { props, slots: { 'item-trailing': () => '24 GB' } })

    expect(wrapper.findAll('[data-slot="meter-group-item-trailing"]').map(value => value.attributes('aria-hidden'))).toEqual(['true', 'true', 'true', 'true'])
    expect(slotted.find('[data-slot="meter-group-item-trailing"]').attributes('aria-hidden')).toBeUndefined()
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(MeterGroup, {
      props: {
        items,
        max: 128,
        status: true
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
