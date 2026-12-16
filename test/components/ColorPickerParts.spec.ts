import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UColorPicker from '../../src/runtime/components/ColorPicker.vue'
import { ColorPicker, ColorPickerArea, ColorPickerAreaThumb, ColorPickerSlider, ColorPickerSliderThumb, ColorPickerSwatch, ColorPickerSwatches, ColorPickerSwatchItem, ColorPickerInput, ColorPickerEyeDropper, unstyled, formatColor, parseColor } from '../../src/runtime/parts/color-picker'
import type { ColorFormat } from '../../src/runtime/parts/color-picker'

describe('ColorPicker parts', () => {
  const presets = ['#ef4444', '#22c55e', '#0ea5e9']

  // The DOM `UColorPicker` renders, with presets, a swatch and an input
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(ColorPicker, { 'defaultValue': '#0ea5e9', 'aria-label': 'Brand', ...props.root }, () => [
      h(ColorPickerArea, null, () => h(ColorPickerAreaThumb)),
      h(ColorPickerSlider, { orientation: 'vertical' }, () => h(ColorPickerSliderThumb)),
      h(ColorPickerSwatch),
      h(ColorPickerInput, { 'aria-label': 'Hex' }),
      h(ColorPickerSwatches, { 'aria-label': 'Presets' }, () => presets.map(value => h(ColorPickerSwatchItem, { key: value, value })))
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.findAll('[data-slot="color-picker-swatch-item"]')).toHaveLength(3)
    expect(wrapper.find('[data-slot="color-picker-swatch-item"][data-selected]').attributes('aria-selected')).toBe('true')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UColorPicker gives it', async () => {
    const parts = await mountSuspended(Composed)
    const picker = await mountSuspended(UColorPicker, { props: { defaultValue: '#0ea5e9' } })

    for (const slot of ['color-picker', 'color-picker-area', 'color-picker-area-thumb', 'color-picker-slider', 'color-picker-slider-thumb']) {
      expect(classes(parts, slot), slot).toEqual(classes(picker, slot))
    }
  })

  it('styles the input as a field and the eye dropper as a Button of the picker size', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(ColorPicker, { 'aria-label': 'Brand', 'size': 'lg' }, () => [
        h(ColorPickerEyeDropper, { 'icon': 'i-lucide-pipette', 'aria-label': 'Pick from screen' }),
        h(ColorPickerInput, { 'aria-label': 'Hex' })
      ])
    }))

    expect(wrapper.find('[data-slot="color-picker-input"]').classes()).toEqual(expect.arrayContaining(['rounded-md', 'ring-strong', '[--ui-control-px:var(--ui-control-px-lg)]']))
    const button = wrapper.findComponent({ name: 'Button' }) as any
    expect(button.props()).toMatchObject({ color: 'neutral', variant: 'outline', size: 'lg', icon: 'i-lucide-pipette' })
    expect(wrapper.find('button[data-slot="color-picker-eye-dropper"]').attributes('aria-label')).toBe('Pick from screen')
  })

  it('picks a preset', async () => {
    const wrapper = await mountSuspended(Composed)

    await wrapper.findAll('[data-slot="color-picker-swatch-item"]')[0]!.trigger('click')
    expect((wrapper.find('[data-slot="color-picker-input"]').element as HTMLInputElement).value).toBe('#ef4444')
  })

  it('takes `ui` and `class` on the root', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { class: 'gap-2', ui: { swatch: 'size-6' } } } })

    expect(wrapper.find('[data-slot="color-picker"]').classes()).toContain('gap-2')
    expect(wrapper.find('[data-slot="color-picker-swatch"]').classes()).toContain('size-6')
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, { 'aria-label': 'Brand' }, () => h(unstyled.Swatch))
    }))

    expect(wrapper.find('[data-slot="color-picker-swatch"]').attributes('class')).toBeUndefined()
  })

  it('exports the helpers to read and write a color', () => {
    const format: ColorFormat = 'hsl'
    expect(formatColor(parseColor('#ff0000')!, format)).toBe('hsl(0 100% 50%)')
  })

  it('types the root with the options of UI SDK and the variants of the theme', () => {
    type RootProps = ComponentProps<typeof ColorPicker>

    expectTypeOf<RootProps>().toHaveProperty('space')
    expectTypeOf<RootProps>().toHaveProperty('gamut')
    expectTypeOf<RootProps>().toHaveProperty('size')
    expectTypeOf<RootProps>().toHaveProperty('ui')
  })
})
