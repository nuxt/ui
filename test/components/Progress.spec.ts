import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { renderEach } from '../component-render'
import type { ProgressValueState } from '@ui-sdk/vue/progress'
import Progress from '../../src/runtime/components/Progress.vue'
import theme from '#build/ui/progress'

describe('Progress', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const orientations = Object.keys(theme.variants.orientation) as any
  const animations = Object.keys(theme.variants.animation) as any
  const max = ['Waiting...', 'Cloning...', 'Migrating...', 'Deploying...', 'Done!']

  renderEach(Progress, [
    // Props
    ['with value', { props: { value: 50 } }],
    ['with label', { props: { value: 50, label: 'Exporting video' } }],
    ['with status', { props: { value: 50, status: true } }],
    ['with status inverted', { props: { value: 50, status: true, inverted: true } }],
    ['with status vertical', { props: { value: 50, status: true, orientation: 'vertical' } }],
    ['with max', { props: { value: 2, status: true, max } }],
    ['with max inverted', { props: { value: 2, status: true, inverted: true, max } }],
    ['with min', { props: { value: 3, min: 1, max: 5, status: true } }],
    ['with format', { props: { value: 120, max: 250, status: true, format: { style: 'unit', unit: 'gigabyte' } } }],
    ['with locale', { props: { value: 40, status: true, locale: 'de-DE' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...orientations.map((orientation: string) => [`with orientation ${orientation}`, { props: { orientation } }]),
    ...animations.map((animation: string) => [`with animation ${animation}`, { props: { animation } }]),
    ['with color neutral', { props: { color: 'neutral', value: 50 } }],
    ['with color neutral and max', { props: { color: 'neutral', value: 2, status: true, max } }],
    ['with custom color', { props: { color: '#8b5cf6', value: 2, status: true, max } }],
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'w-48' } }],
    ['with ui', { props: { ui: { track: 'bg-default' } } }],
    // Slots
    ['with label slot', { props: { value: 50 }, slots: { label: () => 'Label slot' } }],
    ['with value slot', { props: { value: 50 }, slots: { value: () => 'Value slot' } }],
    ['with step slot', { props: { value: 2, max }, slots: { 'step-2': () => 'Step slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Progress, {
      props: { value: 75, status: true, label: 'Uploading' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('is the progressbar, named by its label, with the value', async () => {
    const wrapper = await mountSuspended(Progress, { props: { value: 40, label: 'Exporting video' } })
    const root = wrapper.find('[data-slot="progress"]')
    const label = wrapper.find('[data-slot="progress-label"]')

    expect(root.attributes('role')).toBe('progressbar')
    expect(root.attributes('aria-labelledby')).toBe(label.attributes('id'))
    expect(root.attributes('aria-valuenow')).toBe('40')
    expect(root.attributes('aria-valuetext')).toBe('40%')
    expect(root.attributes('style')).toContain('--progress-value: 40%')
  })

  it('takes its name from `aria-label` without a label', async () => {
    const wrapper = await mountSuspended(Progress, { props: { value: 40 }, attrs: { 'aria-label': 'Upload' } })

    expect(wrapper.find('[data-slot="progress"]').attributes('aria-label')).toBe('Upload')
  })

  it('fills the indicator from the value', async () => {
    const wrapper = await mountSuspended(Progress, { props: { value: 25 } })

    expect(wrapper.find('[data-slot="progress-indicator"]').attributes('style')).toContain('width: 25%')
  })

  it('is indeterminate without a value, and shows no value', async () => {
    const wrapper = await mountSuspended(Progress, { props: { status: true } })
    const root = wrapper.find('[data-slot="progress"]')

    expect(root.attributes()).toHaveProperty('data-indeterminate')
    expect(root.attributes('aria-valuenow')).toBeUndefined()
    expect(wrapper.find('[data-slot="progress-value"]').exists()).toBe(false)
    expect(wrapper.find('[data-slot="progress-indicator"]').attributes('style')).toBeUndefined()
  })

  it('reports a finished task with `data-complete`', async () => {
    const wrapper = await mountSuspended(Progress, { props: { value: 100 } })

    expect(wrapper.find('[data-slot="progress"]').attributes()).toHaveProperty('data-complete')
  })

  it('reads a list of steps as the range of their indexes', async () => {
    const wrapper = await mountSuspended(Progress, { props: { value: 2, max, status: true } })
    const root = wrapper.find('[data-slot="progress"]')

    expect(root.attributes('aria-valuemax')).toBe('4')
    expect(wrapper.find('[data-slot="progress-value"]').text()).toBe('50%')
    expect(wrapper.findAll('[data-slot="progress-step"]').map(step => step.classes().includes('opacity-100'))).toEqual([false, false, true, false, false])
  })

  it('clamps a value outside the range', async () => {
    const wrapper = await mountSuspended(Progress, { props: { value: 140, status: true } })

    expect(wrapper.find('[data-slot="progress"]').attributes('aria-valuenow')).toBe('100')
    expect(wrapper.find('[data-slot="progress-indicator"]').attributes('style')).toContain('width: 100%')
  })

  it('formats the value with `format` and `locale`', async () => {
    const wrapper = await mountSuspended(Progress, { props: { value: 40, status: true, locale: 'de-DE' } })

    expect(wrapper.find('[data-slot="progress-value"]').text()).toBe('40\u00A0%')
  })

  it('announces `getValueLabel`', async () => {
    const wrapper = await mountSuspended(Progress, { props: { value: 3, max: 12, getValueLabel: (value: number | null, { max }: { max: number }) => `${value} of ${max} files` } })

    expect(wrapper.find('[data-slot="progress"]').attributes('aria-valuetext')).toBe('3 of 12 files')
  })

  it('gives the value slot the formatted text and the state', async () => {
    const wrapper = await mountSuspended(Progress, {
      props: { value: 60 },
      slots: { value: ({ text, percent, status }: ProgressValueState) => `${text} ${percent} ${status}` }
    })

    expect(wrapper.find('[data-slot="progress-value"]').text()).toBe('60% 60 progressing')
  })

  it('renders the value on the server', async () => {
    const html = await renderToString(createSSRApp({ render: () => h(Progress, { value: 40, status: true, label: 'Upload' }) }))

    expect(html).toContain('aria-valuenow="40"')
    expect(html).toContain('40%')
  })
})
