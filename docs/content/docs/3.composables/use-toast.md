---
title: useToast
description: 'A composable to display toast notifications in your app.'
---

## Usage

Use the auto-imported `useToast` composable to display [Toast](/docs/components/toast) notifications.

::component-example
---
name: 'use-toast-example'
---
::

- Toasts live in [UI SDK](https://ui-sdk.dev/docs/vue/components/toast) toast queues of their own, one per position, and `<UToaster />` renders them. Add it once in your `app.vue`.
- `useToast` works anywhere in your app, inside or outside of components. On the server, each request keeps its own toasts.
- Three toasts show at a time by default, the others wait with their timers stopped. Change it with the `max` prop of `UToaster`.
- Timers pause while the pointer or focus is in the toasts, and while the page is hidden or its window inactive. The `pause-on-hover` and `pause-on-window-blur` props of `UToaster` let them run under the pointer or while the window is inactive. F6 moves focus to the newest toast and back.
- Pass a `position` to `useToast({ position })` for every toast it adds, or to a single toast.

::tip{to="/docs/components/toast"}
Learn how to customize the appearance and behavior of toasts in the **Toast** component documentation.
::

## API

`useToast()`{lang="ts-type"}

The `useToast` composable provides methods to manage toast notifications globally.

### add()

`add(toast: Partial<Toast>): Toast`{lang="ts-type"}

Adds a new toast notification.

#### Parameters

::field-group

  ::field{name="toast" type="Partial<Toast>" required}
  A partial `Toast` object with the following properties:

    ::collapsible

      ::field-group
        ::field{name="id" type="string | number"}
        A unique identifier for the toast. If not provided, a unique id is generated. Reusing an existing id merges into that toast instead of adding a new one.
        ::

        ::field{name="title" type="string | VNode | (() => VNode)"}
        The title displayed in the toast.
        ::

        ::field{name="description" type="string | VNode | (() => VNode)"}
        The description displayed in the toast.
        ::

        ::field{name="icon" type="string"}
        The icon displayed in the toast.
        ::

        ::field{name="avatar" type="AvatarProps"}
        The avatar displayed in the toast. See [Avatar](/docs/components/avatar#props).
        ::

        ::field{name="color" type="string"}
        The color of the toast. Defaults to `primary`.
        ::

        ::field{name="orientation" type="'horizontal' | 'vertical'"}
        The orientation between the content and the actions. Defaults to `vertical`.
        ::

        ::field{name="close" type="boolean | Omit<ButtonProps, LinkPropsKeys>"}
        Customize or hide the close button (with `false` value). Defaults to `true`.
        ::

        ::field{name="closeIcon" type="string"}
        The icon displayed in the close button.
        ::

        ::field{name="actions" type="ButtonProps[]"}
        The actions displayed in the toast. See [Button](/docs/components/button#props).
        ::

        ::field{name="duration" type="number"}
        The duration in milliseconds before the toast auto-closes. Defaults to `5000`. Set to `0` to keep the toast open until it's manually closed. Can also be set for every toast with the `duration` prop of `UToaster`.
        ::

        ::field{name="data" type="unknown"}
        Anything else the toast needs, like the initials of an avatar, for your own rendering with the [parts](/docs/components/toast#parts). `UToaster` doesn't render it. In `toasts`, it's under `data.data`.
        ::

        ::field{name="onClick" type="(toast: Toast) => void"}
        A callback function invoked when the toast is clicked.
        ::

        ::field{name="'onUpdate:open'" type="(open: boolean) => void"}
        A callback function invoked when the toast open state changes. Useful to perform an action when the toast closes (expired or dismissed).
        ::

        ::field{name="onDismiss" type="(details: ToastDismissDetails) => void"}
        A callback invoked when the toast closes, with why in `details.reason` (`timeout`, `close-press`, `action`, `swipe`, `escape-key`, `imperative`). Calling `details.cancel()` keeps it open.
        ::

        ::field{name="type" type="'default' | 'success' | 'info' | 'warning' | 'error' | 'loading'"}
        What the toast is about. Sets `data-type`, and the color and icon when they aren't given. A `loading` toast stays until it's updated. Errors are announced right away.
        ::

        ::field{name="priority" type="'assertive' | 'polite'"}
        How screen readers announce the toast: `assertive` interrupts, `polite` waits for a pause.
        ::

        ::field{name="dismissible" type="boolean"}
        Whether swiping and the escape key close the toast. Defaults to `true`. Its close button, its actions, its timer and `remove()` still close it.
        ::

        ::field{name="position" type="'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end'"}
        Where the toast shows. Defaults to the `position` given to `useToast`, then to the one of `UToaster`.
        ::
      ::
    ::
  ::
::

**Returns:** The complete `Toast` object that was added.

```vue
<script setup lang="ts">
const toast = useToast()

function showToast() {
  toast.add({
    title: 'Success',
    description: 'Your action was completed successfully.',
    color: 'success'
  })
}
</script>
```

### success(), info(), warning(), error(), loading()

`success(title: string, toast?: Partial<Toast>): Toast`{lang="ts-type"}

Shortcuts that add a toast with its `type` set, like `toast.success('Saved')`.

### update()

`update(id: string | number, toast: Omit<Partial<Toast>, 'id' | 'position'>): boolean`{lang="ts-type"}

Updates an existing toast notification.

#### Parameters

::field-group
  ::field{name="id" type="string | number" required}
  The unique identifier of the toast to update.
  ::

  ::field{name="toast" type="Omit<Partial<Toast>, 'id' | 'position'>" required}
  A partial `Toast` object with the properties to update. The `id` and the `position` cannot be changed. The fields you leave out, `type` and `duration` included, keep their value.
  ::
::

**Returns:** Whether the toast was still showing. A toast the user closed returns `false`, so a running task can stop updating it.

```vue
<script setup lang="ts">
const toast = useToast()

function updateToast(id: string | number) {
  toast.update(id, {
    title: 'Updated Toast',
    description: 'This toast has been updated.'
  })
}
</script>
```

### promise() :badge{label="4.13+" class="align-middle"}

`promise<T>(promise: Promise<T> | (() => Promise<T>), options: ToastPromiseOptions<T>): Promise<T>`{lang="ts-type"}

Displays a loading toast while the promise is pending, then updates it when the promise settles.

#### Parameters

::field-group
  ::field{name="promise" type="Promise<T> | (() => Promise<T>)" required}
  The promise to track, or a function that returns it. The function is called right away.
  ::

  ::field{name="options" type="ToastPromiseOptions<T>" required}
  The toast to display for each state. Each state is a partial `Toast` object or a string used as the title.

    ::collapsible

      ::field-group
        ::field{name="loading" type="string | Partial<Toast>"}
        The toast displayed while the promise is pending. It shows the `loading` icon from the app config and stays open until the promise settles.
        ::

        ::field{name="success" type="string | Partial<Toast> | ((data: T) => string | Partial<Toast>)"}
        The toast displayed when the promise resolves. Pass a function to use the resolved value. The toast closes when omitted.
        ::

        ::field{name="error" type="string | Partial<Toast> | ((error: unknown) => string | Partial<Toast>)"}
        The toast displayed when the promise rejects. Pass a function to use the error. The toast closes when omitted.
        ::
      ::
    ::
  ::
::

**Returns:** The promise passed in, or the one the function returned, so you can await its result.

```vue
<script setup lang="ts">
const toast = useToast()

async function save() {
  await toast.promise($fetch('/api/save', { method: 'POST' }), {
    loading: 'Saving...',
    success: { title: 'Saved', color: 'success' },
    error: (error: any) => ({ title: error.message, color: 'error' })
  })
}
</script>
```

### remove()

`remove(id: string | number): void`{lang="ts-type"}

Removes a toast notification.

#### Parameters

::field-group
  ::field{name="id" type="string | number" required}
  The unique identifier of the toast to remove.
  ::
::

```vue
<script setup lang="ts">
const toast = useToast()

function removeToast(id: string | number) {
  toast.remove(id)
}
</script>
```

### clear()

`clear(): void`{lang="ts-type"}

Removes all toast notifications.

```vue
<script setup lang="ts">
const toast = useToast()

function clearAllToasts() {
  toast.clear()
}
</script>
```

### toasts

`toasts: ShallowRef<ToastData[]>`{lang="ts-type"}

A reactive array of the toasts showing in every position, as UI SDK's queue holds them: the fields it knows at the top level, the rest of each toast in `data`.

```vue
<script setup lang="ts">
const { toasts } = useToast()
</script>

<template>
  <div>
    <pre>{{ toasts }}</pre>
  </div>
</template>
```
