import { slider } from '@ui-sdk/core/slider'
import { Slider as Root, SliderControl as Control, SliderTrack as Track, SliderIndicator as Indicator, SliderThumb as Thumb, SliderValue as Value } from '@ui-sdk/vue/slider'
import theme from '../theme/slider'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'slider', {
  root: typeof Root
  control: typeof Control
  track: typeof Track
  indicator: typeof Indicator
  thumb: typeof Thumb
  value: typeof Value
}, {}>

const parts: Parts = styledParts('slider', theme, {
  root: Root,
  control: Control,
  track: Track,
  indicator: Indicator,
  thumb: Thumb,
  value: Value
}, {}, {
  variants: fieldVariants,
  primitives: [slider]
})

/**
 * The parts of Slider with the classes of its theme, to arrange its DOM yourself.
 * `Slider` is UI SDK's root and takes the variants (`color`, `size`, `orientation`, `disabled`), `ui` and `class`.
 * Like `USlider`, it takes its size and its error color from the Field around it.
 * Each part is UI SDK's, with the same props, slots and events. Give each `SliderThumb` its `index` and,
 * in a range, its own `aria-label`. `SliderValue` shows the formatted value in muted text.
 */
export const Slider: Parts['root'] = parts.root
export const SliderControl: Parts['control'] = parts.control
export const SliderTrack: Parts['track'] = parts.track
export const SliderIndicator: Parts['indicator'] = parts.indicator
export const SliderThumb: Parts['thumb'] = parts.thumb
export const SliderValue: Parts['value'] = parts.value

/** Gives the parts below the calling component the classes of the Slider theme, for a component of your own around them. */
export const useSliderParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Control: typeof Control
  Track: typeof Track
  Indicator: typeof Indicator
  Thumb: typeof Thumb
  Value: typeof Value
} = { Root, Control, Track, Indicator, Thumb, Value }
