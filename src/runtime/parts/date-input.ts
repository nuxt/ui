import { dateInput } from '@ui-sdk/core/date-input'
import { DateInput as Root, DateInputSegment as Segment } from '@ui-sdk/vue/date-input'
import theme from '../theme/date-input'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'dateInput', {
  root: typeof Root
  segment: typeof Segment
}, {
  leading: 'span'
  trailing: 'span'
}>

const parts: Parts = styledParts('dateInput', theme, {
  root: Root,
  segment: Segment
}, {
  leading: 'span',
  trailing: 'span'
}, {
  variants: fieldVariants,
  primitives: [dateInput]
})

/**
 * The parts of DateInput with the classes of its theme, to arrange its DOM yourself.
 * `DateInput` is UI SDK's root, the box, and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`), `ui` and `class`. Like `UDateInput`, it takes
 * its size, its error color and its highlight from the Field and the ButtonGroup around it.
 * Its default slot gets the `state` with the `segments`: render a `DateInputSegment` for each.
 */
export const DateInput: Parts['root'] = parts.root
export const DateInputSegment: Parts['segment'] = parts.segment
export const DateInputLeading: Parts['leading'] = parts.leading
export const DateInputTrailing: Parts['trailing'] = parts.trailing

/** Gives the parts below the calling component the classes of the DateInput theme, for a component of your own around them. */
export const useDateInputParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Segment: typeof Segment
} = { Root, Segment }
