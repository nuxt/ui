import { inputGroup, textarea } from '@ui-sdk/core/input'
import { InputGroup as Group } from '@ui-sdk/vue/input'
import { Textarea as Root } from '@ui-sdk/vue/textarea'
import theme from '../theme/textarea'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'textarea', {
  root: [typeof Group, 'group']
  textarea: [typeof Root, 'root']
}, {
  leading: 'span'
  trailing: 'span'
}>

const parts: Parts = styledParts('textarea', theme, {
  root: [Group, 'group'],
  textarea: [Root, 'root']
}, {
  leading: 'span',
  trailing: 'span'
}, {
  variants: fieldVariants,
  primitives: [inputGroup, textarea]
})

/**
 * The parts of Textarea with the classes of its theme, to arrange its DOM yourself.
 * `TextareaGroup` is UI SDK's input group, the box, and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`, `autoResize`), `ui` and `class`. Like `UTextarea`, it
 * takes its size, its error color and its highlight from the Field and the ButtonGroup around it.
 * `Textarea` is UI SDK's native textarea, with the same props, slots and events.
 */
export const TextareaGroup: Parts['root'] = parts.root
export const Textarea: Parts['textarea'] = parts.textarea
export const TextareaLeading: Parts['leading'] = parts.leading
export const TextareaTrailing: Parts['trailing'] = parts.trailing

/** Gives the parts below the calling component the classes of the Textarea theme, for a component of your own around them. */
export const useTextareaParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Group: typeof Group
  Textarea: typeof Root
} = { Group, Textarea: Root }
