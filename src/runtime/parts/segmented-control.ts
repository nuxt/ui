import { segmentedControl } from '@ui-sdk/core/segmented-control'
import { SegmentedControl as Root, SegmentedControlIndicator as Indicator, SegmentedControlItem as Item } from '@ui-sdk/vue/segmented-control'
import theme from '../theme/segmented-control'
import UIcon from '../components/Icon.vue'
import { fieldVariants, styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'segmentedControl', {
  root: typeof Root
  indicator: typeof Indicator
  item: typeof Item
}, {
  icon: typeof UIcon
  label: 'span'
}>

const parts: Parts = styledParts('segmentedControl', theme, {
  root: Root,
  indicator: Indicator,
  item: Item
}, {
  icon: UIcon,
  label: 'span'
}, {
  variants: fieldVariants,
  primitives: [segmentedControl]
})

/**
 * The parts of SegmentedControl with the classes of its theme, to arrange its DOM yourself.
 * `SegmentedControl` is UI SDK's root and takes the variants (`color`, `size`, `orientation`, `square`), `ui` and `class`.
 * Like `USegmentedControl`, it takes its size and its error color from the Field around it.
 * Put one `SegmentedControlIndicator` in it, then a `SegmentedControlItem` with its `value` per choice.
 * `SegmentedControlIcon` and `SegmentedControlLabel` go inside an item.
 */
export const SegmentedControl: Parts['root'] = parts.root
export const SegmentedControlIndicator: Parts['indicator'] = parts.indicator
export const SegmentedControlItem: Parts['item'] = parts.item
export const SegmentedControlIcon: Parts['icon'] = parts.icon
export const SegmentedControlLabel: Parts['label'] = parts.label

/** Gives the parts below the calling component the classes of the SegmentedControl theme, for a component of your own around them. */
export const useSegmentedControlParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Indicator: typeof Indicator
  Item: typeof Item
} = { Root, Indicator, Item }
