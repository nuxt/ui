import { separator } from '@ui-sdk/core/separator'
import { Separator as Root } from '@ui-sdk/vue/separator'
import theme from '../theme/separator'
import UIcon from '../components/Icon.vue'
import UAvatar from '../components/Avatar.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'separator', {
  root: typeof Root
}, {
  border: 'div'
  container: 'div'
  label: 'span'
  icon: typeof UIcon
  avatar: typeof UAvatar
}, 'root'>

const parts: Parts = styledParts('separator', theme, {
  root: Root
}, {
  border: 'div',
  container: 'div',
  label: 'span',
  icon: UIcon,
  avatar: UAvatar
}, {
  as: { primitive: separator, parts: ['root'] },
  primitives: [separator]
})

/**
 * The parts of Separator with the classes of its theme, to arrange its DOM yourself.
 * `Separator` is UI SDK's and takes the variants (`color`, `size`, `type`, `orientation`, `position`), `ui`, `class` and `as`.
 * `SeparatorBorder` is a line, `SeparatorContainer` holds the content between two lines.
 */
export const Separator: Parts['root'] = parts.root
export const SeparatorBorder: Parts['border'] = parts.border
export const SeparatorContainer: Parts['container'] = parts.container
export const SeparatorLabel: Parts['label'] = parts.label
export const SeparatorIcon: Parts['icon'] = parts.icon
export const SeparatorAvatar: Parts['avatar'] = parts.avatar

/** Gives the parts below the calling component the classes of the Separator theme, for a component of your own around them. */
export const useSeparatorParts: Parts['use'] = parts.use

/** UI SDK's part as it is, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
} = { Root }
