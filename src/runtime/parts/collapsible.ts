import { collapsible } from '@ui-sdk/core/collapsible'
import { Collapsible as Root, CollapsibleTrigger as Trigger, CollapsiblePanel as Panel } from '@ui-sdk/vue/collapsible'
import theme from '../theme/collapsible'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'collapsible', {
  root: typeof Root
  trigger: typeof Trigger
  panel: typeof Panel
}, {}, 'root' | 'panel'>

const parts: Parts = styledParts('collapsible', theme, {
  root: Root,
  trigger: Trigger,
  panel: Panel
}, {}, {
  as: { primitive: collapsible, parts: ['root', 'panel'] },
  primitives: [collapsible]
})

/**
 * The parts of Collapsible with the classes of its theme, to arrange its DOM yourself.
 * `Collapsible` takes `ui` and `class`. Each part is UI SDK's, with the same props, slots and events.
 * `Collapsible` and `CollapsiblePanel` take `as`. `CollapsibleTrigger` renders a `button` laid out like an accordion's trigger.
 */
export const Collapsible: Parts['root'] = parts.root
export const CollapsibleTrigger: Parts['trigger'] = parts.trigger
export const CollapsiblePanel: Parts['panel'] = parts.panel

/** Gives the parts below the calling component the classes of the Collapsible theme, for a component of your own around them. */
export const useCollapsibleParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Trigger: typeof Trigger
  Panel: typeof Panel
} = { Root, Trigger, Panel }
