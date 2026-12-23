import { radioGroup } from '@ui-sdk/core/radio'
import { field } from '@ui-sdk/core/field'
import { RadioGroup as Root, Radio as RadioRoot, RadioIndicator as Indicator } from '@ui-sdk/vue/radio'
import { Field as Item, FieldLabel as Label, FieldDescription as Description } from '@ui-sdk/vue/field'
import theme from '../theme/radio-group'
import UIcon from '../components/Icon.vue'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'radioGroup', {
  root: typeof Root
  item: [typeof Item, 'item']
  radio: [typeof RadioRoot, 'radio']
  indicator: typeof Indicator
  label: [typeof Label, 'label']
  description: [typeof Description, 'description']
}, {
  fieldset: 'fieldset'
  legend: 'legend'
  container: 'div'
  wrapper: 'div'
  icon: typeof UIcon
}>

const parts: Parts = styledParts('radioGroup', theme, {
  root: Root,
  item: [Item, 'item'],
  radio: [RadioRoot, 'radio'],
  indicator: Indicator,
  label: [Label, 'label'],
  description: [Description, 'description']
}, {
  fieldset: 'fieldset',
  legend: 'legend',
  container: 'div',
  wrapper: 'div',
  icon: UIcon
}, {
  // Vertical by default, like the assembled component
  variants: (props, resolved) => {
    const field = fieldVariants(props, resolved)
    return () => ({ ...field(), orientation: resolved.orientation ?? 'vertical' })
  },
  primitives: [[radioGroup, { group: 'root', root: 'radio', input: false }], [field, { root: 'item', error: false, control: false }]]
})

/**
 * The parts of RadioGroup with the classes of its theme, to arrange its DOM yourself.
 * `RadioGroup` is UI SDK's group and takes the variants (`color`, `size`, `variant`, `orientation`, `indicator`,
 * `highlight`, `required`), `ui` and `class`. Like `URadioGroup`, it takes its size, its error color and its
 * highlight from the Field around it. Name it with `aria-labelledby` on a `RadioGroupLegend`, or with `aria-label`.
 * `Radio` and `RadioIndicator` are UI SDK's, `RadioGroupItem` is the field around a radio, `RadioGroupLabel`
 * and `RadioGroupDescription` are its label and description, each with the same props, slots and events.
 */
export const RadioGroup: Parts['root'] = parts.root
export const RadioGroupFieldset: Parts['fieldset'] = parts.fieldset
export const RadioGroupLegend: Parts['legend'] = parts.legend
export const RadioGroupItem: Parts['item'] = parts.item
export const RadioGroupContainer: Parts['container'] = parts.container
export const Radio: Parts['radio'] = parts.radio
export const RadioIndicator: Parts['indicator'] = parts.indicator
export const RadioGroupWrapper: Parts['wrapper'] = parts.wrapper
export const RadioGroupLabel: Parts['label'] = parts.label
export const RadioGroupDescription: Parts['description'] = parts.description
export const RadioGroupIcon: Parts['icon'] = parts.icon

/** Gives the parts below the calling component the classes of the RadioGroup theme, for a component of your own around them. */
export const useRadioGroupParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Item: typeof Item
  Radio: typeof RadioRoot
  Indicator: typeof Indicator
  Label: typeof Label
  Description: typeof Description
} = { Root, Item, Radio: RadioRoot, Indicator, Label, Description }
