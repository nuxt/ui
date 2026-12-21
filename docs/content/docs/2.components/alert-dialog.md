---
title: AlertDialog
description: A modal dialog that interrupts the user with a question and waits for an answer.
category: overlay
keywords:
  - alert dialog
  - confirm
  - dialog
  - destructive
links:
  - label: AlertDialog
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/alert-dialog
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/AlertDialog.vue
---

## Usage

Use a [Button](/docs/components/button) or any other component in the default slot of the AlertDialog. It asks its `title` and answers with a Cancel and a Continue button.

::note
Use an AlertDialog when someone has to answer before an action goes on, like deleting a project. It is always modal, a press outside never closes it, and it opens with the focus on Cancel. For anything else, use a [Dialog](/docs/components/dialog).
::

::component-example
---
name: 'alert-dialog-example'
---
::

::note
The AlertDialog renders no element of its own. The `class` prop lands on the trigger, or on the content when there is no trigger, and every other attribute lands on the content.
::

### Title

Use the `title` prop to ask the question. It names the AlertDialog for screen readers.

::component-code
---
prettier: true
props:
  title: 'Delete this project?'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Description

Use the `description` prop to say what agreeing does.

::component-code
---
prettier: true
props:
  title: 'Delete this project?'
  description: 'The project and its files will be deleted for everyone on your team.'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Cancel

Use the `cancel` prop to customize or hide the button that closes the AlertDialog without agreeing. It comes first, so it has the focus when the AlertDialog opens.

You can pass any property from the [Button](/docs/components/button) component to customize it.

::component-code
---
prettier: true
ignore:
  - title
  - description
props:
  title: 'Discard unsaved changes?'
  description: 'Your edits will be lost if you leave without saving.'
  cancel:
    label: 'Keep editing'
    variant: ghost
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Confirm

Use the `confirm` prop to customize or hide the button that agrees. It closes the AlertDialog with the `returnValue` `confirm`.

You can pass any property from the [Button](/docs/components/button) component to customize it.

::component-code
---
prettier: true
ignore:
  - title
  - description
props:
  title: 'Delete this project?'
  description: 'The project and its files will be deleted for everyone on your team.'
  confirm:
    label: 'Delete'
    color: error
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

::tip
A Promise returned by the `onClick` of `cancel` or `confirm` keeps the AlertDialog open until it settles. See the [async action](#with-an-async-action) example.
::

### Size

Use the `size` prop to change how wide the AlertDialog grows.

::component-code
---
prettier: true
ignore:
  - title
props:
  size: sm
  title: 'Delete this project?'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Transition

Use the `transition` prop to control whether the AlertDialog is animated or not. Defaults to `true`.

::component-code
---
prettier: true
ignore:
  - title
props:
  transition: false
  title: 'Delete this project?'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

::note
The content and the backdrop have `data-starting-style` while they open and `data-ending-style` while they close, and stay mounted until the transition ends. The content also has `data-open` or `data-closed`, `data-nested` and `data-nested-open` when another AlertDialog is open above it, and `data-keyboard` while the on-screen keyboard covers the page. It sets the `--dialog-stack`, `--keyboard-inset`, `--visual-viewport-width`, `--visual-viewport-height` and `--visual-viewport-top` CSS variables.
::

### Backdrop

Use the `backdrop` prop to control whether the AlertDialog has a backdrop or not. Defaults to `true`.

::component-code
---
prettier: true
ignore:
  - title
props:
  backdrop: false
  title: 'Delete this project?'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

::note
The page stays inert without a backdrop. A press outside never closes an AlertDialog.
::

### Dismissible

Use the `dismissible` prop to keep the AlertDialog open on the escape key and the Android back gesture. Defaults to `true`.

::component-code
---
prettier: true
ignore:
  - title
props:
  dismissible: false
  title: 'Delete this project?'
slots:
  default: |

    <UButton label="Open" color="neutral" variant="subtle" />
---

:u-button{label="Open" color="neutral" variant="subtle"}
::

### Trigger

Use the `trigger` prop to pass props to the trigger, like a keyboard `shortcut`, a `payload` or `disabled`.

### Content

Use the `content` prop to pass props to the content, like `initialFocus`, `finalFocus`, `keepMounted` or `inline`.

## Examples

### Control open state

You can control the open state by using the `default-open` prop or the `v-model:open` directive.

::component-example
---
name: 'alert-dialog-open-example'
---
::

::note
In this example, leveraging [`defineShortcuts`](/docs/composables/define-shortcuts), you can toggle the AlertDialog by pressing :kbd{value="O"}.
::

::note
Listen to the `open-change` event to know how the AlertDialog was answered. Its second argument holds the `reason` and the `returnValue`, which is `confirm` when the confirm button closed it.
::

### With an async action

Return a Promise from the `onClick` of `confirm` to keep the AlertDialog open while the work runs. The button shows it is loading, and Cancel and the escape key wait for it. A rejection keeps the AlertDialog open so the user can try again. The `#cancel` and `#confirm` slots receive the `state` of their button, with `pending` and the `error` of the last rejection.

::component-example
---
collapse: true
name: 'alert-dialog-action-example'
---
::

::note
Set `pending-announcement` to what screen readers hear once the action has been running for a second.
::

### Confirm from anywhere

Use `createConfirm()` to ask a question from an event handler and await the answer. Pass its `controller` to an AlertDialog, then call it with the data the slots read from `state.payload`. It resolves `true` when the confirm button closes the AlertDialog, and `false` for any other answer.

::component-example
---
collapse: true
name: 'alert-dialog-confirm-example'
---
::

::tip
Calls wait their turn: a second question appears once the first one has an answer. To withdraw a question nobody needs answered anymore, pass a signal with `confirm(payload, { signal })`. It resolves `false` when the signal aborts, and closes the AlertDialog or takes the question out of the queue.
::

::warning
Render the AlertDialog before calling `confirm`. A call made while no AlertDialog uses its `controller` never resolves, and the calls after it wait behind it.
::

::note
Every AlertDialog also exposes its `controller` through a template ref. `controller.open({ payload })` returns a promise that resolves once it closes, with the `reason` and the `returnValue`. You can also pass your own controller, made with `createAlertDialogController()`, to the `controller` prop.
::

### Nested alert dialogs

An AlertDialog opened inside another one joins its stack. The escape key closes the topmost one.

::component-example
---
collapse: true
name: 'alert-dialog-nested-example'
---
::

### With keyboard shortcut

Give the `trigger` a `shortcut` to open the AlertDialog from the keyboard.

::component-example
---
name: 'alert-dialog-shortcut-example'
---
::

### With body slot

Use the `#body` slot to add content between the question and the answers.

::component-example
---
collapse: true
name: 'alert-dialog-body-slot-example'
---
::

## Parts

The AlertDialog renders its header, footer and answers for you. To arrange the DOM yourself, import its parts from `@nuxt/ui/alert-dialog`. Each one comes with the classes of the AlertDialog theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/alert-dialog) of the same name.

```vue
<script setup lang="ts">
import { AlertDialog, AlertDialogTrigger, AlertDialogBackdrop, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogConfirm } from '@nuxt/ui/alert-dialog'
</script>

<template>
  <AlertDialog size="sm">
    <AlertDialogTrigger label="Delete project" color="error" variant="subtle" />

    <AlertDialogBackdrop />

    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Delete this project?</AlertDialogTitle>
        <AlertDialogDescription>This can't be undone.</AlertDialogDescription>
      </AlertDialogHeader>

      <AlertDialogFooter>
        <AlertDialogCancel />
        <AlertDialogConfirm label="Delete" color="error" />
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
```

| Part | Renders |
| ---- | ---- |
| `AlertDialog`{lang="ts-type"} | No element. Takes `size`, `transition`, `inline` and `ui`. |
| `AlertDialogTrigger`{lang="ts-type"} | A [Button](/docs/components/button), with its props. With a `#render` slot it binds to what you render. |
| `AlertDialogCancel`{lang="ts-type"}, `AlertDialogConfirm`{lang="ts-type"} | A [Button](/docs/components/button), with its props, labelled Cancel and Continue unless given a label. `AlertDialogConfirm` closes with the `value` `confirm`. Put Cancel first. Both have `data-slot="alert-dialog-close"`, like an element of the `#cancel` and `#confirm` slots, where the answers of the AlertDialog have `alert-dialog-cancel` and `alert-dialog-confirm`. |
| `AlertDialogTitle`{lang="ts-type"}, `AlertDialogDescription`{lang="ts-type"} | An `h2` and a `p`, or the element `as` names. |
| `AlertDialogBackdrop`{lang="ts-type"}, `AlertDialogContent`{lang="ts-type"} | A `div`. |
| `AlertDialogHeader`{lang="ts-type"}, `AlertDialogWrapper`{lang="ts-type"}, `AlertDialogActions`{lang="ts-type"}, `AlertDialogBody`{lang="ts-type"}, `AlertDialogFooter`{lang="ts-type"} | A `div`. |
| `AlertDialogShortcut`{lang="ts-type"} | A `span` in an `AlertDialogTrigger` that shows the keys of its `shortcut`, like `⌘K`. It has no class. |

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
| `close-press`{lang="ts-type"} | The cancel or confirm button, or the `close` function of a slot, was used. |
| `action`{lang="ts-type"} | A button with an `onClick` was pressed and its `onClick` finished. A returned Promise has to resolve. |
| `escape-key`{lang="ts-type"} | The escape key. |
| `parent-close`{lang="ts-type"} | The AlertDialog it is nested in closed. |
| `back`{lang="ts-type"} | The Android back button or gesture. |
| `shortcut`{lang="ts-type"} | The `shortcut` of the trigger. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `AlertDialogController`{lang="ts-type"}, with `open({ payload })`, `close({ returnValue })`, `setOpen()`, `toggle()`, `isOpen()`, `getPayload()` and `focus()` |

## Theme

:component-theme

## Changelog

:component-changelog
