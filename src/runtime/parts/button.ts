import { button } from '@ui-sdk/core/button'
import { Button as Root } from '@ui-sdk/vue/button'
import theme from '../theme/button'
import UAvatar from '../components/Avatar.vue'
import UIcon from '../components/Icon.vue'
import { useButtonGroup } from '../composables/useButtonGroup'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'button', {
  root: typeof Root
}, {
  label: 'span'
  leadingIcon: typeof UIcon
  leadingAvatar: typeof UAvatar
  trailingIcon: typeof UIcon
}>

const parts: Parts = styledParts('button', theme, {
  root: Root
}, {
  label: 'span',
  leadingIcon: UIcon,
  leadingAvatar: UAvatar,
  trailingIcon: UIcon
}, {
  variants: (props, resolved) => {
    const { size, orientation } = useButtonGroup<any>(props)
    return () => ({ size: size.value ?? resolved.size, buttonGroup: orientation.value })
  },
  primitives: [button]
})

/**
 * The parts of Button with the classes of its theme, to arrange its DOM yourself.
 * `Button` is UI SDK's button and takes the variants (`color`, `variant`, `size`, `block`, `square`,
 * `leading`, `trailing`, `loading`, `active`), `ui` and `class`. Like `UButton`, it takes its size from
 * the ButtonGroup around it. It has no link of its own: render one through its `#render` slot.
 */
export const Button: Parts['root'] = parts.root
export const ButtonLabel: Parts['label'] = parts.label
export const ButtonLeadingIcon: Parts['leadingIcon'] = parts.leadingIcon
export const ButtonLeadingAvatar: Parts['leadingAvatar'] = parts.leadingAvatar
export const ButtonTrailingIcon: Parts['trailingIcon'] = parts.trailingIcon

/** Gives the parts below the calling component the classes of the Button theme, for a component of your own around them. */
export const useButtonParts: Parts['use'] = parts.use

/** UI SDK's part as it is, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
} = { Root }
