import { timeline } from '@ui-sdk/core/timeline'
import { Timeline as Root, TimelineItem as Item, TimelineMarker as Marker, TimelineConnector as Connector, TimelineTime as Time, TimelineTitle as Title, TimelineDescription as Description } from '@ui-sdk/vue/timeline'
import theme from '../theme/timeline'
import UAvatar from '../components/Avatar.vue'
import { usePrefix } from '../composables/usePrefix'
import { styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// A marker: an avatar at the size of the timeline, its icon and initials in the color of the status
const markerDefaults: ButtonDefaults = (_slots, _attrs, variants) => {
  const prefix = usePrefix()
  return () => ({
    size: variants().size,
    ui: { icon: prefix('text-inherit'), fallback: prefix('text-inherit') }
  })
}

type Parts = StyledParts<typeof theme, 'timeline', {
  root: typeof Root
  item: typeof Item
  marker: typeof Marker
  connector: typeof Connector
  time: typeof Time
  title: typeof Title
  description: typeof Description
}, {
  container: 'div'
  wrapper: 'div'
}, 'root' | 'title', {
  marker: typeof UAvatar
}>

const parts: Parts = styledParts('timeline', theme, {
  root: Root,
  item: Item,
  marker: Marker,
  connector: Connector,
  time: Time,
  title: Title,
  description: Description
}, {
  container: 'div',
  wrapper: 'div'
}, {
  as: { primitive: timeline, parts: ['root', 'title'] },
  buttons: {
    marker: [UAvatar, markerDefaults]
  },
  primitives: [timeline]
})

/**
 * The parts of Timeline with the classes of its theme, to arrange its DOM yourself.
 * `Timeline` takes the variants (`color`, `size`, `orientation`), `ui` and `class`. Name it with `aria-label`.
 * Each part is UI SDK's, with the same props, slots and events. `Timeline` and `TimelineTitle` take `as`.
 * `TimelineMarker` is an Avatar and takes its props, like `icon` or `src`. With a `#render` slot it is bound to what you render.
 * `TimelineContainer` holds the marker and the connector, `TimelineWrapper` the time, title and description.
 */
export const Timeline: Parts['root'] = parts.root
export const TimelineItem: Parts['item'] = parts.item
export const TimelineMarker: Parts['marker'] = parts.marker
export const TimelineConnector: Parts['connector'] = parts.connector
export const TimelineTime: Parts['time'] = parts.time
export const TimelineTitle: Parts['title'] = parts.title
export const TimelineDescription: Parts['description'] = parts.description
export const TimelineContainer: Parts['container'] = parts.container
export const TimelineWrapper: Parts['wrapper'] = parts.wrapper

/** Gives the parts below the calling component the classes of the Timeline theme, for a component of your own around them. */
export const useTimelineParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Item: typeof Item
  Marker: typeof Marker
  Connector: typeof Connector
  Time: typeof Time
  Title: typeof Title
  Description: typeof Description
} = { Root, Item, Marker, Connector, Time, Title, Description }
