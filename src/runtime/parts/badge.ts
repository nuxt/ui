import theme from '../theme/badge'
import UAvatar from '../components/Avatar.vue'
import UIcon from '../components/Icon.vue'
import { useButtonGroup } from '../composables/useButtonGroup'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'badge', {}, {
  root: 'span'
  label: 'span'
  leadingIcon: typeof UIcon
  leadingAvatar: typeof UAvatar
  trailingIcon: typeof UIcon
}, 'root'>

const parts: Parts = styledParts('badge', theme, {}, {
  root: 'span',
  label: 'span',
  leadingIcon: UIcon,
  leadingAvatar: UAvatar,
  trailingIcon: UIcon
}, {
  variants: (props, resolved) => {
    const { size, orientation } = useButtonGroup<any>(props)
    return () => ({ size: size.value ?? resolved.size, buttonGroup: orientation.value })
  },
  as: { parts: ['root'] }
})

/**
 * The parts of Badge with the classes of its theme, to arrange its DOM yourself.
 * `Badge` takes the variants (`color`, `variant`, `size`, `square`), `ui`, `class` and `as`.
 * Like `UBadge`, it takes its size from the ButtonGroup around it.
 */
export const Badge: Parts['root'] = parts.root
export const BadgeLabel: Parts['label'] = parts.label
export const BadgeLeadingIcon: Parts['leadingIcon'] = parts.leadingIcon
export const BadgeLeadingAvatar: Parts['leadingAvatar'] = parts.leadingAvatar
export const BadgeTrailingIcon: Parts['trailingIcon'] = parts.trailingIcon

/** Gives the parts below the calling component the classes of the Badge theme, for a component of your own around them. */
export const useBadgeParts: Parts['use'] = parts.use
