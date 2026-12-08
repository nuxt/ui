import { Field as Root, FieldLabel as Label, FieldDescription as Description, FieldError as ErrorPart, FieldControl as Control, FieldSet as SetPart, FieldLegend as Legend, FieldGroup as Group } from '@ui-sdk/vue/field'
import theme from '../theme/field'
import { styledParts } from '../utils/parts'

/**
 * The parts of Field with the classes of its theme, to arrange its DOM yourself.
 * `Field` is UI SDK's field and takes the variants (`size`, `orientation`), `ui` and `class`.
 * `FieldLabel`, `FieldDescription`, `FieldError` and `FieldControl` are UI SDK's, with the same
 * props, slots and events. `FieldDescription` is also the hint and the help of `UField`, with
 * their classes through `class`. `FieldControl` has no class of ours.
 */
export const {
  root: Field,
  label: FieldLabel,
  description: FieldDescription,
  error: FieldError,
  control: FieldControl
} = styledParts('field', theme, {
  root: Root,
  label: Label,
  description: Description,
  error: ErrorPart,
  control: Control
})

/**
 * The parts of a group of fields with the classes of the Field theme. `FieldSet` is UI SDK's
 * `<fieldset>` and takes the `size` variant, `ui` and `class`. `FieldLegend` is its legend.
 * `FieldGroup` is UI SDK's, a column of fields, not `UFieldGroup`, which joins controls into one.
 */
export const {
  root: FieldSet,
  legend: FieldLegend,
  group: FieldGroup
} = styledParts('field', theme, {
  root: [SetPart, 'set'],
  legend: Legend,
  group: Group
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Label, Description, Error: ErrorPart, Control, Set: SetPart, Legend, Group }
