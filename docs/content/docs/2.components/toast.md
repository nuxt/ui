---
description: A succinct message to provide information or feedback to the user.
category: overlay
keywords:
  - notification
  - snackbar
  - flash message
links:
  - label: Toast
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/toast
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Toast.vue
---

## Usage

Use the [useToast](/docs/composables/use-toast) composable to display a toast in your application.

::component-example
---
collapse: true
prettier: true
name: 'toast-example'
---
::

::note
Add `<UToaster />` once in your `app.vue`: it renders the toasts of `useToast()`, stacked the way [UI SDK](https://ui-sdk.dev/docs/vue/components/toast#stacking) does it.
::

### Title

Pass a `title` field to the `toast.add` method to display a title.

::component-example
---
options:
  - name: 'title'
    label: 'title'
    default: 'Uh oh! Something went wrong.'
name: 'toast-title-example'
---
::

### Description

Pass a `description` field to the `toast.add` method to display a description.

::component-example
---
options:
  - name: 'title'
    label: 'title'
    default: 'Uh oh! Something went wrong.'
  - name: 'description'
    label: 'description'
    default: 'There was a problem with your request.'
name: 'toast-description-example'
---
::

### Icon

Pass an `icon` field to the `toast.add` method to display an [Icon](/docs/components/icon).

::component-example
---
options:
  - name: 'icon'
    label: 'icon'
    default: 'i-lucide-wifi'
name: 'toast-icon-example'
---
::

### Avatar

Pass an `avatar` field to the `toast.add` method to display an [Avatar](/docs/components/avatar).

::component-example
---
options:
  - name: 'avatar.src'
    alias: 'avatar'
    label: 'avatar.src'
    default:
      src: 'https://github.com/benjamincanac.png'
name: 'toast-avatar-example'
---
::

### Color

Pass a `color` field to the `toast.add` method to change the color of the Toast.

::component-example
---
options:
  - name: 'color'
    label: 'color'
    default: neutral
    items:
      - primary
      - secondary
      - success
      - info
      - warning
      - error
      - neutral
name: 'toast-color-example'
---
::

### Close

Pass a `close` field to customize or hide the close [Button](/docs/components/button) (with `false` value).

::component-example
---
name: 'toast-close-example'
---
::

Its `onClick` runs before the toast closes. A Promise it returns keeps the toast open and the button loading until it settles, and a rejection keeps it open.

### Close Icon

Pass a `closeIcon` field to customize the close button [Icon](/docs/components/icon). Defaults to `i-lucide-x`.

::component-example
---
options:
  - name: 'closeIcon'
    label: 'closeIcon'
    default: 'i-lucide-arrow-right'
name: 'toast-close-icon-example'
---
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

### Actions

Pass an `actions` field to add some [Button](/docs/components/button) actions to the Toast.

::component-example
---
options:
  - name: 'description'
    label: 'description'
    default: 'There was a problem with your request.'
name: 'toast-actions-example'
---
::

### Duration

Pass a `duration` field to the `toast.add` method to change how long the Toast remains visible (in milliseconds). Defaults to `5000`.

::tip
Set the `duration` field to `0` to keep the Toast open until it's manually closed.
::

::component-example
---
options:
  - name: 'duration'
    label: 'duration'
    default: 0
    items:
      - 0
      - 1000
      - 3000
      - 5000
name: 'toast-duration-example'
---
::

### Progress

A toast that closes on its own shows a bar that runs out with its timer, and pauses with it. Pass a `progress` field set to `false` to hide it, or set the `progress` prop of `UToaster` to `false` to hide it on every toast.

::component-example
---
options:
  - name: 'progress'
    label: 'progress'
    default: false
    items:
      - true
      - false
name: 'toast-progress-example'
---
::

::note{to="https://ui-sdk.dev/docs/vue/components/toast" target="_blank"}
The bar is UI SDK's `ToastProgress` part. An update to the toast takes it back to its start.
::

### Orientation

Pass an `orientation` field to the `toast.add` method to change the orientation of the Toast.

::component-example
---
options:
  - name: 'orientation'
    label: 'orientation'
    default: 'horizontal'
    items:
      - horizontal
      - vertical
name: 'toast-orientation-example'
---
::

### Type

Pass a `type` field, or use the `success`, `info`, `warning`, `error` and `loading` shortcuts of `useToast`. The type sets the color and the icon when the toast doesn't, and how it's announced: errors right away, the others after a pause. A loading toast stays until it's updated.

```ts
const toast = useToast()

toast.success('Changes saved')
toast.error('Upload failed', { description: 'The file is larger than 10 MB.' })
```

### Async action

An action whose `onClick` returns a promise keeps the toast open and the button loading until it settles. A rejection keeps the toast, so it can be retried.

### Link

Give an action a `to` to render it as a link. It keeps normal link behavior, including opening in a new tab.

### Dismissal

A toast can be swiped toward the side of its position, and toward the end it's aligned to unless it's centered. Escape on a focused toast and its close button dismiss it too. The `onDismiss` field says why, and `details.cancel()` keeps it open.

Set the `dismissible` field to `false` for a toast the user has to act on: swiping and the escape key no longer close it. Its close button, its actions, its timer and `toast.remove()` still do.

::component-example
---
name: 'toast-dismissible-example'
---
::

### Keyboard shortcut

F6 moves focus to the newest toast and back. Use the `shortcut` prop of `UToaster` to use another key, or `null` to turn it off. The region label names the key, and none when it is off.

::tip
`UToaster` passes its other attributes to each region. Set `container` to render the toasts into another element, like a shadow root or an iframe, and `debug` to log every change of the queue to the console in development.
::

## Examples

### Change global duration

Set the `duration` prop on `UToaster` to change how long every toast shows, in milliseconds. Set it to `0` to keep them open until they're manually closed. A toast with its own `duration` keeps it.

```vue [app.vue]
<template>
  <NuxtPage />

  <UToaster :duration="8000" />
</template>
```

### Change global position

Set the `position` prop on `UToaster` to change the position of the toasts. `start` and `end` follow the writing direction.

```vue [app.vue]
<template>
  <NuxtPage />

  <UToaster position="bottom-end" />
</template>
```

::component-example
---
prettier: true
name: 'toast-example'
---

#options
:toaster-position-example
::


### Position per toast

Pass a `position` to `useToast` for every toast it adds, or a `position` field to a single toast. Each position gets its own stack, so toasts can show in several places at once.

```vue
<script setup lang="ts">
const toast = useToast({ position: 'top-center' })

function save() {
  toast.add({ title: 'Saved' })
  toast.add({ title: 'Synced', position: 'bottom-start' })
}
</script>
```

### Change global max

Set the `max` prop on `UToaster` to change how many toasts show at once. The others wait, with their timers stopped, until there is room.

```vue [app.vue]
<template>
  <NuxtPage />

  <UToaster :max="3" />
</template>
```

::component-example
---
prettier: true
name: 'toast-example'
---

#options
:toaster-max-example
::


### Stacked toasts

Toasts are stacked by default. The stack shows the three most recent toasts, the older ones wait their turn. Set the `expand` prop to `true` on `UToaster` to display them all at once.

```vue [app.vue]
<template>
  <NuxtPage />

  <UToaster :expand="true" />
</template>
```

::tip
You can hover over the stacked toasts to expand them. This will also pause the timer of the toasts.
::

::component-example
---
prettier: true
name: 'toast-example'
---

#options
:toaster-expand-example
::

### Pause timers

Timers pause while the pointer rests on the toasts and while the window is inactive. Set the `pause-on-hover` or `pause-on-window-blur` prop to `false` on `UToaster` to let them run. Focus in the toasts and a hidden page always pause them.

```vue [app.vue]
<template>
  <NuxtPage />

  <UToaster :pause-on-hover="false" :pause-on-window-blur="false" />
</template>
```


### Update a toast

When calling `toast.add` with an `id` that is still showing, the toast is updated in place.

### With callback

Pass an `onDismiss` field to execute a callback when the toast is closing, with `details.reason` saying why: `timeout`, `close-press`, `swipe`, `escape-key`, `action` or `imperative`. Call `details.cancel()` to keep the toast open, then `toast.update()` to change it. A toast that has closed can't be updated.

::component-example
---
collapse: true
name: 'toast-callback-example'
---
::

### With promise :badge{label="4.13+" class="align-middle"}

Use `toast.promise` to display a loading toast that updates when the promise resolves or rejects.

::component-example
---
collapse: true
name: 'toast-promise-example'
---
::

### With HTML content

Use the [`h()` render function](https://vuejs.org/api/render-function.html#h) in the `title` or `description` fields to render HTML elements or Vue components with custom styling.

::component-example
---
collapse: true
name: 'toast-html-example'
---
::

## Parts

`UToaster` renders each toast for you. To arrange the DOM of a toast yourself, import the parts from `@nuxt/ui/toast`. Each one comes with the classes of the Toast theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/toast) of the same name.

`ToastRegion` is the region the toasts stack in, with the classes of the Toaster theme. It renders its default slot once per toast.

```vue
<script setup lang="ts">
import { ToastRegion, Toast, ToastIcon, ToastWrapper, ToastTitle, ToastDescription, ToastActions, ToastClose } from '@nuxt/ui/toast'
</script>

<template>
  <ToastRegion v-slot="{ toast }" aria-label="Notifications">
    <Toast color="success">
      <ToastIcon name="i-lucide-circle-check" />

      <ToastWrapper>
        <ToastTitle>{{ toast.title }}</ToastTitle>
        <ToastDescription>{{ toast.description }}</ToastDescription>

        <time class="mt-1 text-xs text-dimmed">Just now</time>
      </ToastWrapper>

      <ToastActions orientation="horizontal">
        <ToastClose />
      </ToastActions>
    </Toast>
  </ToastRegion>
</template>
```

| Part | Renders |
| ---- | ---- |
| `ToastRegion`{lang="ts-type"} | The region. Takes `side`, `ui`, `class` and the options of UI SDK's region. |
| `Toast`{lang="ts-type"} | A toast, placed in the stack. Takes the variants (`color`, `orientation`, `title`), `ui` and `class`. |
| `ToastTitle`{lang="ts-type"}, `ToastDescription`{lang="ts-type"} | The texts that name and describe the toast. |
| `ToastAction`{lang="ts-type"}, `ToastClose`{lang="ts-type"} | A [Button](/docs/components/button), with its props. Without a label, `ToastClose` is the close button of the toast. With a `#render` slot they bind to what you render. |
| `ToastWrapper`{lang="ts-type"}, `ToastActions`{lang="ts-type"} | A `div` of the theme, for layout. |
| `ToastIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |
| `ToastAvatar`{lang="ts-type"} | An [Avatar](/docs/components/avatar). |
| `ToastProgress`{lang="ts-type"} | The bar that runs out with the timer. Renders nothing on a toast that stays. |

::note
The module also exports `unstyled`, the same parts without a class.
::

`ToastRegion` shows the toasts of `useToast` by default. Use the auto-imported `createToaster()` to make a queue of your own, like for a panel or an editor, and pass it to a region with the `toaster` prop. Call it to show a toast, and put what your parts render in `data`.

::component-example
---
collapse: true
name: 'toast-create-toaster-example'
---
::

It's [UI SDK's toaster](https://ui-sdk.dev/docs/vue/components/toast#update-and-dismiss), with `success`, `error`, `info`, `warning`, `loading`, `promise`, `update` and `dismiss`. Its `duration` is UI SDK's too: pass `Infinity` to keep a toast open, `0` only does that through `useToast` and `UToaster`.

## API

### Props

:component-props

### Slots

:component-slots

## Theme

:component-theme

## Changelog

:component-changelog
