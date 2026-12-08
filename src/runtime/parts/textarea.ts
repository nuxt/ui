import { InputGroup as Group } from '@ui-sdk/vue/input'
import { Textarea as Root } from '@ui-sdk/vue/textarea'
import theme from '../theme/textarea'
import { fieldVariants, styledParts } from '../utils/parts'

/**
 * The parts of Textarea with the classes of its theme, to arrange its DOM yourself.
 * `TextareaGroup` is UI SDK's input group, the box, and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`, `autoResize`), `ui` and `class`. Like `UTextarea`, it
 * takes its size, its error color and its highlight from the Field and the FieldGroup around it.
 * `Textarea` is UI SDK's native textarea, with the same props, slots and events.
 */
export const {
  root: TextareaGroup,
  textarea: Textarea,
  leading: TextareaLeading,
  trailing: TextareaTrailing
} = styledParts('textarea', theme, {
  root: [Group, 'group'],
  textarea: [Root, 'root']
}, {
  leading: 'span',
  trailing: 'span'
}, {
  variants: fieldVariants
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Group, Textarea: Root }
