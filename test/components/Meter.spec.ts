import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { renderEach } from '../component-render'
import type { MeterValueState } from '@ui-sdk/vue/meter'
import Meter from '../../src/runtime/components/Meter.vue'
import theme from '#build/ui/meter'

describe('Meter', () => {
  const sizes = Object.keys(theme.variants.size) as any

  renderEach(Meter, [
    // Props
    ['with value', { props: { value: 50 } }],
    ['with label', { props: { value: 50, label: 'Storage used' } }],
    ['with status', { props: { value: 50, status: true } }],
    ['with min and max', { props: { value: 720, min: 300, max: 850, status: true } }],
    ['with format', { props: { value: 120, max: 250, status: true, format: { style: 'unit', unit: 'gigabyte' } } }],
    ['with locale', { props: { value: 40, status: true, locale: 'de-DE' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { value: 50, size } }]),
    ['with color neutral', { props: { color: 'neutral', value: 50 } }],
    ['with custom color', { props: { color: '#8b5cf6', value: 50 } }],
    ['with as', { props: { value: 50, as: 'section' } }],
    ['with class', { props: { value: 50, class: 'w-48' } }],
    ['with ui', { props: { value: 50, ui: { track: 'bg-default' } } }],
    // Slots
    ['with label slot', { props: { value: 50 }, slots: { label: () => 'Label slot' } }],
    ['with value slot', { props: { value: 50 }, slots: { value: () => 'Value slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Meter, {
      props: { value: 68, status: true, label: 'Storage used' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('is the meter, named by its label, with the value', async () => {
    const wrapper = await mountSuspended(Meter, { props: { value: 40, label: 'Storage used' } })
    const root = wrapper.find('[data-slot="meter"]')
    const label = wrapper.find('[data-slot="meter-label"]')

    expect(root.attributes('role')).toBe('meter')
    expect(root.attributes('aria-labelledby')).toBe(label.attributes('id'))
    expect(root.attributes('aria-valuenow')).toBe('40')
    expect(root.attributes('aria-valuetext')).toBe('40%')
    expect(root.attributes('style')).toContain('--meter-value: 40%')
  })

  it('takes its name from `aria-label` without a label', async () => {
    const wrapper = await mountSuspended(Meter, { props: { value: 40 }, attrs: { 'aria-label': 'Storage' } })

    expect(wrapper.find('[data-slot="meter"]').attributes('aria-label')).toBe('Storage')
  })

  it('fills the indicator from the value', async () => {
    const wrapper = await mountSuspended(Meter, { props: { value: 25 } })

    expect(wrapper.find('[data-slot="meter-indicator"]').attributes('style')).toContain('width: 25%')
  })

  it('places the value between `min` and `max`', async () => {
    const wrapper = await mountSuspended(Meter, { props: { value: 720, min: 300, max: 850, status: true, format: { style: 'decimal' } } })

    expect(wrapper.find('[data-slot="meter-value"]').text()).toBe('720')
    expect(wrapper.find('[data-slot="meter"]').attributes('style')).toContain('--meter-value: 76.36')
  })

  it('clamps a value outside the range', async () => {
    const wrapper = await mountSuspended(Meter, { props: { value: 140, status: true } })

    expect(wrapper.find('[data-slot="meter"]').attributes('aria-valuenow')).toBe('100')
    expect(wrapper.find('[data-slot="meter-indicator"]').attributes('style')).toContain('width: 100%')
  })

  it('formats the value with `format` and `locale`', async () => {
    const unit = await mountSuspended(Meter, { props: { value: 120, max: 250, status: true, format: { style: 'unit', unit: 'gigabyte' } } })
    const locale = await mountSuspended(Meter, { props: { value: 40, status: true, locale: 'de-DE' } })

    expect(unit.find('[data-slot="meter-value"]').text()).toBe('120 GB')
    expect(locale.find('[data-slot="meter-value"]').text()).toBe('40 %')
  })

  it('announces `getValueLabel`', async () => {
    const wrapper = await mountSuspended(Meter, { props: { value: 750, max: 1000, getValueLabel: (value: number, { max }: { max: number }) => `${value} of ${max} requests` } })

    expect(wrapper.find('[data-slot="meter"]').attributes('aria-valuetext')).toBe('750 of 1000 requests')
  })

  it('follows a new value', async () => {
    const wrapper = await mountSuspended(Meter, { props: { value: 20 } })
    await wrapper.setProps({ value: 60 })

    expect(wrapper.find('[data-slot="meter"]').attributes('aria-valuenow')).toBe('60')
  })

  it('gives the value slot the formatted text and the state', async () => {
    const wrapper = await mountSuspended(Meter, {
      props: { value: 60 },
      slots: { value: ({ text, percent }: MeterValueState) => `${text} ${percent}` }
    })

    expect(wrapper.find('[data-slot="meter-value"]').text()).toBe('60% 60')
  })

  it('renders the value on the server', async () => {
    const html = await renderToString(createSSRApp({ render: () => h(Meter, { value: 40, status: true, label: 'Storage' }) }))

    expect(html).toContain('aria-valuenow="40"')
    expect(html).toContain('40%')
  })
})
