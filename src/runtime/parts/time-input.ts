import { TimeInput as Root, TimeInputSegment as Segment } from '@ui-sdk/vue/time-input'
import theme from '../theme/time-input'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'timeInput', {
  root: typeof Root
  segment: typeof Segment
}, {
  leading: 'span'
  trailing: 'span'
}>

const parts: Parts = styledParts('timeInput', theme, {
  root: Root,
  segment: Segment
}, {
  leading: 'span',
  trailing: 'span'
}, {
  variants: fieldVariants
})

/**
 * The parts of TimeInput with the classes of its theme, to arrange its DOM yourself.
 * `TimeInput` is UI SDK's root, the box, and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`), `ui` and `class`. Like `UTimeInput`, it takes
 * its size, its error color and its highlight from the Field and the FieldGroup around it.
 * Its default slot gets the `state` with the `segments`: render a `TimeInputSegment` for each.
 */
export const TimeInput: Parts['root'] = parts.root
export const TimeInputSegment: Parts['segment'] = parts.segment
export const TimeInputLeading: Parts['leading'] = parts.leading
export const TimeInputTrailing: Parts['trailing'] = parts.trailing

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Segment: typeof Segment
} = { Root, Segment }
