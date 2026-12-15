import { Field as Root, FieldLabel as Label, FieldDescription as Description, FieldError as ErrorPart, FieldControl as Control, FieldSet as SetPart, FieldLegend as Legend, FieldGroup as Group } from '@ui-sdk/vue/field'
import { field, fieldSet, fieldGroup } from '@ui-sdk/core/field'
import theme from '../theme/field'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type FieldParts = StyledParts<typeof theme, 'field', {
  root: typeof Root
  label: typeof Label
  description: typeof Description
  error: typeof ErrorPart
  control: typeof Control
}, {}>

const fieldParts: FieldParts = styledParts('field', theme, {
  root: Root,
  label: Label,
  description: Description,
  error: ErrorPart,
  control: Control
}, {}, {
  primitives: [field]
})

/**
 * The parts of Field with the classes of its theme, to arrange its DOM yourself.
 * `Field` is UI SDK's field and takes the variants (`size`, `orientation`), `ui` and `class`.
 * `FieldLabel`, `FieldDescription`, `FieldError` and `FieldControl` are UI SDK's, with the same
 * props, slots and events. `FieldDescription` is also the hint and the help of `UField`, with
 * their classes through `class`. `FieldControl` has no class of ours.
 */
export const Field: FieldParts['root'] = fieldParts.root
export const FieldLabel: FieldParts['label'] = fieldParts.label
export const FieldDescription: FieldParts['description'] = fieldParts.description
export const FieldError: FieldParts['error'] = fieldParts.error
export const FieldControl: FieldParts['control'] = fieldParts.control

/** Gives the parts of a Field below the calling component the classes of the Field theme, for a component of your own around them. */
export const useFieldParts: FieldParts['use'] = fieldParts.use

type FieldSetParts = StyledParts<typeof theme, 'field', {
  root: [typeof SetPart, 'set']
  legend: typeof Legend
  description: typeof Description
  group: typeof Group
}, {}>

const fieldSetParts: FieldSetParts = styledParts('field', theme, {
  root: [SetPart, 'set'],
  legend: Legend,
  // A description inside a set is the set's part
  description: Description,
  group: Group
}, {}, {
  primitives: [fieldSet, fieldGroup]
})

/**
 * The parts of a group of fields with the classes of the Field theme. `FieldSet` is UI SDK's
 * `<fieldset>` and takes the `size` variant, `ui` and `class`. `FieldLegend` is its legend.
 * `FieldGroup` is UI SDK's, a column of fields, not `UButtonGroup`, which joins controls into one.
 */
export const FieldSet: FieldSetParts['root'] = fieldSetParts.root
export const FieldLegend: FieldSetParts['legend'] = fieldSetParts.legend
export const FieldGroup: FieldSetParts['group'] = fieldSetParts.group

/** Gives the parts of a FieldSet below the calling component the classes of the Field theme, for a component of your own around them. */
export const useFieldSetParts: FieldSetParts['use'] = fieldSetParts.use

/** Joins a control of your own to the Field around it: its id, label, descriptions and validity. */
export { useFieldControl } from '@ui-sdk/vue/field'

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Label: typeof Label
  Description: typeof Description
  Error: typeof ErrorPart
  Control: typeof Control
  Set: typeof SetPart
  Legend: typeof Legend
  Group: typeof Group
} = { Root, Label, Description, Error: ErrorPart, Control, Set: SetPart, Legend, Group }
