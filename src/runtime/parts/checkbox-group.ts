import { checkboxGroup } from '@ui-sdk/core/checkbox'
import { CheckboxGroup as Root } from '@ui-sdk/vue/checkbox'
import theme from '../theme/checkbox-group'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'checkboxGroup', {
  root: typeof Root
}, {
  fieldset: 'fieldset'
  legend: 'legend'
}>

const parts: Parts = styledParts('checkboxGroup', theme, {
  root: Root
}, {
  fieldset: 'fieldset',
  legend: 'legend'
}, {
  // Vertical by default, like the assembled component
  variants: (props, resolved) => {
    const field = fieldVariants(props, resolved)
    return () => ({ ...field(), orientation: resolved.orientation ?? 'vertical' })
  },
  primitives: [[checkboxGroup, { 'group': 'root', 'group-input': false }]]
})

/**
 * The parts of CheckboxGroup with the classes of its theme, to arrange its DOM yourself.
 * `CheckboxGroup` is UI SDK's group and takes the variants (`orientation`, `color`, `variant`, `size`, `highlight`, `required`), `ui` and `class`.
 * Name it with `aria-labelledby` on a `CheckboxGroupLegend`, or with `aria-label`. Each item is made of the
 * parts of `@nuxt/ui/checkbox`, a `Checkbox` with a `value` in a `CheckboxField`.
 */
export const CheckboxGroup: Parts['root'] = parts.root
export const CheckboxGroupFieldset: Parts['fieldset'] = parts.fieldset
export const CheckboxGroupLegend: Parts['legend'] = parts.legend

/** Gives the parts below the calling component the classes of the CheckboxGroup theme, for a component of your own around them. */
export const useCheckboxGroupParts: Parts['use'] = parts.use

/** UI SDK's part as it is, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
} = { Root }
