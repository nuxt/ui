import { timeInput } from '@ui-sdk/core/time-input'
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
  variants: fieldVariants,
  primitives: [timeInput]
})

/**
 * The parts of TimeInput with the classes of its theme, to arrange its DOM yourself.
 * `TimeInput` is UI SDK's root, the box, and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`), `ui` and `class`. Like `UTimeInput`, it takes
 * its size, its error color and its highlight from the Field and the ButtonGroup around it.
 * Its default slot gets the `state` with the `segments`: render a `TimeInputSegment` for each.
 */
export const TimeInput: Parts['root'] = parts.root
export const TimeInputSegment: Parts['segment'] = parts.segment
export const TimeInputLeading: Parts['leading'] = parts.leading
export const TimeInputTrailing: Parts['trailing'] = parts.trailing

/** Gives the parts below the calling component the classes of the TimeInput theme, for a component of your own around them. */
export const useTimeInputParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Segment: typeof Segment
} = { Root, Segment }
