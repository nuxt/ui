import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import USlider from '../../src/runtime/components/Slider.vue'
import { Slider, SliderControl, SliderTrack, SliderIndicator, SliderThumb, SliderValue, unstyled } from '../../src/runtime/parts/slider'

describe('Slider parts', () => {
  // The value beside the label, which `USlider` doesn't render
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Slider, { defaultValue: [20, 80], ...props.root }, () => [
      h(SliderValue),
      h(SliderControl, null, () => h(SliderTrack, null, () => [
        h(SliderIndicator),
        h(SliderThumb, { 'index': 0, 'aria-label': 'Minimum' }),
        h(SliderThumb, { 'index': 1, 'aria-label': 'Maximum' })
      ]))
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="slider"] > [data-slot="slider-value"]').text()).toBe('20 – 80')
    expect(wrapper.findAll('[data-slot="slider-track"] > [data-slot="slider-thumb"]')).toHaveLength(2)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes USlider gives it', async () => {
    const parts = await mountSuspended(Composed)
    const slider = await mountSuspended(USlider, { props: { defaultValue: [20, 80] } })

    for (const slot of ['slider', 'slider-control', 'slider-track', 'slider-indicator', 'slider-thumb']) {
      expect(classes(parts, slot), slot).toEqual(classes(slider, slot))
    }
  })

  it('moves with the keyboard', async () => {
    const wrapper = await mountSuspended(Composed)

    await wrapper.findAll('[data-slot="slider-thumb-input"]')[0]!.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.find('[data-slot="slider-value"]').text()).toBe('21 – 80')
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Slider, { class: 'w-40', ui: { track: 'bg-soft' } }, () => h(SliderControl, null, () => h(SliderTrack, null, () => h(SliderThumb, { 'class': 'size-3', 'aria-label': 'Volume' }))))
    }))

    expect(wrapper.find('[data-slot="slider"]').classes()).toContain('w-40')
    expect(wrapper.find('[data-slot="slider-track"]').classes()).toContain('bg-soft')
    expect(wrapper.find('[data-slot="slider-thumb"]').classes()).toContain('size-3')
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, null, () => h(unstyled.Control, null, () => h(unstyled.Track, null, () => h(unstyled.Thumb, { 'aria-label': 'Volume' }))))
    }))

    expect(wrapper.find('[data-slot="slider-thumb"]').attributes('class')).toBeUndefined()
  })

  it('types the root with the options of UI SDK and the variants of the theme', () => {
    type RootProps = ComponentProps<typeof Slider>

    expectTypeOf<RootProps>().toHaveProperty('largeStep')
    expectTypeOf<RootProps>().toHaveProperty('thumbAlignment')
    expectTypeOf<RootProps>().toHaveProperty('size')
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof SliderThumb>>().toHaveProperty('index')
  })
})
