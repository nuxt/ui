---
title: HoverCard
description: A preview of where a link goes, shown on hover or keyboard focus.
category: overlay
keywords:
  - link preview
  - profile card
  - popup
links:
  - label: HoverCard
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/hover-card
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/HoverCard.vue
---

## Usage

Put the text of a link in the default slot of the HoverCard and pass its `to`, like a [Link](/docs/components/link). The link keeps working as a link.

Then, use the `#content` slot to add the preview displayed when the pointer rests on the link, or keyboard focus stays on it.

::component-code
---
prettier: true
ignore:
  - to
props:
  to: '#'
slots:
  default: |

    @hollis

  content: |

    <Placeholder class="size-48 m-4 inline-flex" />
---

@hollis

#content
:placeholder{class="size-48 m-4 inline-flex"}
::

::note
The HoverCard renders no element of its own. Bare text becomes a [Link](/docs/components/link), which takes `to`, `class` and every other attribute. With an element in the default slot, like a `ULink` or an `a`, the HoverCard binds to it instead.
::

::caution
The card is a preview for people who pause on the link. Touch and screen reader users may never open it, so everything in it should be reachable from the page the link goes to. For a hint on a button, use a [Tooltip](/docs/components/tooltip). For content that opens with a press, use a [Popover](/docs/components/popover).
::

### Content

Use the `content` prop to place the HoverCard against its link with `side`, `align`, `sideOffset` and `alignOffset`. It flips and shifts to stay within `collisionPadding` of the viewport. Defaults to `{ side: 'bottom', sideOffset: 8, collisionPadding: 8 }`{lang="ts-type"}.

::component-code
---
prettier: true
ignore:
  - to
items:
  content.align:
    - start
    - center
    - end
  content.side:
    - right
    - left
    - top
    - bottom
props:
  to: '#'
  content:
    align: center
    side: bottom
    sideOffset: 8
slots:
  default: |

    @hollis

  content: |

    <Placeholder class="size-48 m-4 inline-flex" />
---

@hollis

#content
:placeholder{class="size-48 m-4 inline-flex"}
::

The `content` prop also positions the card against something other than the link with `anchor`: an element, a selector, a point such as `{ x, y }`, or an object with `getBoundingClientRect()`. `keepMounted` keeps the closed card in the page, hidden.

```vue
<template>
  <UHoverCard :content="{ anchor: row, keepMounted: true }" />
</template>
```

::tip
The content sets the `--anchor-width`, `--anchor-height`, `--available-width`, `--available-height`, `--transform-origin` and `--arrow-offset` CSS variables. Use `max-h-(--available-height)` to keep a long card on screen.
::

### Arrow

Use the `arrow` prop to display an arrow on the HoverCard. The gap of `content.sideOffset` is then kept between the link and the tip of the arrow.

::component-code
---
prettier: true
ignore:
  - to
  - arrow
props:
  to: '#'
  arrow: true
slots:
  default: |

    @hollis

  content: |

    <Placeholder class="size-48 m-4 inline-flex" />
---

@hollis

#content
:placeholder{class="size-48 m-4 inline-flex"}
::

### Delay

Use the `delay` prop to set how long the pointer rests on the link, or keyboard focus stays on it, before the card opens. Use the `close-delay` prop to set how long it stays open once the pointer leaves the link and the card. Defaults to `600` and `300`. The pointer can cross the gap between the link and the card without closing it.

::component-code
---
prettier: true
ignore:
  - to
props:
  to: '#'
  delay: 300
  closeDelay: 150
slots:
  default: |

    @hollis

  content: |

    <Placeholder class="size-48 m-4 inline-flex" />
---

@hollis

#content
:placeholder{class="size-48 m-4 inline-flex"}
::

### Disabled

Use the `disabled` prop to stop the card from opening. The link keeps working.

::component-code
---
prettier: true
ignore:
  - to
props:
  to: '#'
  disabled: true
slots:
  default: |

    @hollis

  content: |

    <Placeholder class="size-48 m-4 inline-flex" />
---

@hollis

#content
:placeholder{class="size-48 m-4 inline-flex"}
::

## Examples

### Profile preview

A user mention in a sentence, with a [User](/docs/components/user) preview of the profile it links to.

::component-example
---
name: 'hover-card-profile-example'
---
::

### Control open state

You can control the open state by using the `default-open` prop or the `v-model:open` directive.

::component-example
---
name: 'hover-card-open-example'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can toggle the HoverCard by pressing :kbd{value="O"}.
::

::note
Listen to the `open-change` event to know why the HoverCard opens or closes. Its second argument holds the `reason`, such as `trigger-hover`, `trigger-focus` or `escape-key`, and a `cancel()` function to stop the change.
::

### One card for many links

A feed or a list can share one HoverCard instead of rendering one per link. Connect the links and the HoverCard to one `createHoverCardController()`. Each `HoverCardTrigger` part passes a `payload`, which the `content` slot reads from `state.payload`. Only the link that opened the card gets `data-open`.

::component-example
---
collapse: true
name: 'hover-card-controller-example'
---
::

::tip
`controller.open({ payload, anchor })` opens the card from code. The HoverCard also exposes its own controller through a template ref.
::

### Links inside the card

A card can have links of its own. Tab from a link with an open card moves into the card, and Tab past its end moves on to the page after the link. Focus leaving the card or Escape closes it.

### Container

The card renders in place, in the browser's top layer, so no ancestor clips or covers it. Set the `container` prop to render it into another element, like a shadow root or an iframe.

```vue
<template>
  <UHoverCard :container="shadowRoot" />
</template>
```

### With a custom transition

The content has `data-starting-style` while it opens and `data-ending-style` while it closes, and stays mounted until the transition ends. Override the default one with the `ui` prop.

```vue
<template>
  <UHoverCard :ui="{ content: 'duration-300 data-starting-style:translate-y-2 data-ending-style:translate-y-2' }" />
</template>
```

::note
The content also has `data-open` or `data-closed`, `data-side` and `data-align`. The arrow has `data-side`, and `data-arrow-clamped` when it can't point at the middle of the link. The link has `data-open` while its card is open.
::

## Parts

To arrange the DOM yourself, import the parts of the HoverCard from `@nuxt/ui/hover-card`. Each one comes with the classes of the HoverCard theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/hover-card) of the same name.

```vue
<script setup lang="ts">
import { HoverCard, HoverCardTrigger, HoverCardContent, HoverCardArrow } from '@nuxt/ui/hover-card'
</script>

<template>
  <HoverCard>
    <HoverCardTrigger href="/people/hollis">
      @hollis
    </HoverCardTrigger>

    <HoverCardContent class="p-4">
      <UUser name="Hollis Grant" description="Design engineer" />

      <HoverCardArrow />
    </HoverCardContent>
  </HoverCard>
</template>
```

| Part | Renders |
| ---- | ---- |
| `HoverCard`{lang="ts-type"} | No element. Takes `ui`. |
| `HoverCardTrigger`{lang="ts-type"} | A [Link](/docs/components/link) that takes its props, like `to` or `href`. With a `#render` slot it binds to what you render. |
| `HoverCardContent`{lang="ts-type"}, `HoverCardArrow`{lang="ts-type"} | A `div`. |

::note
The module also exports `unstyled`, the same parts without a class.
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `open-change` event receives the new state and its `details`: the `reason`, the DOM `event`, the `source` and a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `trigger-hover`{lang="ts-type"} | The pointer rested on the link, or left it and the card. |
| `trigger-focus`{lang="ts-type"} | Keyboard focus stayed on the link. |
| `trigger-press`{lang="ts-type"} | The link was pressed. |
| `focus-out`{lang="ts-type"} | The focus moved out of the link and the card. |
| `escape-key`{lang="ts-type"} | The escape key. |
| `close-press`{lang="ts-type"} | A close part was pressed. |
| `outside-press`{lang="ts-type"} | A press outside of the card. |
| `window-blur`{lang="ts-type"} | The window lost the focus. |
| `back`{lang="ts-type"} | The Android back button or gesture. |
| `anchor-hidden`{lang="ts-type"} | The link stopped rendering, like a link a breakpoint hides. |
| `imperative`{lang="ts-type"} | The controller. |

The `payload-change` event receives the new payload and its `details`, when another link opens the card or takes the open card over.

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `HoverCardController`{lang="ts-type"}, with `open({ payload, anchor })`, `close()`, `setOpen()`, `toggle()`, `isOpen()`, `getPayload()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
