import theme from '../theme/empty'
import UAvatar from '../components/Avatar.vue'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'empty', {}, {
  root: 'div'
  header: 'div'
  avatar: typeof UAvatar
  title: 'h2'
  description: 'div'
  body: 'div'
  actions: 'div'
  footer: 'div'
}, 'root' | 'title'>

const parts: Parts = styledParts('empty', theme, {}, {
  root: 'div',
  header: 'div',
  avatar: UAvatar,
  title: 'h2',
  description: 'div',
  body: 'div',
  actions: 'div',
  footer: 'div'
}, {
  as: { parts: ['root', 'title'] }
})

/**
 * The parts of Empty with the classes of its theme, to arrange its DOM yourself.
 * `Empty` takes the variants (`variant`, `size`, `loading`), `ui` and `class`. `Empty` and `EmptyTitle` take `as`.
 * `EmptyAvatar` is a `UAvatar` and takes its props.
 */
export const Empty: Parts['root'] = parts.root
export const EmptyHeader: Parts['header'] = parts.header
export const EmptyAvatar: Parts['avatar'] = parts.avatar
export const EmptyTitle: Parts['title'] = parts.title
export const EmptyDescription: Parts['description'] = parts.description
export const EmptyBody: Parts['body'] = parts.body
export const EmptyActions: Parts['actions'] = parts.actions
export const EmptyFooter: Parts['footer'] = parts.footer

/** Gives the parts below the calling component the classes of the Empty theme, for a component of your own around them. */
export const useEmptyParts: Parts['use'] = parts.use
