import { Button as Root } from '@ui-sdk/vue/button'
import theme from '../theme/button'
import UAvatar from '../components/Avatar.vue'
import UIcon from '../components/Icon.vue'
import { useFieldGroup } from '../composables/useFieldGroup'
import { styledParts } from '../utils/parts'

/**
 * The parts of Button with the classes of its theme, to arrange its DOM yourself.
 * `ButtonRoot` is UI SDK's button and takes the variants (`color`, `variant`, `size`, `block`, `square`,
 * `leading`, `trailing`, `loading`, `active`), `ui` and `class`. Like `UButton`, it takes its size from
 * the FieldGroup around it. It has no link of its own: render one through its `#render` slot.
 */
export const {
  root: ButtonRoot,
  label: ButtonLabel,
  leadingIcon: ButtonLeadingIcon,
  leadingAvatar: ButtonLeadingAvatar,
  trailingIcon: ButtonTrailingIcon
} = styledParts('button', theme, {
  root: Root
}, {
  label: 'span',
  leadingIcon: UIcon,
  leadingAvatar: UAvatar,
  trailingIcon: UIcon
}, {
  variants: (props, resolved) => {
    const { size, orientation } = useFieldGroup<any>(props)
    return () => ({ size: size.value ?? resolved.size, fieldGroup: orientation.value })
  }
})

/** UI SDK's part as it is, without a class, for full control. */
export const unstyled = { Root }
