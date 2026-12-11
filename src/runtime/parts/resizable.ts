import { resizable } from '@ui-sdk/core/resizable'
import { Resizable as Root, ResizablePanel as Panel, ResizableHandle as Handle } from '@ui-sdk/vue/resizable'
import theme from '../theme/resizable'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'resizable', {
  root: typeof Root
  panel: typeof Panel
  handle: typeof Handle
}, {}, 'root' | 'panel'>

const parts: Parts = styledParts('resizable', theme, {
  root: Root,
  panel: Panel,
  handle: Handle
}, {}, {
  as: { primitive: resizable, parts: ['root', 'panel'] },
  primitives: [resizable]
})

/**
 * The parts of Resizable with the classes of its theme, to arrange its DOM yourself.
 * `Resizable` takes the `orientation` variant, `ui` and `class`. Each part is UI SDK's, with the same props, slots and events.
 * `Resizable` and `ResizablePanel` take `as`. Name each `ResizableHandle` with `aria-label`.
 */
export const Resizable: Parts['root'] = parts.root
export const ResizablePanel: Parts['panel'] = parts.panel
export const ResizableHandle: Parts['handle'] = parts.handle

/** Gives the parts below the calling component the classes of the Resizable theme, for a component of your own around them. */
export const useResizableParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Panel: typeof Panel
  Handle: typeof Handle
} = { Root, Panel, Handle }

/** The key `auto-save-id` saves a layout under, to read a saved layout on the server, from a cookie. */
export { resizableStorageKey } from '@ui-sdk/vue/resizable'
export type { ResizableSize, ResizableStorage } from '@ui-sdk/vue/resizable'
