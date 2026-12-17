---
description: 'A component that displays a sequence of events with times, titles, icons or avatars.'
category: data
keywords:
  - activity feed
  - history
links:
  - label: Timeline
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/timeline
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Timeline.vue
---

## Usage

Use the Timeline component to display a list of events in a timeline.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - TimelineItem[]
props:
  items:
    - time: 'Mar 15, 2025'
      datetime: '2025-03-15'
      title: 'Project Kickoff'
      description: 'Kicked off the project with team alignment. Set up project milestones and allocated resources.'
      icon: 'i-lucide-rocket'
      status: complete
    - time: 'Mar 22, 2025'
      datetime: '2025-03-22'
      title: 'Design Phase'
      description: 'User research and design workshops. Created wireframes and prototypes for user testing.'
      icon: 'i-lucide-palette'
      status: complete
    - time: 'Mar 29, 2025'
      datetime: '2025-03-29'
      title: 'Development Sprint'
      description: 'Frontend and backend development. Implemented core features and integrated with APIs.'
      icon: 'i-lucide-code'
      status: current
    - time: 'Apr 5, 2025'
      datetime: '2025-04-05'
      title: 'Testing & Deployment'
      description: 'QA testing and performance optimization. Deployed the application to production.'
      icon: 'i-lucide-check-circle'
      status: upcoming
  class: 'w-96'
---
::

### Items

Use the `items` prop as an array of objects with the following properties:

- `time?: string`{lang="ts-type"}
- `datetime?: string`{lang="ts-type"}
- `title?: string`{lang="ts-type"}
- `description?: string`{lang="ts-type"}
- `icon?: string`{lang="ts-type"}
- `avatar?: AvatarProps`{lang="ts-type"}
- `status?: 'complete' | 'current' | 'upcoming'`{lang="ts-type"}
- `value?: string`{lang="ts-type"}
- [`slot?: string`{lang="ts-type"}](#with-custom-slot)
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, container?: ClassNameValue, marker?: ClassNameValue, connector?: ClassNameValue, wrapper?: ClassNameValue, time?: ClassNameValue, title?: ClassNameValue, description?: ClassNameValue }`{lang="ts-type"}

The `aria-*` and `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to.

The `time` is rendered in a `<time>` element. Set `datetime` to give it a machine readable date, like `2025-03-15`.

::component-code
---
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - TimelineItem[]
props:
  items:
    - time: 'Mar 15, 2025'
      datetime: '2025-03-15'
      title: 'Project Kickoff'
      description: 'Kicked off the project with team alignment. Set up project milestones and allocated resources.'
      icon: 'i-lucide-rocket'
      status: complete
    - time: 'Mar 22, 2025'
      datetime: '2025-03-22'
      title: 'Design Phase'
      description: 'User research and design workshops. Created wireframes and prototypes for user testing.'
      icon: 'i-lucide-palette'
      status: complete
    - time: 'Mar 29, 2025'
      datetime: '2025-03-29'
      title: 'Development Sprint'
      description: 'Frontend and backend development. Implemented core features and integrated with APIs.'
      icon: 'i-lucide-code'
      status: current
    - time: 'Apr 5, 2025'
      datetime: '2025-04-05'
      title: 'Testing & Deployment'
      description: 'QA testing and performance optimization. Deployed the application to production.'
      icon: 'i-lucide-check-circle'
      status: upcoming
  class: 'w-96'
---
::

### Status

Use the `status` property of an item to place it in a process: `complete`, `current` or `upcoming`. The marker of a complete or current item and the connector after a complete item take the `color`. The current item is announced as the current step, and <kbd value="tab"></kbd> lands on it first.

::tip
The statuses don't have to follow the order of the items. Mark the last items `complete` and the first ones `upcoming` to show a process that runs from the end.
::

### Color

Use the `color` prop to change the color of the complete and current items. Defaults to `primary`.

::component-code
---
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - TimelineItem[]
props:
  color: neutral
  items:
    - time: 'Mar 15, 2025'
      datetime: '2025-03-15'
      title: 'Project Kickoff'
      description: 'Kicked off the project with team alignment. Set up project milestones and allocated resources.'
      icon: 'i-lucide-rocket'
      status: complete
    - time: 'Mar 22, 2025'
      datetime: '2025-03-22'
      title: 'Design Phase'
      description: 'User research and design workshops. Created wireframes and prototypes for user testing.'
      icon: 'i-lucide-palette'
      status: complete
    - time: 'Mar 29, 2025'
      datetime: '2025-03-29'
      title: 'Development Sprint'
      description: 'Frontend and backend development. Implemented core features and integrated with APIs.'
      icon: 'i-lucide-code'
      status: current
    - time: 'Apr 5, 2025'
      datetime: '2025-04-05'
      title: 'Testing & Deployment'
      description: 'QA testing and performance optimization. Deployed the application to production.'
      icon: 'i-lucide-check-circle'
      status: upcoming
  class: 'w-96'
---
::

### Size

Use the `size` prop to change the size of the Timeline. Defaults to `md`.

::component-code
---
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - TimelineItem[]
props:
  size: xs
  items:
    - time: 'Mar 15, 2025'
      datetime: '2025-03-15'
      title: 'Project Kickoff'
      description: 'Kicked off the project with team alignment. Set up project milestones and allocated resources.'
      icon: 'i-lucide-rocket'
      status: complete
    - time: 'Mar 22, 2025'
      datetime: '2025-03-22'
      title: 'Design Phase'
      description: 'User research and design workshops. Created wireframes and prototypes for user testing.'
      icon: 'i-lucide-palette'
      status: complete
    - time: 'Mar 29, 2025'
      datetime: '2025-03-29'
      title: 'Development Sprint'
      description: 'Frontend and backend development. Implemented core features and integrated with APIs.'
      icon: 'i-lucide-code'
      status: current
    - time: 'Apr 5, 2025'
      datetime: '2025-04-05'
      title: 'Testing & Deployment'
      description: 'QA testing and performance optimization. Deployed the application to production.'
      icon: 'i-lucide-check-circle'
      status: upcoming
  class: 'w-96'
---
::

### Orientation

Use the `orientation` prop to change the orientation of the Timeline. Defaults to `vertical`.

::component-code
---
ignore:
  - items
  - class
external:
  - items
externalTypes:
  - TimelineItem[]
props:
  orientation: 'horizontal'
  items:
    - time: 'Mar 15, 2025'
      datetime: '2025-03-15'
      title: 'Project Kickoff'
      description: 'Kicked off the project with team alignment.'
      icon: 'i-lucide-rocket'
      status: complete
    - time: 'Mar 22, 2025'
      datetime: '2025-03-22'
      title: 'Design Phase'
      description: 'User research and design workshops.'
      icon: 'i-lucide-palette'
      status: complete
    - time: 'Mar 29, 2025'
      datetime: '2025-03-29'
      title: 'Development Sprint'
      description: 'Frontend and backend development.'
      icon: 'i-lucide-code'
      status: current
    - time: 'Apr 5, 2025'
      datetime: '2025-04-05'
      title: 'Testing & Deployment'
      description: 'QA testing and performance optimization.'
      icon: 'i-lucide-check-circle'
      status: upcoming
  class: 'w-full'
class: 'overflow-x-auto'
---
::

::note
The items share one tab stop. The arrow keys move between them along the orientation, and <kbd value="home"></kbd> and <kbd value="end"></kbd> focus the first and last. They wrap from the last item to the first. Set `:loop="false"` to stop at either end.
::

### Feed

Use the `feed` prop for a timeline that loads more items as people scroll. The Timeline then follows the [WAI-ARIA feed pattern](https://www.w3.org/WAI/ARIA/apg/patterns/feed/): each item becomes an article with its position, and <kbd value="pagedown"></kbd> and <kbd value="pageup"></kbd> move between them from anywhere inside one.

Set the `busy` prop while you load or change items, so screen readers wait for the new ones.

:component-example{name="timeline-feed-example" collapse}

## Examples

### Control the current item

Compute the `status` of each item from your own state to move the current item.

:component-example{name="timeline-status-example" prettier}

### With a controller

Every Timeline has a controller, exposed through a template ref. Call its `focus()` with the `value` of an item to move the focus to it from anywhere.

:component-example{name="timeline-expose-example" collapse}

::tip
You can also pass your own `createTimelineController()` to the `controller` prop, to share it.
::

### With alternating layout

Use the `ui` prop to create a Timeline with alternating layout.

:component-example{name="timeline-alternating-layout-example" prettier}

### With custom slot

Use the `slot` property to customize a specific item.

You will have access to the following slots:

- `#{{ item.slot }}-marker`{lang="ts-type"}
- `#{{ item.slot }}-wrapper`{lang="ts-type"}
- `#{{ item.slot }}-time`{lang="ts-type"}
- `#{{ item.slot }}-title`{lang="ts-type"}
- `#{{ item.slot }}-description`{lang="ts-type"}

:component-example{name="timeline-custom-slot-example" prettier}

### With slots

Use the available slots to create a more complex Timeline.

:component-example{name="timeline-slots-example" prettier}

### With details

Put a [Collapsible](/docs/components/collapsible) in the `#description` slot for details that open on demand. Its trigger is a button inside the event, so :kbd{value="tab"} reaches it and the arrow keys still move between events. Here `:as="{ title: 'h3' }"` also renders each title as a heading, so people can move between events by heading.

::component-example
---
collapse: true
name: 'timeline-details-example'
---
::

## Parts

The Timeline renders its items from the `items` prop. To arrange the DOM yourself, import its parts from `@nuxt/ui/timeline`. Each one comes with the classes of the Timeline theme, and takes the props and slots of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/timeline) of the same name.

::component-example
---
collapse: true
name: 'timeline-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Timeline`{lang="ts-type"} | A `div` with the `list` role, or `feed`. Takes the variants, `ui` and `class`. Give it the accessible name. |
| `TimelineItem`{lang="ts-type"} | A `div` with the `listitem` role, or an `article` in a feed. Takes its `value` and `status`. |
| `TimelineContainer`{lang="ts-type"} | A `div` around the marker and the connector. |
| `TimelineMarker`{lang="ts-type"} | An [Avatar](/docs/components/avatar), hidden from screen readers. |
| `TimelineConnector`{lang="ts-type"} | A `div` between two items, hidden from screen readers. |
| `TimelineWrapper`{lang="ts-type"} | A `div` around the time, the title and the description. |
| `TimelineTime`{lang="ts-type"} | A `time`. Takes its `datetime`. |
| `TimelineTitle`{lang="ts-type"} | A `div` that names its item. |
| `TimelineDescription`{lang="ts-type"} | A `div` that describes its item. |

::note
The root sets `--timeline-count`, how many events it holds, and each item `--timeline-index`, its place from `0`. Use them to size the columns of a horizontal grid or to stagger an animation. The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

### Slots

:component-slots

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `TimelineController`{lang="ts-type"}, with `focus(value?)` |

## Theme

:component-theme

## Changelog

:component-changelog
