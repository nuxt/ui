import { switchPrimitive } from '@ui-sdk/core/switch'
import { field } from '@ui-sdk/core/field'
import { Switch as Root, SwitchThumb as Thumb } from '@ui-sdk/vue/switch'
import { Field, FieldLabel as Label, FieldDescription as Description } from '@ui-sdk/vue/field'
import theme from '../theme/switch'
import UIcon from '../components/Icon.vue'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'switch', {
  root: [typeof Field, 'field']
  switch: [typeof Root, 'root']
  thumb: typeof Thumb
  label: [typeof Label, 'label']
  description: [typeof Description, 'description']
}, {
  container: 'div'
  wrapper: 'div'
  icon: typeof UIcon
}>

const parts: Parts = styledParts('switch', theme, {
  root: [Field, 'field'],
  switch: [Root, 'root'],
  thumb: Thumb,
  label: [Label, 'label'],
  description: [Description, 'description']
}, {
  container: 'div',
  wrapper: 'div',
  icon: UIcon
}, {
  variants: fieldVariants,
  primitives: [switchPrimitive, [field, { root: 'field', error: false, control: false }]]
})

/**
 * The parts of Switch with the classes of its theme, to arrange its DOM yourself.
 * `SwitchField` is UI SDK's field around the switch and takes the variants (`color`, `size`, `variant`,
 * `highlight`, `required`), `ui` and `class`. Like `USwitch`, it takes its size, its error color and its
 * highlight from the Field around it. `Switch` and `SwitchThumb` are UI SDK's, `SwitchLabel` and
 * `SwitchDescription` are the field's label and description, each with the same props, slots and events.
 * `SwitchContainer` holds the switch, `SwitchWrapper` the label and the description. A `SwitchIcon` goes
 * in the thumb and takes its `checked` or `unchecked` variant.
 */
export const SwitchField: Parts['root'] = parts.root
export const Switch: Parts['switch'] = parts.switch
export const SwitchThumb: Parts['thumb'] = parts.thumb
export const SwitchLabel: Parts['label'] = parts.label
export const SwitchDescription: Parts['description'] = parts.description
export const SwitchContainer: Parts['container'] = parts.container
export const SwitchWrapper: Parts['wrapper'] = parts.wrapper
export const SwitchIcon: Parts['icon'] = parts.icon

/** Gives the parts below the calling component the classes of the Switch theme, for a component of your own around them. */
export const useSwitchParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Field: typeof Field
  Root: typeof Root
  Thumb: typeof Thumb
  Label: typeof Label
  Description: typeof Description
} = { Field, Root, Thumb, Label, Description }
