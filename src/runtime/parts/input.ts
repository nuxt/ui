import { InputGroup as Group, Input as Root, InputClear as Clear } from '@ui-sdk/vue/input'
import theme from '../theme/input'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { fieldVariants, styledParts } from '../utils/parts'
import type { ButtonDefaults } from '../utils/parts'

// The clear button: a neutral ghost button of the input's size with the close icon, named for screen readers unless it has a label
const clearDefaults: ButtonDefaults = (slots, attrs, variants) => {
  const { t } = useLocale()
  const appConfig = useThemeConfig()

  return () => ({ color: 'neutral', variant: 'ghost', size: variants().size, ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('input.clear') }) })
}

/**
 * The parts of Input with the classes of its theme, to arrange its DOM yourself.
 * `InputGroup` is UI SDK's group, the box, and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`, `type`), `ui` and `class`. Like `UInput`, it takes
 * its size, its error color and its highlight from the Field and the FieldGroup around it.
 * `Input` is UI SDK's native input, with the same props, slots and events. Its `type` is the attribute and the variant. `InputClear` is a Button
 * and takes its props: put it in an `InputTrailing`. With a `#render` slot it is bound to what you render.
 */
export const {
  root: InputGroup,
  input: Input,
  clear: InputClear,
  leading: InputLeading,
  trailing: InputTrailing
} = styledParts('input', theme, {
  root: [Group, 'group'],
  input: [Root, 'root'],
  clear: Clear
}, {
  leading: 'span',
  trailing: 'span'
}, {
  variants: fieldVariants,
  attributes: ['type'],
  buttons: {
    clear: [UButton, clearDefaults]
  }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Group, Input: Root, Clear }
