---
description: A dialog window that can be used to display a message or request user input.
category: overlay
keywords:
  - dialog
  - popup
  - confirm
  - alert dialog
links:
  - label: Dialog
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/dialog
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Dialog.vue
---

## Usage

Use a [Button](/docs/components/button) or any other component in the default slot of the Dialog.

::note
The Dialog renders no element of its own. The `class` prop lands on the trigger, or on the content when there is no trigger, and every other attribute lands on the content.
::

Then, use the `#body` slot to add the content displayed when the Dialog is open.

::component-example
---
prettier: true
collapse: true
name: 'dialog-example'
---
::

::tip
Use the `#header` and `#footer` slots to customize the Dialog's content, or the `#content` slot to replace it entirely.
::

### Title

Use the `title` prop to set the title of the Dialog's header.

::component-code
---
prettier: true
props:
  title: 'Dialog with title'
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
The title is rendered as an `h2` by default. Use the `as` prop to render it as another heading, for example `:as="{ title: 'h3' }"`{lang="ts-type"}. It still names the Dialog. The description is a `p`, and takes `as.description` the same way.
::

### Description

Use the `description` prop to set the description of the Dialog's header.

::component-code
---
prettier: true
ignore:
  - title
props:
  title: 'Dialog with description'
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

Use the `close` prop to customize or hide the close button (with `false` value) displayed in the Dialog's header.

You can pass any property from the [Button](/docs/components/button) component to customize it.

::component-code
---
prettier: true
ignore:
  - title
  - close.color
  - close.variant
props:
  title: 'Dialog with close button'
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

Its `onClick` runs before the Dialog closes. A Promise it returns keeps the Dialog open and the button loading until it settles, and a rejection keeps it open. The `#close` slot receives this `state`, with `pending` and `error`.

### Close Icon

Use the `close-icon` prop to customize the close button [Icon](/docs/components/icon). Defaults to `i-lucide-x`.

::component-code
---
prettier: true
ignore:
  - title
props:
  title: 'Dialog with close button'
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

### Size

Use the `size` prop to change how wide the Dialog grows. Defaults to `md`.

::component-code
---
prettier: true
ignore:
  - title
props:
  size: lg
  title: 'Dialog with size'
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

### Transition

Use the `transition` prop to control whether the Dialog is animated or not. Defaults to `true`.

::component-code
---
prettier: true
ignore:
  - title
props:
  transition: false
  title: 'Dialog without transition'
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

### Backdrop

Use the `backdrop` prop to control whether the Dialog has a backdrop or not. Defaults to `true` for a `modal` Dialog.

::component-code
---
prettier: true
ignore:
  - title
props:
  backdrop: false
  title: 'Dialog without backdrop'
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

Use the `modal` prop to control how the Dialog shares the page. Defaults to `true`.

- `true` makes the rest of the page inert, locks scrolling and keeps focus inside.
- `trap-focus` keeps focus inside while the page still scrolls and receives clicks. A click on the page closes the Dialog unless `close-on-outside-press` is `false`.
- `false` lets focus leave the Dialog and keeps the page usable.

::note
With `modal` set to `trap-focus` or `false`, the backdrop is off by default so the page stays clickable. With `modal` set to `false`, clicking outside no longer closes the Dialog unless you set `close-on-outside-press`.
::

To keep a part of the page usable while a `modal` Dialog is open, like a chat launcher, pass it to the `persistent-elements` prop: an array of elements or selectors, or a function that returns elements.

```vue
<template>
  <UDialog :persistent-elements="['#chat-launcher']" />
</template>
```

For an overlay of another package, like a chat widget or a toaster, call `bindPersistentLayer(element)` from `@nuxt/ui/composables`. The element stays usable and above the backdrop, and the function it returns undoes it.

::component-code
---
prettier: true
ignore:
  - title
props:
  modal: false
  title: 'Dialog interactive'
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

Use the `dismissible` prop to control whether the Dialog is dismissible when clicking outside of it or pressing escape. Defaults to `true`.

::note
A `dismiss-attempt` event is emitted with the `reason` when the user tries to close it. The close button, the `close` function of the slots and `v-model:open` still close it.
::

::tip
With `modal: false`, clicking outside already keeps the Dialog open. Add `dismissible: false` to refuse the escape key too.
::

::component-code
---
prettier: true
ignore:
  - title
props:
  dismissible: false
  modal: true
  title: 'Dialog non-dismissible'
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

### Scrollable

Use the `scrollable` prop to scroll the whole Dialog over the page instead of its body. It grows as tall as its content, and a press beside it closes it like a press on the backdrop.

::component-code
---
prettier: true
ignore:
  - title
props:
  scrollable: true
  title: 'Dialog scrollable'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />

  body: |

    <Placeholder class="h-screen" />
---

:u-button{label="Open" color="neutral" variant="subtle"}

#body
:placeholder{class="h-screen"}
::

::note{to="https://ui-sdk.dev/docs/vue/components/dialog" target="_blank"}
The content goes in UI SDK's `DialogViewport`, which covers the screen and scrolls. `content.keepMounted` keeps it mounted too. It has no effect with `fullscreen`.
::

### Fullscreen

Use the `fullscreen` prop to make the Dialog fullscreen.

::component-code
---
prettier: true
ignore:
  - title
  - fullscreen
props:
  fullscreen: true
  title: 'Dialog fullscreen'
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

### Presentation

Use the `presentation` prop to present the Dialog as a sheet that slides up from the bottom of the screen and can be swiped away. With `auto`, it only does on small touch screens.

::component-code
---
prettier: true
ignore:
  - title
props:
  presentation: sheet
  title: 'Dialog as a sheet'
items:
  presentation:
    - dialog
    - sheet
    - auto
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
  title: 'Dialog with shortcut'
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
In `mod+j`, `mod` is :kbd{value="command"} on Apple platforms and Ctrl elsewhere. The trigger gets `aria-keyshortcuts`, and a `modal` Dialog pauses the shortcuts of the page while it is open.
::

### Content

Use the `content` prop to control where the focus goes when the Dialog opens and closes, with `initialFocus` and `finalFocus`, or to keep its content in the page while it is closed with `keepMounted`.

`initialFocus` defaults to `auto`: an element with `autofocus`, then the first focusable element. Pass `content` to focus the Dialog itself, `none` to leave the focus alone, or a selector, an element or a function. `finalFocus` defaults to the trigger, or to the element focused before the Dialog was opened without one.

```vue
<template>
  <UDialog :content="{ initialFocus: '#invite-email', finalFocus: () => nextStep }" />
</template>
```

::component-code
---
prettier: true
ignore:
  - title
  - content.keepMounted
props:
  content:
    keepMounted: true
  title: 'Dialog'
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
You can inspect the DOM to see the Dialog's content being rendered even while it is closed.
::

::tip
An open Dialog and a closed one with `keepMounted` are rendered on the server. This is useful to render an open Dialog during SSR without a flash on page load, or to expose its content for SEO.
::

## Examples

### Control open state

You can control the open state by using the `default-open` prop or the `v-model:open` directive.

::component-example
---
name: 'dialog-open-example'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can toggle the Dialog by pressing :kbd{value="O"}.
::

::tip
This lets you move the trigger outside of the Dialog or remove it entirely.
::

::note
Listen to the `open-change` event to know why the Dialog opens or closes. Its second argument holds the `reason`, like `escape-key` or `outside-press`, and a `cancel()` function to stop the change.
::

### Programmatic usage

Use the [`useOverlay`](/docs/composables/use-overlay) composable to open a Dialog programmatically.

::note
The overlays of `useOverlay` mount themselves, there is nothing to add to your app.
::

First, create a dialog component that will be opened programmatically:

::component-example
---
prettier: true
name: 'dialog-programmatic-component-example'
preview: false
---
::

::note
We are emitting a `close` event when the dialog is closed or dismissed here. You can emit any data through the `close` event, and that data becomes the resolved value of `open()`. The event must be emitted for the promise to resolve.
::

Then, use it in your app:

::component-example
---
name: 'dialog-programmatic-example'
---
::

::tip
You can close the dialog within the dialog component by emitting `emit('close')`.
::

### Nested dialogs

You can nest dialogs within each other. Escape closes the topmost one.

::component-example
---
name: 'dialog-nested-example'
---
::

### With scrollable content

The body scrolls between the header and the footer once the Dialog reaches its maximum height. Set `content.initialFocus` to `content` so reading starts at the top.

::component-example
---
collapse: true
name: 'dialog-scrollable-example'
---
::

::tip
The `close` function of the slots takes a string, reported as `returnValue` in the `open-change` event.
::

### With a form

A form with `method="dialog"` closes the Dialog on a valid submission. The `value` of the button that submitted it is the `returnValue` of the `open-change` event.

::component-example
---
collapse: true
name: 'dialog-form-example'
---
::

### With keyboard shortcut

Use `trigger.shortcut` to open the Dialog from the keyboard, and the [Kbd](/docs/components/kbd) component to show the keys in the trigger.

::component-example
---
name: 'dialog-shortcut-example'
---
::

### Warn before closing

Set `dismissible` to `false` while there are unsaved changes. The escape key, an outside press and the back gesture then keep the Dialog open and emit `dismiss-attempt`.

::component-example
---
collapse: true
name: 'dialog-dismiss-attempt-example'
---
::

### From a menu item

Render the Dialog outside of the menu and open it from the item, with `v-model:open` or with its controller.

::component-example
---
collapse: true
name: 'dialog-menu-example'
---
::

### With a controller

Every Dialog has a controller, exposed through a template ref, to open it from anywhere. `controller.open({ payload })` hands the content a `payload`, which the slots read from `state.payload`, and returns a promise that resolves once the Dialog closes, with the `reason` and the `returnValue`.

::component-example
---
collapse: true
name: 'dialog-controller-example'
---
::

::note
The slots also receive the rest of the content `state`: `open`, `modal`, `nested`, `nestedOpen`, `stack`, `pending` and `presentation`.
::

::tip
You can also pass your own controller, made with `createDialogController()`, to the `controller` prop, to share it or to type its `payload`.
::

### With popups of other libraries

The popups of Nuxt UI open above the Dialog, in the browser's top layer. A popup of another library that renders at the end of `<body>`, like a date picker or an address autocomplete, opens under it, and a press on it counts as a press outside. Give it an element inside the Dialog to render into, with the option it has for that, often called `to`, `container` or `appendTo`.

```vue
<script setup lang="ts">
const container = useTemplateRef('container')
</script>

<template>
  <UDialog title="Book a room">
    <UButton label="Open" />

    <template #body>
      <ThirdPartyDatePicker :append-to="container" />

      <div ref="container" />
    </template>
  </UDialog>
</template>
```

### Inside a frame

Set `content.inline` to keep the Dialog and its backdrop where they are in the page, like inside an app preview. They are placed in their nearest positioned parent. Pair it with `modal="trap-focus"` so the page around the frame stays usable.

::component-example
---
collapse: true
name: 'dialog-inline-example'
---
::

### With a custom transition

The content and the backdrop have `data-starting-style` while they open and `data-ending-style` while they close, and stay mounted until the transition ends. Turn the default `transition` off and write your own with the `ui` prop.

::component-example
---
name: 'dialog-transition-example'
---
::

::note
The content also has `data-open` or `data-closed`, `data-presentation`, `data-nested` and `data-nested-open` when another Dialog is open above it, and `data-keyboard` while the on-screen keyboard covers the page. It sets the `--dialog-stack`, `--keyboard-inset`, `--visual-viewport-width`, `--visual-viewport-height` and `--visual-viewport-top` CSS variables, and reads `--sheet-backdrop` as a sheet.
::

### With close slot

Use the `#close` slot to replace the close button. The element you render closes the Dialog, even a link.

::component-example
---
name: 'dialog-close-slot-example'
---
::

### With footer slot

Use the `#footer` slot to add content after the Dialog's body.

::component-example
---
name: 'dialog-footer-slot-example'
---
::

### With an async action

Give a `DialogClose` part of `@nuxt/ui/dialog` an `action` to answer from the `#footer` slot. A returned promise keeps the Dialog open until it resolves, and the part gets `data-pending` and `aria-busy`. The escape key, an outside press can't close it meanwhile. A rejection keeps it open with the reason in the `error` of the part's `state`.

::component-example
---
name: 'dialog-action-example'
---
::

### With command palette

You can use a [Command](/docs/components/command) component inside the Dialog's content.

::component-example
---
collapse: true
name: 'dialog-command-example'
---
::

::note
This example uses `useAsyncOptions` and calls `reload()` when the Dialog opens, so it only loads the users once it is used.
::

## Parts

The Dialog renders its header, body and footer for you. To arrange the DOM yourself, import its parts from `@nuxt/ui/dialog`. Each one comes with the classes of the Dialog theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/dialog) of the same name.

```vue
<script setup lang="ts">
import { Dialog, DialogTrigger, DialogBackdrop, DialogContent, DialogHeader, DialogTitle, DialogBody, DialogDescription, DialogFooter, DialogClose } from '@nuxt/ui/dialog'
</script>

<template>
  <Dialog size="sm">
    <DialogTrigger label="Open" />

    <DialogBackdrop />

    <DialogContent>
      <DialogHeader>
        <DialogTitle>Delete this draft?</DialogTitle>
      </DialogHeader>

      <DialogBody>
        <DialogDescription>This can't be undone.</DialogDescription>
      </DialogBody>

      <DialogFooter>
        <DialogClose label="Cancel" variant="outline" size="md" />
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
```

| Part | Renders |
| ---- | ---- |
| `Dialog`{lang="ts-type"} | No element. Takes `size`, `fullscreen`, `transition`, `inline` and `ui`. |
| `DialogTrigger`{lang="ts-type"}, `DialogClose`{lang="ts-type"} | A [Button](/docs/components/button), with its props. Without a label, `DialogClose` is the close button of the header. With a `#render` slot they bind to what you render. |
| `DialogTitle`{lang="ts-type"}, `DialogDescription`{lang="ts-type"} | An `h2` and a `p`, or the element `as` names. |
| `DialogBackdrop`{lang="ts-type"}, `DialogContent`{lang="ts-type"} | A `div`. |
| `DialogViewport`{lang="ts-type"} | A `div` around `DialogContent` that covers the screen and scrolls it over the page. Optional. |
| `DialogHeader`{lang="ts-type"}, `DialogWrapper`{lang="ts-type"}, `DialogActions`{lang="ts-type"}, `DialogBody`{lang="ts-type"}, `DialogFooter`{lang="ts-type"} | A `div`. |
| `DialogShortcut`{lang="ts-type"} | A `span` in a `DialogTrigger` that shows the keys of its `shortcut`, like `⌘K`. It has no class. |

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
| `outside-press`{lang="ts-type"} | A press outside of the Dialog. |
| `escape-key`{lang="ts-type"} | The escape key. |
| `parent-close`{lang="ts-type"} | The Dialog it is nested in closed. |
| `back`{lang="ts-type"} | The Android back button or gesture. |
| `shortcut`{lang="ts-type"} | The `shortcut` of the trigger. |
| `swipe`{lang="ts-type"} | A sheet was swiped away. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `DialogController`{lang="ts-type"}, with `open({ payload })`, `close({ returnValue })`, `setOpen()`, `toggle()`, `isOpen()`, `getPayload()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
