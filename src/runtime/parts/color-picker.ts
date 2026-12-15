import { colorPicker } from '@ui-sdk/core/color-picker'
import { ColorPicker as Root, ColorPickerArea as Area, ColorPickerAreaCanvas as AreaCanvas, ColorPickerAreaThumb as AreaThumb, ColorPickerSlider as Slider, ColorPickerSliderThumb as SliderThumb, ColorPickerSwatch as Swatch, ColorPickerSwatches as Swatches, ColorPickerSwatchItem as SwatchItem, ColorPickerInput as Input, ColorPickerChannelInput as ChannelInput, ColorPickerEyeDropper as EyeDropper } from '@ui-sdk/vue/color-picker'
import theme from '../theme/color-picker'
import UButton from '../components/Button.vue'
import { fieldVariants, styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// The eye dropper: a neutral outline button of the picker's size, with the icon or the label it's given
const eyeDropperDefaults: ButtonDefaults = (_slots, _attrs, variants) => () => ({ color: 'neutral', variant: 'outline', size: variants().size })

type Parts = StyledParts<typeof theme, 'colorPicker', {
  root: typeof Root
  area: typeof Area
  areaCanvas: typeof AreaCanvas
  areaThumb: typeof AreaThumb
  slider: typeof Slider
  sliderThumb: typeof SliderThumb
  swatch: typeof Swatch
  swatches: typeof Swatches
  swatchItem: typeof SwatchItem
  input: typeof Input
  channelInput: typeof ChannelInput
  eyeDropper: typeof EyeDropper
}, {}, never, {
  eyeDropper: typeof UButton
}>

const parts: Parts = styledParts('colorPicker', theme, {
  root: Root,
  area: Area,
  areaCanvas: AreaCanvas,
  areaThumb: AreaThumb,
  slider: Slider,
  sliderThumb: SliderThumb,
  swatch: Swatch,
  swatches: Swatches,
  swatchItem: SwatchItem,
  input: Input,
  channelInput: ChannelInput,
  eyeDropper: EyeDropper
}, {}, {
  variants: fieldVariants,
  buttons: {
    eyeDropper: [UButton, eyeDropperDefaults]
  },
  primitives: [colorPicker]
})

/**
 * The parts of ColorPicker with the classes of its theme, to arrange its DOM yourself.
 * `ColorPicker` is UI SDK's root and takes the variant `size`, `ui` and `class`. Like `UColorPicker`,
 * it takes its size from the Field around it. Each part is UI SDK's, with the same props, slots and events.
 * `ColorPickerInput` is an outline field of the picker's size. `ColorPickerEyeDropper` is a Button and takes
 * its props, like `icon`. With a `#render` slot it is bound to what you render. `ColorPickerChannelInput` has no class of ours.
 */
export const ColorPicker: Parts['root'] = parts.root
export const ColorPickerArea: Parts['area'] = parts.area
export const ColorPickerAreaCanvas: Parts['areaCanvas'] = parts.areaCanvas
export const ColorPickerAreaThumb: Parts['areaThumb'] = parts.areaThumb
export const ColorPickerSlider: Parts['slider'] = parts.slider
export const ColorPickerSliderThumb: Parts['sliderThumb'] = parts.sliderThumb
export const ColorPickerSwatch: Parts['swatch'] = parts.swatch
export const ColorPickerSwatches: Parts['swatches'] = parts.swatches
export const ColorPickerSwatchItem: Parts['swatchItem'] = parts.swatchItem
export const ColorPickerInput: Parts['input'] = parts.input
export const ColorPickerChannelInput: Parts['channelInput'] = parts.channelInput
export const ColorPickerEyeDropper: Parts['eyeDropper'] = parts.eyeDropper

/** Gives the parts below the calling component the classes of the ColorPicker theme, for a component of your own around them. */
export const useColorPickerParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Area: typeof Area
  AreaCanvas: typeof AreaCanvas
  AreaThumb: typeof AreaThumb
  Slider: typeof Slider
  SliderThumb: typeof SliderThumb
  Swatch: typeof Swatch
  Swatches: typeof Swatches
  SwatchItem: typeof SwatchItem
  Input: typeof Input
  ChannelInput: typeof ChannelInput
  EyeDropper: typeof EyeDropper
} = { Root, Area, AreaCanvas, AreaThumb, Slider, SliderThumb, Swatch, Swatches, SwatchItem, Input, ChannelInput, EyeDropper }

/** UI SDK's helpers to read and write a color: `parseColor` reads any CSS color, `formatColor` writes one in a format. */
export { formatColor, parseColor } from '@ui-sdk/vue/color'
export type { ColorFormat } from '@ui-sdk/vue/color'
