import { rating } from '@ui-sdk/core/rating'
import { Rating as Root, RatingItem as Item } from '@ui-sdk/vue/rating'
import theme from '../theme/rating'
import UIcon from '../components/Icon.vue'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'rating', {
  root: typeof Root
  item: typeof Item
}, {
  indicator: 'span'
  icon: typeof UIcon
  emptyIcon: typeof UIcon
}>

const parts: Parts = styledParts('rating', theme, {
  root: Root,
  item: Item
}, {
  indicator: 'span',
  icon: UIcon,
  emptyIcon: UIcon
}, {
  variants: fieldVariants,
  primitives: [rating]
})

/**
 * The parts of Rating with the classes of its theme, to arrange its DOM yourself.
 * `Rating` is UI SDK's root and takes the variants (`color`, `size`, `orientation`, `disabled`), `ui` and `class`.
 * Like `URating`, it takes its size and its error color from the Field around it. It renders its default slot
 * once per star, so put one `RatingItem` in it. `RatingItem` is UI SDK's, with the radios that pick the score.
 * `RatingIndicator` is a `span` clipped to `--rating-fill`, for the part of the star the score covers.
 * Put a `RatingIcon` in it, and a `RatingEmptyIcon` next to it for the star behind.
 */
export const Rating: Parts['root'] = parts.root
export const RatingItem: Parts['item'] = parts.item
export const RatingIndicator: Parts['indicator'] = parts.indicator
export const RatingIcon: Parts['icon'] = parts.icon
export const RatingEmptyIcon: Parts['emptyIcon'] = parts.emptyIcon

/** Gives the parts below the calling component the classes of the Rating theme, for a component of your own around them. */
export const useRatingParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Item: typeof Item
} = { Root, Item }
