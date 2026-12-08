import { ToggleGroup as Root, Toggle as ToggleRoot, ToggleIcon as Icon } from '@ui-sdk/vue/toggle'
import theme from '../theme/toggle-group'
import UButton from '../components/Button.vue'
import type { ButtonDefaults } from '../utils/parts'
import { styledParts } from '../utils/parts'

// A toggle: a neutral ghost button, primary and soft while pressed, like `UToggle`
const toggleDefaults: ButtonDefaults = () => state => ({
  color: 'neutral',
  variant: 'ghost',
  activeColor: 'primary',
  activeVariant: 'soft',
  active: state.pressed
})

/**
 * The parts of ToggleGroup with the classes of its theme, to arrange its DOM yourself.
 * `ToggleGroup` is UI SDK's group and takes the variants (`orientation`, `fieldGroup`), `ui` and `class`.
 * `Toggle` is UI SDK's toggle bound to a Button and takes its props. It goes inside a `ToggleGroup`:
 * on its own, `UToggle` is the same button. With a `#render` slot it is bound to what you render.
 * `ToggleIcon` is UI SDK's, with its own class.
 */
export const {
  root: ToggleGroup,
  toggle: Toggle,
  icon: ToggleIcon
} = styledParts('toggleGroup', theme, {
  root: Root,
  toggle: ToggleRoot,
  icon: Icon
}, {}, {
  buttons: {
    toggle: [UButton, toggleDefaults]
  }
})

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled = { Root, Toggle: ToggleRoot, Icon }
