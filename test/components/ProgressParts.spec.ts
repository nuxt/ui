import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import UProgress from '../../src/runtime/components/Progress.vue'
import { Progress, ProgressLabel, ProgressValue, ProgressTrack, ProgressIndicator, ProgressSteps, ProgressStep, unstyled } from '../../src/runtime/parts/progress'

describe('Progress parts', () => {
  // An upload: the label and the value on one row above the track
  const Upload = defineComponent({
    setup: () => () => h(Progress, { value: 40 }, () => [
      h('div', { class: 'row' }, [
        h(ProgressLabel, () => 'Uploading'),
        h(ProgressValue)
      ]),
      h(ProgressTrack, () => h(ProgressIndicator))
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Upload)

    expect(wrapper.find('[data-slot="progress"] > .row > [data-slot="progress-value"]').text()).toBe('40%')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UProgress gives it', async () => {
    const parts = await mountSuspended(Upload)
    const progress = await mountSuspended(UProgress, { props: { value: 40, label: 'Uploading', status: true } })

    for (const slot of ['progress', 'progress-label', 'progress-value', 'progress-track', 'progress-indicator']) {
      expect(classes(parts, slot), slot).toEqual(classes(progress, slot))
    }
  })

  it('names the progressbar with the label', async () => {
    const wrapper = await mountSuspended(Upload)
    const root = wrapper.find('[role="progressbar"]')
    const label = wrapper.find('[data-slot="progress-label"]')

    expect(root.attributes('aria-valuenow')).toBe('40')
    expect(root.attributes('aria-labelledby')).toBe(label.attributes('id'))
  })

  it('takes the variants, `ui`, `class` and `as`', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Progress, { value: 40, as: 'section', orientation: 'vertical', class: 'h-48', ui: { indicator: 'rounded-none' } }, () => [
        h(ProgressTrack, () => h(ProgressIndicator, { class: 'opacity-50' })),
        h(ProgressSteps, () => h(ProgressStep, { step: 'active' }, () => 'Cloning'))
      ])
    }))

    expect(wrapper.find('section[data-slot="progress"]').classes()).toContain('h-48')
    const indicator = wrapper.find('[data-slot="progress-indicator"]')
    expect(indicator.classes()).toContain('rounded-none')
    expect(indicator.classes()).toContain('opacity-50')
    expect(indicator.classes()).toContain('h-(--progress-value)')
    expect(wrapper.find('[data-slot="progress-step"]').classes()).toContain('opacity-100')
  })

  it('exports the unstyled parts', () => {
    expect(Object.keys(unstyled)).toEqual(['Root', 'Label', 'Value', 'Track', 'Indicator'])
  })
})
