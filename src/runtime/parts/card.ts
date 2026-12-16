import theme from '../theme/card'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'card', {}, {
  root: 'div'
  header: 'div'
  title: 'div'
  description: 'div'
  body: 'div'
  footer: 'div'
}, 'root' | 'title'>

const parts: Parts = styledParts('card', theme, {}, {
  root: 'div',
  header: 'div',
  title: 'div',
  description: 'div',
  body: 'div',
  footer: 'div'
}, {
  as: { parts: ['root', 'title'] }
})

/**
 * The parts of Card with the classes of its theme, to arrange its DOM yourself.
 * `Card` takes the variants (`variant`), `ui` and `class`. `Card` and `CardTitle` take `as`.
 */
export const Card: Parts['root'] = parts.root
export const CardHeader: Parts['header'] = parts.header
export const CardTitle: Parts['title'] = parts.title
export const CardDescription: Parts['description'] = parts.description
export const CardBody: Parts['body'] = parts.body
export const CardFooter: Parts['footer'] = parts.footer

/** Gives the parts below the calling component the classes of the Card theme, for a component of your own around them. */
export const useCardParts: Parts['use'] = parts.use
