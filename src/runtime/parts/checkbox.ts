import { checkbox } from '@ui-sdk/core/checkbox'
import { field } from '@ui-sdk/core/field'
import { Checkbox as Root, CheckboxIndicator as Indicator } from '@ui-sdk/vue/checkbox'
import { Field, FieldLabel as Label, FieldDescription as Description } from '@ui-sdk/vue/field'
import theme from '../theme/checkbox'
import UIcon from '../components/Icon.vue'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'checkbox', {
  root: [typeof Field, 'field']
  checkbox: [typeof Root, 'root']
  indicator: typeof Indicator
  label: [typeof Label, 'label']
  description: [typeof Description, 'description']
}, {
  container: 'div'
  wrapper: 'div'
  icon: typeof UIcon
}>

const parts: Parts = styledParts('checkbox', theme, {
  root: [Field, 'field'],
  checkbox: [Root, 'root'],
  indicator: Indicator,
  label: [Label, 'label'],
  description: [Description, 'description']
}, {
  container: 'div',
  wrapper: 'div',
  icon: UIcon
}, {
  variants: fieldVariants,
  primitives: [checkbox, [field, { root: 'field', error: false, control: false }]]
})

/**
 * The parts of Checkbox with the classes of its theme, to arrange its DOM yourself.
 * `CheckboxField` is UI SDK's field around the checkbox and takes the variants (`color`, `size`, `variant`,
 * `indicator`, `highlight`, `required`), `ui` and `class`. Like `UCheckbox`, it takes its size, its error
 * color and its highlight from the Field around it. `Checkbox` and `CheckboxIndicator` are UI SDK's,
 * `CheckboxLabel` and `CheckboxDescription` are the field's label and description, each with the same
 * props, slots and events. `CheckboxContainer` holds the checkbox, `CheckboxWrapper` the label and the description.
 */
export const CheckboxField: Parts['root'] = parts.root
export const Checkbox: Parts['checkbox'] = parts.checkbox
export const CheckboxIndicator: Parts['indicator'] = parts.indicator
export const CheckboxLabel: Parts['label'] = parts.label
export const CheckboxDescription: Parts['description'] = parts.description
export const CheckboxContainer: Parts['container'] = parts.container
export const CheckboxWrapper: Parts['wrapper'] = parts.wrapper
export const CheckboxIcon: Parts['icon'] = parts.icon

/** Gives the parts below the calling component the classes of the Checkbox theme, for a component of your own around them. */
export const useCheckboxParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Field: typeof Field
  Root: typeof Root
  Indicator: typeof Indicator
  Label: typeof Label
  Description: typeof Description
} = { Field, Root, Indicator, Label, Description }
