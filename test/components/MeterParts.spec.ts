import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import UMeter from '../../src/runtime/components/Meter.vue'
import { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator, unstyled } from '../../src/runtime/parts/meter'

describe('Meter parts', () => {
  // A storage meter: the track above the label and the value
  const Storage = defineComponent({
    setup: () => () => h(Meter, { value: 68 }, () => [
      h(MeterTrack, () => h(MeterIndicator)),
      h(MeterLabel, () => 'Storage used'),
      h(MeterValue)
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Storage)

    expect(wrapper.find('[data-slot="meter"] > [data-slot="meter-track"] + [data-slot="meter-label"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="meter-value"]').text()).toBe('68%')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UMeter gives it', async () => {
    const parts = await mountSuspended(Storage)
    const meter = await mountSuspended(UMeter, { props: { value: 68, label: 'Storage used', status: true } })

    for (const slot of ['meter', 'meter-label', 'meter-value', 'meter-track', 'meter-indicator']) {
      expect(classes(parts, slot), slot).toEqual(classes(meter, slot))
    }
  })

  it('names the meter with the label', async () => {
    const wrapper = await mountSuspended(Storage)
    const root = wrapper.find('[role="meter"]')
    const label = wrapper.find('[data-slot="meter-label"]')

    expect(root.attributes('aria-valuenow')).toBe('68')
    expect(root.attributes('aria-labelledby')).toBe(label.attributes('id'))
  })

  it('takes the variants, `ui`, `class` and `as`', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Meter, { value: 40, as: 'section', size: 'xl', color: 'neutral', class: 'w-48', ui: { indicator: 'rounded-none' } }, () => [
        h(MeterTrack, () => h(MeterIndicator, { class: 'opacity-50' }))
      ])
    }))

    const root = wrapper.find('section[data-slot="meter"]')
    expect(root.classes()).toContain('w-48')
    expect(root.classes()).toContain('[--ui-control-thickness:var(--ui-control-thickness-xl)]')
    const indicator = wrapper.find('[data-slot="meter-indicator"]')
    expect(indicator.classes()).toContain('rounded-none')
    expect(indicator.classes()).toContain('opacity-50')
  })

  it('exports the unstyled parts', () => {
    expect(Object.keys(unstyled)).toEqual(['Root', 'Label', 'Value', 'Track', 'Indicator'])
  })
})
