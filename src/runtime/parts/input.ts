import { input, inputGroup } from '@ui-sdk/core/input'
import { InputGroup as Group, Input as Root, InputClear as Clear } from '@ui-sdk/vue/input'
import theme from '../theme/input'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { fieldVariants, styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// The clear button: a neutral ghost button of the input's size with the close icon, named for screen readers unless it has a label
const clearDefaults: ButtonDefaults = (slots, attrs, variants) => {
  const { t } = useLocale()
  const appConfig = useThemeConfig()

  return () => ({ color: 'neutral', variant: 'ghost', size: variants().size, ...(slots.default || attrs.label ? {} : { 'icon': appConfig.ui.icons.close, 'aria-label': t('input.clear') }) })
}

type Parts = StyledParts<typeof theme, 'input', {
  root: [typeof Group, 'group']
  input: [typeof Root, 'root']
  clear: typeof Clear
}, {
  leading: 'span'
  trailing: 'span'
}, never, {
  clear: typeof UButton
}, 'type'>

const parts: Parts = styledParts('input', theme, {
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
  },
  primitives: [input, inputGroup]
})

/**
 * The parts of Input with the classes of its theme, to arrange its DOM yourself.
 * `InputGroup` is UI SDK's group, the box, and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`, `loading`, `type`, `clear`), `ui` and `class`. Set `clear` with an `InputClear` in a search input, to hide the browser's own clear button. Like `UInput`, it takes
 * its size, its error color and its highlight from the Field and the ButtonGroup around it.
 * `Input` is UI SDK's native input, with the same props, slots and events. Its `type` is the attribute and the variant. `InputClear` is a Button
 * and takes its props: put it in an `InputTrailing`. With a `#render` slot it is bound to what you render.
 */
export const InputGroup: Parts['root'] = parts.root
export const Input: Parts['input'] = parts.input
export const InputClear: Parts['clear'] = parts.clear
export const InputLeading: Parts['leading'] = parts.leading
export const InputTrailing: Parts['trailing'] = parts.trailing

/** Gives the parts below the calling component the classes of the Input theme, for a component of your own around them. */
export const useInputParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Group: typeof Group
  Input: typeof Root
  Clear: typeof Clear
} = { Group, Input: Root, Clear }
