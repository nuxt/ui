import theme from '../theme/user'
import UAvatar from '../components/Avatar.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'user', {}, {
  root: 'div'
  avatar: typeof UAvatar
  wrapper: 'div'
  name: 'p'
  description: 'p'
}, 'root'>

const parts: Parts = styledParts('user', theme, {}, {
  root: 'div',
  avatar: UAvatar,
  wrapper: 'div',
  name: 'p',
  description: 'p'
}, {
  // `UUser` lays its avatar and text in a row unless told otherwise
  variants: (_, resolved) => () => ({ orientation: resolved.orientation ?? 'horizontal' }),
  as: { parts: ['root'] }
})

/**
 * The parts of User with the classes of its theme, to arrange its DOM yourself.
 * `User` takes the variants (`orientation`, `size`, `to`), `ui`, `class` and `as`. `UserAvatar` is a `UAvatar`.
 * `to` only styles the parts for a link: render the link yourself, like `UUser` does over the name.
 */
export const User: Parts['root'] = parts.root
export const UserAvatar: Parts['avatar'] = parts.avatar
export const UserWrapper: Parts['wrapper'] = parts.wrapper
export const UserName: Parts['name'] = parts.name
export const UserDescription: Parts['description'] = parts.description

/** Gives the parts below the calling component the classes of the User theme, for a component of your own around them. */
export const useUserParts: Parts['use'] = parts.use
