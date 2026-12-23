import { avatar } from '@ui-sdk/core/avatar'
import { Avatar as Root, AvatarImage as Image, AvatarFallback as Fallback } from '@ui-sdk/vue/avatar'
import theme from '../theme/avatar'
import UIcon from '../components/Icon.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'avatar', {
  root: typeof Root
  image: typeof Image
  fallback: typeof Fallback
}, {
  icon: typeof UIcon
}, 'root'>

const parts: Parts = styledParts('avatar', theme, {
  root: Root,
  image: Image,
  fallback: Fallback
}, {
  icon: UIcon
}, {
  as: { primitive: avatar, parts: ['root'] },
  primitives: [avatar]
})

/**
 * The parts of Avatar with the classes of its theme, to arrange its DOM yourself.
 * `Avatar` takes the variants (`size`, `color`), `ui`, `class` and `as`.
 * Each part is UI SDK's, with the same props, slots and events: `AvatarImage` is a real `img`
 * hidden until it loads, `AvatarFallback` shows until then, after its `delay`.
 * `AvatarIcon` is an Icon with the class of the fallback icon. A chip goes around with `UChip`.
 */
export const Avatar: Parts['root'] = parts.root
export const AvatarImage: Parts['image'] = parts.image
export const AvatarFallback: Parts['fallback'] = parts.fallback
export const AvatarIcon: Parts['icon'] = parts.icon

/** Gives the parts below the calling component the classes of the Avatar theme, for a component of your own around them. */
export const useAvatarParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Image: typeof Image
  Fallback: typeof Fallback
} = { Root, Image, Fallback }
