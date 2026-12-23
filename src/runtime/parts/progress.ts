import { progress } from '@ui-sdk/core/progress'
import { Progress as Root, ProgressLabel as Label, ProgressValue as Value, ProgressTrack as Track, ProgressIndicator as Indicator } from '@ui-sdk/vue/progress'
import theme from '../theme/progress'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'progress', {
  root: typeof Root
  label: typeof Label
  value: typeof Value
  track: typeof Track
  indicator: typeof Indicator
}, {
  steps: 'div'
  step: 'div'
}, 'root'>

const parts: Parts = styledParts('progress', theme, {
  root: Root,
  label: Label,
  value: Value,
  track: Track,
  indicator: Indicator
}, {
  steps: 'div',
  step: 'div'
}, {
  as: { primitive: progress, parts: ['root'] },
  primitives: [progress]
})

/**
 * The parts of Progress with the classes of its theme, to arrange its DOM yourself.
 * `Progress` takes the variants (`color`, `size`, `orientation`, `inverted`, `animation`), `ui`, `class` and `as`.
 * Each part is UI SDK's, with the same props, slots and events. `ProgressSteps` and `ProgressStep` are ours,
 * and a `ProgressStep` takes its `step` variant: `active`, `first`, `other` or `last`.
 */
export const Progress: Parts['root'] = parts.root
export const ProgressLabel: Parts['label'] = parts.label
export const ProgressValue: Parts['value'] = parts.value
export const ProgressTrack: Parts['track'] = parts.track
export const ProgressIndicator: Parts['indicator'] = parts.indicator
export const ProgressSteps: Parts['steps'] = parts.steps
export const ProgressStep: Parts['step'] = parts.step

/** Gives the parts below the calling component the classes of the Progress theme, for a component of your own around them. */
export const useProgressParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Label: typeof Label
  Value: typeof Value
  Track: typeof Track
  Indicator: typeof Indicator
} = { Root, Label, Value, Track, Indicator }
