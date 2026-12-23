import { passwordInput } from '@ui-sdk/core/password-input'
import { PasswordInput as Root, PasswordInputControl as Control, PasswordInputToggle as Toggle } from '@ui-sdk/vue/password-input'
import theme from '../theme/password-input'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { fieldVariants, styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// The toggle: a neutral ghost button of the input's size with the eye icon of its state, named for screen readers unless it has a label
const toggleDefaults: ButtonDefaults = (slots, attrs, variants) => {
  const { t } = useLocale()
  const appConfig = useThemeConfig()

  return state => ({ color: 'neutral', variant: 'ghost', size: variants().size, ...(slots.default || attrs.label ? {} : { 'icon': state.visible ? appConfig.ui.icons.eyeOff : appConfig.ui.icons.eye, 'aria-label': t('passwordInput.show') }) })
}

type Parts = StyledParts<typeof theme, 'passwordInput', {
  root: typeof Root
  control: typeof Control
  toggle: typeof Toggle
}, {
  leading: 'span'
  trailing: 'span'
}, never, {
  toggle: typeof UButton
}>

const parts: Parts = styledParts('passwordInput', theme, {
  root: Root,
  control: Control,
  toggle: Toggle
}, {
  leading: 'span',
  trailing: 'span'
}, {
  variants: fieldVariants,
  buttons: {
    toggle: [UButton, toggleDefaults]
  },
  primitives: [passwordInput]
})

/**
 * The parts of PasswordInput with the classes of its theme, to arrange its DOM yourself.
 * `PasswordInput` is UI SDK's root, the box, and takes the variants (`color`, `variant`, `size`,
 * `highlight`, `leading`, `trailing`), `ui` and `class`. Like `UPasswordInput`, it takes its size,
 * its error color and its highlight from the Field and the ButtonGroup around it.
 * `PasswordInputControl` is UI SDK's native input, with the same props and slots. `PasswordInputToggle`
 * is a Button and takes its props: put it in a `PasswordInputTrailing`. With a `#render` slot it is bound to what you render.
 */
export const PasswordInput: Parts['root'] = parts.root
export const PasswordInputControl: Parts['control'] = parts.control
export const PasswordInputToggle: Parts['toggle'] = parts.toggle
export const PasswordInputLeading: Parts['leading'] = parts.leading
export const PasswordInputTrailing: Parts['trailing'] = parts.trailing

/** Gives the parts below the calling component the classes of the PasswordInput theme, for a component of your own around them. */
export const usePasswordInputParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Control: typeof Control
  Toggle: typeof Toggle
} = { Root, Control, Toggle }
