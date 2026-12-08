import { ToggleGroup as Root, Toggle as ToggleRoot, ToggleIcon as Icon } from '@ui-sdk/vue/toggle'
import theme from '../theme/toggle-group'
import UButton from '../components/Button.vue'
import type { ButtonDefaults, StyledParts } from '../utils/parts'
import { styledParts } from '../utils/parts'

// A toggle: a neutral ghost button, primary and soft while pressed, like `UToggle`
const toggleDefaults: ButtonDefaults = () => state => ({
  color: 'neutral',
  variant: 'ghost',
  activeColor: 'primary',
  activeVariant: 'soft',
  active: state.pressed
})

type Parts = StyledParts<typeof theme, 'toggleGroup', {
  root: typeof Root
  toggle: typeof ToggleRoot
  icon: typeof Icon
}, {}, never, {
  toggle: typeof UButton
}>

const parts: Parts = styledParts('toggleGroup', theme, {
  root: Root,
  toggle: ToggleRoot,
  icon: Icon
}, {}, {
  buttons: {
    toggle: [UButton, toggleDefaults]
  }
})

/**
 * The parts of ToggleGroup with the classes of its theme, to arrange its DOM yourself.
 * `ToggleGroup` is UI SDK's group and takes the variants (`orientation`, `fieldGroup`), `ui` and `class`.
 * `Toggle` is UI SDK's toggle bound to a Button and takes its props. It goes inside a `ToggleGroup`:
 * on its own, `UToggle` is the same button. With a `#render` slot it is bound to what you render.
 * `ToggleIcon` is UI SDK's, with its own class.
 */
export const ToggleGroup: Parts['root'] = parts.root
export const Toggle: Parts['toggle'] = parts.toggle
export const ToggleIcon: Parts['icon'] = parts.icon

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Toggle: typeof ToggleRoot
  Icon: typeof Icon
} = { Root, Toggle: ToggleRoot, Icon }
