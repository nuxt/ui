---
description: A panel that slides in from an edge of the screen and can be dragged away.
category: overlay
keywords:
  - bottom sheet
  - action sheet
  - mobile sheet
  - slideover
  - side panel
links:
  - label: Drawer
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/drawer
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Drawer.vue
---

## Usage

Use a [Button](/docs/components/button) or any other component in the default slot of the Drawer.

::note
The Drawer renders no element of its own. The `class` prop lands on the trigger, or on the content when there is no trigger, and every other attribute lands on the content.
::

Then, use the `#body` slot to add the content displayed when the Drawer is open.

::component-example
---
prettier: true
collapse: true
name: 'drawer-example'
---
::

::tip
You can use the `#header` and `#footer` slots to customize the Drawer's content, or the `#content` slot to replace it entirely.
::

### Title

Use the `title` prop to set the title of the Drawer's header.

::component-code
---
prettier: true
props:
  title: 'Drawer with title'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

::note
The title is rendered as an `h2` by default. Use the `as` prop to render it as another heading, for example `:as="{ title: 'h3' }"`{lang="ts-type"}. It still names the Drawer. The description is a `p`, and takes `as.description` the same way.
::

### Description

Use the `description` prop to set the description of the Drawer's header.

::component-code
---
prettier: true
ignore:
  - title
props:
  title: 'Drawer with description'
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Close

Use the `close` prop to display a close button in the Drawer's header. Defaults to `false`.

You can pass any property from the [Button](/docs/components/button) component to customize it.

::component-code
---
prettier: true
ignore:
  - title
  - close.color
  - close.variant
props:
  title: 'Drawer with close button'
  close:
    color: primary
    variant: outline
    class: 'rounded-full'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

::tip
The close button is not displayed if the `#content` slot is used as it's a part of the header.
::

Its `onClick` runs before the Drawer closes. A Promise it returns keeps the Drawer open and the button loading until it settles, and a rejection keeps it open. The `#close` slot receives this `state`, with `pending` and `error`.

### Close Icon

Use the `close-icon` prop to customize the close button [Icon](/docs/components/icon). Defaults to `i-lucide-x`.

::component-code
---
prettier: true
ignore:
  - title
props:
  title: 'Drawer with close icon'
  closeIcon: 'i-lucide-arrow-right'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.close` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.close` key.
:::
::

### Side

Use the `side` prop to set the side of the screen where the Drawer slides in from. Defaults to `bottom`.

`start` and `end` follow the direction of the page: `start` is the left in a left-to-right page and the right in a right-to-left one.

A Drawer can be dragged and swiped closed from any side. To keep a side panel in place, add `data-drawer-no-drag` to the Drawer: `<UDrawer data-drawer-no-drag>`. Like other attributes, it goes on the content.

::component-code
---
prettier: true
ignore:
  - title
props:
  side: 'end'
  title: 'Drawer from the end'
items:
  side:
    - top
    - end
    - bottom
    - start
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-full min-h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-full min-h-48"}
::

### Inset

Use the `inset` prop to inset the Drawer from the edges of the screen.

::component-code
---
prettier: true
ignore:
  - title
  - side
props:
  side: 'end'
  inset: true
  title: 'Drawer off the edges'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-full" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-full"}
::

### Size

Use the `size` prop to set how wide a Drawer from the `start` or the `end` grows. Defaults to `md`.

::component-code
---
prettier: true
ignore:
  - title
  - side
props:
  side: 'end'
  size: 'xl'
  title: 'Drawer with size'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-full" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-full"}
::

::note
A Drawer from the `top` or the `bottom` takes the width of the screen. Give it a maximum width with the `ui` prop, for example `:ui="{ content: 'max-w-xl mx-auto' }"`{lang="ts-type"}.
::

### Handle

A Drawer from the `top` or the `bottom` renders a grab handle, a Drawer from the `start` or the `end` doesn't. Set the `handle` prop to `false` or `true` to choose.

::note
The whole Drawer can be dragged without it, so a handle is a hint on touch screens. With more than one snap point, it's a button that moves the Drawer to the next one, from the keyboard too.
::

::component-code
---
prettier: true
ignore:
  - title
props:
  handle: false
  title: 'Drawer without handle'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Snap points

Use the `snap-points` prop to let the Drawer rest at several sizes: fractions of the screen, pixels, `rem` strings or `content` for the size of its content. Bind `v-model:snap-point` to control the current one, or set `default-snap-point`.

::component-example
---
prettier: true
collapse: true
name: 'drawer-snap-points-example'
options:
  - name: 'inset'
    label: 'inset'
    default: false
    items:
      - true
      - false
---
::

::note
The Drawer opens at the first snap point. Swiping past the smallest one closes it. Dragging scrollable content grows the Drawer first, until it reaches its largest snap point. Set `:expand-on-scroll="false"` to scroll the content right away. Inputs, sliders and color areas keep their own drags. Add `data-drawer-no-drag` to a drag surface of your own, like a canvas or a map, so a drag that starts there doesn't move the Drawer.
::

### Driver

Use the `driver` prop to pick how the Drawer moves. `pointer` follows touch, mouse and pen with a spring. `scroll-snap` uses the browser's own scrolling, for a bottom Drawer. Defaults to `auto`, which picks `scroll-snap` for a bottom Drawer on a touch screen and `pointer` otherwise.

Tune the spring of the `pointer` driver with the `physics` prop:

```vue
<template>
  <UDrawer driver="pointer" :physics="{ response: 0.3, dampingRatio: 0.9 }" />
</template>
```

The object overrides part of `sheetPhysics.ios`, the default spring, which `@nuxt/ui/drawer` exports.

::tip
Set `theme-color` to dim the page's `<meta name="theme-color">` with the backdrop, so the browser's toolbars follow it. Set `prevent-edge-swipe` to keep a press near the edges of the screen from starting the back and forward swipe of iOS Safari.
::

### Backdrop

Use the `backdrop` prop to control whether the Drawer has a backdrop or not. Defaults to `true` for a `modal` Drawer.

::component-code
---
prettier: true
ignore:
  - title
props:
  backdrop: false
  title: 'Drawer without backdrop'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Modal

Use the `modal` prop to control how the Drawer shares the page. Defaults to `true`.

- `true` makes the rest of the page inert, locks scrolling and keeps focus inside.
- `trap-focus` keeps focus inside while the page still scrolls and receives clicks.
- `false` lets focus leave the Drawer and keeps the page usable.

::note
With `modal` set to `trap-focus` or `false`, the backdrop is off by default so the page stays clickable. With `modal` set to `false`, clicking outside no longer closes the Drawer unless you set `close-on-outside-press`.
::

::tip
With snap points, `modal-above` makes the Drawer modal only from a snap point up, like a map sheet whose map stays usable at its smallest size.
::

::component-code
---
prettier: true
ignore:
  - title
props:
  modal: false
  title: 'Drawer interactive'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Dismissible

Use the `dismissible` prop to control whether the Drawer can be dismissed by clicking outside of it, pressing escape or swiping it away. Defaults to `true`.

::note
A `dismiss-attempt` event is emitted with the `reason` when the user tries to close it. The close button, the `close` function of the slots and `v-model:open` still close it.
::

::tip
You can combine `modal: false` with `dismissible: false` to make the Drawer's background interactive without closing it.
::

::component-example
---
prettier: true
collapse: true
name: 'drawer-dismissible-example'
---
::

### Trigger

Use the `trigger` prop to give the trigger a keyboard `shortcut`, a `payload` for the content, or to disable it with `disabled` and `focusableWhenDisabled`.

::component-code
---
prettier: true
ignore:
  - title
  - trigger.shortcut
props:
  trigger:
    shortcut: 'mod+j'
  title: 'Drawer with shortcut'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

### Content

Use the `content` prop to control where the focus goes when the Drawer opens and closes, with `initialFocus` and `finalFocus`, or to keep its content in the page while it is closed with `keepMounted`.

::component-code
---
prettier: true
ignore:
  - title
  - content.keepMounted
props:
  content:
    keepMounted: true
  title: 'Drawer'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-48" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-48"}
::

::tip
An open Drawer and a closed one with `keepMounted` are rendered on the server.
::

## Examples

### Control open state

You can control the open state by using the `default-open` prop or the `v-model:open` directive.

::component-example
---
name: 'drawer-open-example'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can toggle the Drawer by pressing :kbd{value="O"}.
::

::note
Listen to the `open-change` event to know why the Drawer opens or closes. Its second argument holds the `reason`, like `swipe` or `escape-key`, and a `cancel()` function to stop the change.
::

### Programmatic usage

Use the [`useOverlay`](/docs/composables/use-overlay) composable to open a Drawer programmatically.

First, create a drawer component that will be opened programmatically:

::component-example
---
prettier: true
name: 'drawer-programmatic-component-example'
preview: false
---
::

::note
We are emitting a `close` event when the drawer is closed or dismissed here. You can emit any data through the `close` event, and that data becomes the resolved value of `open()`. The event must be emitted for the promise to resolve.
::

Then, use it in your app:

::component-example
---
name: 'drawer-programmatic-example'
---
::

### Nested drawers

You can nest drawers within each other. The ones below scale back as another opens above them.

::component-example
---
name: 'drawer-nested-example'
---
::

### Responsive drawer

You can render a [Dialog](/docs/components/dialog) component on desktop and a Drawer on mobile for example.

To switch at the same point as the popups with `presentation="auto"`, read `matchesSheet()` from `@nuxt/ui/drawer` as the Drawer opens. It returns `true` on a small touch screen.

::component-example
---
name: 'drawer-responsive-example'
---
::

### With a controller

Every Drawer has a controller, exposed through a template ref, to open it from anywhere. `controller.open({ payload })` hands the content a `payload`, which the slots read from `state.payload`, and `controller.setSnapPoint()` moves it. You can also pass your own controller, made with `createDrawerController()`, to the `controller` prop. To open one Drawer from every row of a list, give each row a `DrawerTrigger` from `@nuxt/ui/drawer` with the same `controller` and its own `payload`, like the [Popover](/docs/components/popover#with-a-controller) does.

`controller.open()` returns a promise that resolves once the Drawer closes, with the `reason` and the `returnValue` the `close` function of the slots was given. An action sheet reads the chosen action from it. The escape key, an outside press or a swipe give no value.

::component-example
---
name: 'drawer-action-sheet-example'
---
::

::note
The slots also receive the rest of the content `state`: `open`, `modal`, `nested`, `nestedOpen`, `stack`, `pending`, `side`, `snapPoint`, `expanded`, `dragging` and `interactive`.
::

### With popups of other libraries

A popup of another library that renders at the end of `<body>` opens under the Drawer. Give it an element inside the Drawer to render into, like [in a Dialog](/docs/components/dialog#with-popups-of-other-libraries).

### With an outlet

The `DrawerOutlet` part of `@nuxt/ui/drawer` makes an element follow the Drawer as it moves. Its `keyframes` run from closed to fully open, like the page behind a sheet that scales down. Outside the Drawer, pass it the same `controller`.

::component-example
---
name: 'drawer-outlet-example'
---
::

### With a custom transition

UI SDK moves the Drawer as it opens, closes and follows a drag. The content sets the `--drawer-progress`, `--drawer-dim`, `--drawer-expand` and `--drawer-stack` CSS variables as it moves, and has `data-side`, `data-snap-point`, `data-expanded`, `data-dragging`, `data-nested` and `data-nested-open`. Use them in the `ui` prop to style what follows the Drawer, like the scale of the ones below it.

### With footer slot

Use the `#footer` slot to add content after the Drawer's body.

::component-example
---
name: 'drawer-footer-slot-example'
---
::

### With an async action

Give a `DrawerClose` part of `@nuxt/ui/drawer` an `action` to answer from the `#footer` slot. A returned promise keeps the Drawer open until it resolves, and the part gets `data-pending` and `aria-busy`. The escape key, an outside press and a swipe can't close it meanwhile. A rejection keeps it open with the reason in the `error` of the part's `state`.

::component-example
---
name: 'drawer-action-example'
---
::

### With command palette

You can use a [Command](/docs/components/command) component inside the Drawer's content.

::component-example
---
collapse: true
name: 'drawer-command-example'
---
::

## Parts

The Drawer renders its header, body and footer for you. To arrange the DOM yourself, import its parts from `@nuxt/ui/drawer`. Each one comes with the classes of the Drawer theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/drawer) of the same name.

```vue
<script setup lang="ts">
import { Drawer, DrawerTrigger, DrawerBackdrop, DrawerContent, DrawerHandle, DrawerHeader, DrawerWrapper, DrawerTitle, DrawerBody, DrawerFooter, DrawerClose } from '@nuxt/ui/drawer'
</script>

<template>
  <Drawer :snap-points="[0.4, 1]">
    <DrawerTrigger label="Open" />

    <DrawerBackdrop />

    <DrawerContent>
      <DrawerHandle aria-label="Resize" />

      <DrawerHeader>
        <DrawerWrapper>
          <DrawerTitle>Nearby places</DrawerTitle>
        </DrawerWrapper>
      </DrawerHeader>

      <DrawerBody>
        <Placeholder class="h-96" />
      </DrawerBody>

      <DrawerFooter>
        <DrawerClose label="Done" variant="outline" size="md" />
      </DrawerFooter>
    </DrawerContent>
  </Drawer>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Drawer`{lang="ts-type"} | No element. Takes `inset`, `size`, `ui`, and `side` and `snap-points` like UI SDK's root. |
| `DrawerTrigger`{lang="ts-type"}, `DrawerClose`{lang="ts-type"} | A [Button](/docs/components/button), with its props. Without a label, `DrawerClose` is the close button of the header. With a `#render` slot they bind to what you render. |
| `DrawerTitle`{lang="ts-type"}, `DrawerDescription`{lang="ts-type"} | An `h2` and a `p`, or the element `as` names. |
| `DrawerHandle`{lang="ts-type"} | A `button` styled as a grip, that moves the Drawer between its snap points. Name it with `aria-label`. |
| `DrawerBackdrop`{lang="ts-type"}, `DrawerContent`{lang="ts-type"} | A `div`. |
| `DrawerHeader`{lang="ts-type"}, `DrawerWrapper`{lang="ts-type"}, `DrawerActions`{lang="ts-type"}, `DrawerBody`{lang="ts-type"}, `DrawerFooter`{lang="ts-type"} | A `div`. |
| `DrawerOutlet`{lang="ts-type"} | An element that follows the Drawer as it moves, through its `keyframes`. It has no class. |
| `DrawerShortcut`{lang="ts-type"} | A `span` in a `DrawerTrigger` that shows the keys of its `shortcut`, like `⌘K`. It has no class. |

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

The `open-change` event receives the new state and its `details`: the `reason`, the DOM `event`, the `source`, a `cancel()` function and the `returnValue`.

| Reason | When |
| ---- | ---- |
| `trigger-press`{lang="ts-type"} | The trigger was pressed. |
| `close-press`{lang="ts-type"} | The close button or the `close` function of a slot was used, or a form with `method="dialog"` was submitted. |
| `action`{lang="ts-type"} | The close button had an `onClick` and it finished. A returned Promise has to resolve. |
| `outside-press`{lang="ts-type"} | A press outside of the Drawer. |
| `escape-key`{lang="ts-type"} | The escape key. |
| `swipe`{lang="ts-type"} | The Drawer was swiped away. |
| `parent-close`{lang="ts-type"} | The Drawer it is nested in closed. |
| `back`{lang="ts-type"} | The Android back button or gesture. |
| `shortcut`{lang="ts-type"} | The `shortcut` of the trigger. |
| `imperative`{lang="ts-type"} | The controller. |

The `snap-point-change` event receives the new snap point and its `details`, with a `reason`: `swipe`, `handle-press`, `handle-key`, `content-resize`, `back` or `imperative`.

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `DrawerController`{lang="ts-type"}, with `open({ payload })`, `close({ returnValue })`, `setOpen()`, `toggle()`, `isOpen()`, `getPayload()`, `setSnapPoint()`, `getSnapPoint()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
