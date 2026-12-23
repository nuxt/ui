---
description: A floating panel anchored to a trigger, for a short task or more detail.
category: overlay
keywords:
  - hover card
  - flyout
  - popup
links:
  - label: Popover
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/popover
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Popover.vue
---

## Usage

Use a [Button](/docs/components/button) or any other component in the default slot of the Popover.

::note
The Popover renders no element of its own. The `class` prop and every other attribute land on the trigger, or on the content when there is no trigger.
::

Then, use the `#content` slot to add the content displayed when the Popover is open.

::component-code
---
prettier: true
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  content: |

    <Placeholder class="size-48 m-4 inline-flex" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#content
:placeholder{class="size-48 m-4 inline-flex"}
::

::note
The content renders in place, in the browser's top layer: above the page, a modal [Dialog](/docs/components/dialog) included, without a portal.
::

### Title

Use the `title` prop to give the Popover a header with a title. It names the Popover for screen readers, otherwise the trigger does.

::component-code
---
prettier: true
props:
  title: 'Popover with title'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  content: |

    <Placeholder class="h-24 m-4" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#content
:placeholder{class="h-24 m-4"}
::

::note
The title is rendered as an `h2` by default. Use the `as` prop to render it as another heading, for example `:as="{ title: 'h3' }"`{lang="ts-type"}. The description is a `p`, and takes `as.description` the same way.
::

### Description

Use the `description` prop to add a description to the header. It describes the Popover for screen readers.

::component-code
---
prettier: true
ignore:
  - title
props:
  title: 'Popover with description'
  description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  content: |

    <Placeholder class="h-24 m-4" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#content
:placeholder{class="h-24 m-4"}
::

### Close

Use the `close` prop to display a close button in the header. Defaults to `false`.

You can pass any property from the [Button](/docs/components/button) component to customize it.

::component-code
---
prettier: true
ignore:
  - title
props:
  title: 'Popover with close button'
  close: true
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  content: |

    <Placeholder class="h-24 m-4" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#content
:placeholder{class="h-24 m-4"}
::

### Close Icon

Use the `close-icon` prop to customize the close button [Icon](/docs/components/icon). Defaults to `i-lucide-x`.

::component-code
---
prettier: true
ignore:
  - title
  - close
props:
  title: 'Popover with close button'
  close: true
  closeIcon: 'i-lucide-arrow-right'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  content: |

    <Placeholder class="h-24 m-4" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#content
:placeholder{class="h-24 m-4"}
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

### Content

Use the `content` prop to place the Popover against its trigger with `side`, `align`, `sideOffset` and `alignOffset`. It flips and shifts to stay within `collisionPadding` of the viewport. Defaults to `{ side: 'bottom', sideOffset: 8, collisionPadding: 8 }`{lang="ts-type"}.

::component-code
---
prettier: true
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
  content:
    align: center
    side: bottom
    sideOffset: 8
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  content: |

    <Placeholder class="size-48 m-4 inline-flex" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#content
:placeholder{class="size-48 m-4 inline-flex"}
::

The `content` prop also controls where the focus goes when the Popover opens and closes, with `initialFocus` and `finalFocus`, and keeps its content in the page while it is closed with `keepMounted`.

`initialFocus` defaults to the first focusable element, or the content when it has none. Pass `none` to leave the focus alone, or a selector, an element or a function. `finalFocus` defaults to the trigger. Opening on hover never moves the focus.

```vue
<template>
  <UPopover :content="{ initialFocus: '#search', finalFocus: 'none', keepMounted: true }" />
</template>
```

::tip
The content sets the `--anchor-width`, `--available-width`, `--available-height` and `--transform-origin` CSS variables. Use `w-(--anchor-width)` to match the width of the trigger.
::

### Arrow

Use the `arrow` prop to display an arrow on the Popover. The gap of `content.sideOffset` is then kept between the trigger and the tip of the arrow.

::component-code
---
prettier: true
ignore:
  - arrow
props:
  arrow: true
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  content: |

    <Placeholder class="size-48 m-4 inline-flex" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#content
:placeholder{class="size-48 m-4 inline-flex"}
::

### Open on hover

Use the `open-on-hover` prop to open the Popover when the pointer rests on its trigger. Pressing the trigger, the keyboard and touch still open it, and the pointer can cross the gap into the content.

Use the `delay` and `close-delay` props to control the pause before it opens and closes. Defaults to `300` and `0`.

::component-code
---
prettier: true
props:
  openOnHover: true
  delay: 300
  closeDelay: 150
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  content: |

    <Placeholder class="size-48 m-4 inline-flex" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#content
:placeholder{class="size-48 m-4 inline-flex"}
::

### Modal

Use the `modal` prop to control how the Popover shares the page. Defaults to `false`.

- `false` leaves the page usable, and moving the focus out of the Popover closes it.
- `trap-focus` keeps focus inside while the page still scrolls and receives clicks.
- `true` also makes the rest of the page inert and locks scrolling.

::component-code
---
prettier: true
items:
  modal:
    - false
    - trap-focus
    - true
props:
  modal: true
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  content: |

    <Placeholder class="size-48 m-4 inline-flex" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#content
:placeholder{class="size-48 m-4 inline-flex"}
::

### Dismissible

Use the `dismissible` prop to control whether the Popover is dismissible when clicking outside of it or pressing escape. Defaults to `true`.

::note
A `dismiss-attempt` event is emitted with the `reason` when the user tries to close it. The trigger, the close button, the `close` function of the slots and `v-model:open` still close it.
::

::component-code
---
prettier: true
ignore:
  - title
  - close
props:
  dismissible: false
  title: 'Popover non-dismissible'
  close: true
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  content: |

    <Placeholder class="h-24 m-4" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#content
:placeholder{class="h-24 m-4"}
::

::tip
The escape key reaches the elements inside the Popover first. One that handles it and calls `preventDefault()`, like a search input that clears its text, keeps the Popover open. To close it anyway, listen to `keydown` on the content in the capture phase with `@keydown.capture` and close it from there.
::

### Presentation

Use the `presentation` prop to present the Popover as a sheet that slides up from the bottom of the screen and can be swiped away. With `auto`, it only does on small touch screens. A sheet is modal.

::component-code
---
prettier: true
ignore:
  - title
props:
  presentation: sheet
  title: 'Popover as a sheet'
items:
  presentation:
    - popover
    - sheet
    - auto
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  content: |

    <Placeholder class="h-48 m-4" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#content
:placeholder{class="h-48 m-4"}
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
    shortcut: 'mod+i'
  title: 'Popover with shortcut'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  content: |

    <Placeholder class="h-24 m-4" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#content
:placeholder{class="h-24 m-4"}
::

::note
In `mod+i`, `mod` is :kbd{value="command"} on Apple platforms and Ctrl elsewhere. The trigger gets `aria-keyshortcuts`.
::

## Examples

### Control open state

You can control the open state by using the `default-open` prop or the `v-model:open` directive.

::component-example
---
name: 'popover-open-example'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can toggle the Popover by pressing :kbd{value="O"}.
::

::note
Listen to the `open-change` event to know why the Popover opens or closes. Its second argument holds the `reason`, like `escape-key` or `outside-press`, and a `cancel()` function to stop the change.
::

### Open on hover

A profile card that opens on hover. Its content stays interactive.

::component-example
---
name: 'popover-hover-example'
---
::

### With a form

A form with `method="dialog"` closes the Popover on submission. The `value` of the button that submitted it is the `returnValue` of the `open-change` event.

::component-example
---
collapse: true
name: 'popover-form-example'
---
::

### Keep it open while editing

Set `dismissible` to `false` while there is unsaved work. The escape key and an outside press then keep the Popover open and emit `dismiss-attempt`, so you can ask whether to discard it.

::component-example
---
collapse: true
name: 'popover-dismissible-example'
---
::

### With an anchor

Use `content.anchor` to position the Popover against something other than its trigger. It takes an element, a selector, a point such as `{ x, y }`, or an object with `getBoundingClientRect()`, like a text range.

::component-example
---
collapse: true
name: 'popover-anchor-example'
---
::

### With following cursor

A point as `content.anchor` makes the Popover follow the cursor. The position is read again as the anchor moves.

::component-example
---
name: 'popover-cursor-example'
---
::

### With a controller

Every Popover has a controller, exposed through a template ref. `controller.open({ payload, anchor })` opens it next to any element with a `payload`, which the slots read from `state.payload`, and returns a promise that resolves once the Popover closes, with the `reason` and the `returnValue`. One Popover can serve a whole list.

To connect triggers outside of the Popover, pass a controller from `createPopoverController()` to the `controller` prop and to each `PopoverTrigger` part of `@nuxt/ui/popover`, with its `payload`. Only the active trigger is expanded and gets the focus back.

::component-example
---
collapse: true
name: 'popover-controller-example'
---
::

### With keyboard shortcut

Use `trigger.shortcut` to open the Popover from the keyboard, and the [Kbd](/docs/components/kbd) component to show the keys in the trigger.

::component-example
---
name: 'popover-shortcut-example'
---
::

### Inside a dialog

A Popover opened from a modal [Dialog](/docs/components/dialog) shows above it and stays usable.

::component-example
---
name: 'popover-dialog-example'
---
::

### With command palette

You can use a [Command](/docs/components/command) component inside the Popover's content.

::component-example
---
collapse: true
name: 'popover-command-example'
---
::

### Inline and container

Set `content.inline` to keep the content where it is in the page instead of the top layer, placed by your own CSS. Set the `container` prop to move it into another element while the keyboard order still follows the trigger.

```vue
<template>
  <UPopover :content="{ inline: true }" :ui="{ content: 'absolute bottom-full mb-2' }" />
</template>
```

### With a custom transition

The content has `data-starting-style` while it opens and `data-ending-style` while it closes, and stays mounted until the transition ends. Override the default one with the `ui` prop.

```vue
<template>
  <UPopover :ui="{ content: 'duration-300 data-starting-style:translate-y-2 data-ending-style:translate-y-2' }" />
</template>
```

::note
The content also has `data-open` or `data-closed`, `data-side`, `data-align` and `data-presentation`. The arrow has `data-side`.
::

## Parts

The Popover renders its header for you. To arrange the DOM yourself, import its parts from `@nuxt/ui/popover`. Each one comes with the classes of the Popover theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/popover) of the same name.

```vue
<script setup lang="ts">
import { Popover, PopoverTrigger, PopoverShortcut, PopoverContent, PopoverHeader, PopoverWrapper, PopoverTitle, PopoverDescription, PopoverClose, PopoverArrow } from '@nuxt/ui/popover'
</script>

<template>
  <Popover>
    <PopoverTrigger label="Invite" shortcut="mod+i">
      <template #trailing>
        <UKbd><PopoverShortcut /></UKbd>
      </template>
    </PopoverTrigger>

    <PopoverContent>
      <PopoverHeader>
        <PopoverWrapper>
          <PopoverTitle>Invite people</PopoverTitle>
          <PopoverDescription>They'll get an email with a link.</PopoverDescription>
        </PopoverWrapper>

        <PopoverClose />
      </PopoverHeader>

      <PopoverArrow />
    </PopoverContent>
  </Popover>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Popover`{lang="ts-type"} | No element. Takes `ui`. |
| `PopoverTrigger`{lang="ts-type"}, `PopoverClose`{lang="ts-type"} | A [Button](/docs/components/button), with its props. Without a label, `PopoverClose` is the close button of the header. With a `#render` slot they bind to what you render. |
| `PopoverTitle`{lang="ts-type"}, `PopoverDescription`{lang="ts-type"} | An `h2` and a `p`, or the element `as` names. |
| `PopoverContent`{lang="ts-type"}, `PopoverArrow`{lang="ts-type"} | A `div`. |
| `PopoverShortcut`{lang="ts-type"} | A `span` with the keys of the trigger's `shortcut`. |
| `PopoverHeader`{lang="ts-type"}, `PopoverWrapper`{lang="ts-type"} | A `div`. |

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
| `trigger-hover`{lang="ts-type"} | The pointer rested on the trigger, or left it, with `open-on-hover`. |
| `close-press`{lang="ts-type"} | The close button or the `close` function of a slot was used, or a form with `method="dialog"` was submitted. |
| `outside-press`{lang="ts-type"} | A press outside of the Popover. |
| `escape-key`{lang="ts-type"} | The escape key. |
| `focus-out`{lang="ts-type"} | The focus moved out of a Popover that isn't modal. |
| `window-blur`{lang="ts-type"} | The window lost the focus. |
| `anchor-hidden`{lang="ts-type"} | The anchor stopped rendering, like a trigger a breakpoint hides. |
| `back`{lang="ts-type"} | The Android back button or gesture. |
| `shortcut`{lang="ts-type"} | The `shortcut` of the trigger. |
| `swipe`{lang="ts-type"} | A sheet was swiped away. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `PopoverController`{lang="ts-type"}, with `open({ payload, anchor })`, `close({ returnValue })`, `setOpen()`, `toggle()`, `isOpen()`, `getPayload()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
