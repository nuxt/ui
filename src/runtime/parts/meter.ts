import { meter } from '@ui-sdk/core/meter'
import { Meter as Root, MeterLabel as Label, MeterValue as Value, MeterTrack as Track, MeterIndicator as Indicator } from '@ui-sdk/vue/meter'
import theme from '../theme/meter'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'meter', {
  root: typeof Root
  label: typeof Label
  value: typeof Value
  track: typeof Track
  indicator: typeof Indicator
}, {}, 'root'>

const parts: Parts = styledParts('meter', theme, {
  root: Root,
  label: Label,
  value: Value,
  track: Track,
  indicator: Indicator
}, {}, {
  as: { primitive: meter, parts: ['root'] },
  primitives: [meter]
})

/**
 * The parts of Meter with the classes of its theme, to arrange its DOM yourself.
 * `Meter` takes the variants (`color`, `size`), `ui`, `class` and `as`.
 * Each part is UI SDK's, with the same props, slots and events.
 */
export const Meter: Parts['root'] = parts.root
export const MeterLabel: Parts['label'] = parts.label
export const MeterValue: Parts['value'] = parts.value
export const MeterTrack: Parts['track'] = parts.track
export const MeterIndicator: Parts['indicator'] = parts.indicator

/** Gives the parts below the calling component the classes of the Meter theme, for a component of your own around them. */
export const useMeterParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Label: typeof Label
  Value: typeof Value
  Track: typeof Track
  Indicator: typeof Indicator
} = { Root, Label, Value, Track, Indicator }
