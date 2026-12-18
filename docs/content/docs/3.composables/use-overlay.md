---
title: useOverlay
description: 'A composable to programmatically control overlays.'
---

## Usage

Use the auto-imported `useOverlay` composable to programmatically control [Dialog](/docs/components/dialog) and [Drawer](/docs/components/drawer) components.

::component-example
---
name: 'use-overlay-example'
---
::

- The same overlay state is shared across your entire application.
- `useOverlay` works outside a component setup too, like in a click handler, a store or a plugin. Its overlays render in the app Nuxt UI is installed on, and live as long as that app: an open overlay stays when the component that opened it unmounts.

::note
Await `overlay.open()` to get a value back from the overlay. This only works if the **overlay component emits a `close` event**. See the example below for details.
::

## API

`useOverlay()`{lang="ts-type"}

The `useOverlay` composable provides methods to manage overlays globally. Each created overlay returns an instance with its own methods.

### create()

`create(component: T, options?: OverlayOptions<ComponentProps<T>>): OverlayInstance<T>`{lang="ts-type"}

Create an overlay, and return a factory instance.

#### Parameters

::field-group

  ::field{name="component" type="T" required}
  The overlay component to render.
  ::

  ::field{name="options" type="OverlayOptions"}
  Configuration options for the overlay.

    ::collapsible

      ::field-group
        ::field{name="defaultOpen" type="boolean"}
        Open the overlay immediately after being created. Defaults to `false`.
        ::

        ::field{name="props" type="ComponentProps"}
        An optional object of props to pass to the rendered component.
        ::

        ::field{name="destroyOnClose" type="boolean"}
        Removes the overlay from memory when closed. Defaults to `false`.
        ::
      ::
    ::
  ::
::

### open()

`open(id: symbol, props?: ComponentProps<T>): OpenedOverlay<T>`{lang="ts-type"}

Open an overlay by its `id`.

#### Parameters

::field-group
  ::field{name="id" type="symbol" required}
  The identifier of the overlay.
  ::

  ::field{name="props" type="ComponentProps<T>"}
  An optional object of props to pass to the rendered component.
  ::
::

### close()

`close(id: symbol, value?: any): void`{lang="ts-type"}

Close an overlay by its `id`.

#### Parameters

::field-group
  ::field{name="id" type="symbol" required}
  The identifier of the overlay.
  ::

  ::field{name="value" type="any"}
  A value to resolve the overlay promise with.
  ::
::

### closeAll()

`closeAll(): void`{lang="ts-type"}

Close all open overlays.

### patch()

`patch(id: symbol, props: Partial<ComponentProps<T>>): void`{lang="ts-type"}

Update an overlay by its `id`.

#### Parameters

::field-group
  ::field{name="id" type="symbol" required}
  The identifier of the overlay.
  ::

  ::field{name="props" type="Partial<ComponentProps<T>>" required}
  An object of props to update on the rendered component.
  ::
::

### unmount()

`unmount(id: symbol): void`{lang="ts-type"}

Remove an overlay from the DOM by its `id`.

#### Parameters

::field-group
  ::field{name="id" type="symbol" required}
  The identifier of the overlay.
  ::
::

### isOpen()

`isOpen(id: symbol): boolean`{lang="ts-type"}

Check if an overlay is open using its `id`.

#### Parameters

::field-group
  ::field{name="id" type="symbol" required}
  The identifier of the overlay.
  ::
::

### overlays

`overlays: Overlay[]`{lang="ts-type"}

In-memory list of all overlays that were created.

## Instance API

These are the methods available on the instance returned by `create()`.

### open()

`open(props?: ComponentProps<T>): OpenedOverlay<T>`{lang="ts-type"}

Open the overlay. Returns an `OpenedOverlay`, a Promise that resolves with the value emitted by the `close` event. The same promise is also exposed as `result`, so `const { result } = modal.open()` works too.

#### Parameters

::field-group
  ::field{name="props" type="ComponentProps<T>"}
  An optional object of props to pass to the rendered component.
  ::
::

```vue
<script setup lang="ts">
import { LazyDialogExample } from '#components'

const overlay = useOverlay()

const modal = overlay.create(LazyDialogExample)

function openModal() {
  modal.open({
    title: 'Welcome'
  })
}
</script>
```

### close()

`close(value?: any): void`{lang="ts-type"}

Close the overlay.

#### Parameters

::field-group
  ::field{name="value" type="any"}
  A value to resolve the overlay promise with.
  ::
::

### patch()

`patch(props: Partial<ComponentProps<T>>): void`{lang="ts-type"}

Update the props of the overlay.

#### Parameters

::field-group
  ::field{name="props" type="Partial<ComponentProps<T>>" required}
  An object of props to update on the rendered component.
  ::
::

```vue
<script setup lang="ts">
import { LazyDialogExample } from '#components'

const overlay = useOverlay()

const modal = overlay.create(LazyDialogExample, {
  props: { title: 'Welcome' }
})

function openModal() {
  modal.open()
}

function updateModalTitle() {
  modal.patch({ title: 'Updated Title' })
}
</script>
```

## Examples

### With multiple overlays

This example demonstrates how to manage multiple overlays and pass data between them:

```vue
<script setup lang="ts">
import { ModalA, ModalB, DrawerA } from '#components'

const overlay = useOverlay()

// Create with default props
const modalA = overlay.create(ModalA, { props: { title: 'Welcome' } })
const modalB = overlay.create(ModalB)
const drawerA = overlay.create(DrawerA)

const openModalA = () => {
  // Open modalA, but override the title prop
  modalA.open({ title: 'Hello' })
}

const openModalB = async () => {
  // Open modalB, and wait for its result
  const input = await modalB.open()

  // Pass the result from modalB to the drawer, and open it
  drawerA.open({ input })
}
</script>

<template>
  <UButton label="Open Dialog" @click="openModalA" />
</template>
```

### Confirm dialog

This example demonstrates how to create a reusable confirm dialog pattern using a custom `useConfirmDialog` composable that wraps `useOverlay`. This approach enables opinionated dialogs tailored to specific business requirements and design preferences.

1. Create a `ConfirmDialog` component that emits a boolean value when closed:

```vue [components/ConfirmDialog.vue]
<script lang="ts" setup>
interface ConfirmDialogProps {
  title?: string
  description?: string
}

defineProps<ConfirmDialogProps>()

const emits = defineEmits<{
  close: [value: boolean]
}>()
</script>

<template>
  <UDialog
    :title="title"
    :description="description"
    :dismissible="false"
    :ui="{ footer: 'justify-end' }"
  >
    <template #footer>
      <UButton label="Cancel" color="neutral" variant="outline" @click="emits('close', false)" />
      <UButton label="Confirm" color="neutral" @click="emits('close', true)" />
    </template>
  </UDialog>
</template>
```

2. Create a `useConfirmDialog` composable that returns a Promise:

```ts [composables/useConfirmDialog.ts]
import { ConfirmDialog } from '#components'

export interface ConfirmDialogOptions {
  title: string
  description?: string
}

export const useConfirmDialog = () => {
  const overlay = useOverlay()

  return (options: ConfirmDialogOptions): Promise<boolean> => {
    const modal = overlay.create(ConfirmDialog, {
      destroyOnClose: true,
      props: options
    })

    return modal.open()
  }
}
```

3. Use the composable in your components:

```vue
<script setup lang="ts">
const confirm = useConfirmDialog()

const handleDelete = async () => {
  const confirmed = await confirm({
    title: 'Delete item',
    description: 'Are you sure you want to delete this item?'
  })

  if (confirmed) {
    console.log('Item deleted')
  }
}
</script>

<template>
  <UButton label="Delete item" @click="handleDelete" />
</template>
```

## Caveats

### Provide / Inject

When opening overlays programmatically (dialogs, drawers and so on), the overlay component can only access values provided on the app (`app.provide()`, plugins), not from a component. This is because `useOverlay` mounts its overlays itself, outside of the page.

As such, using `provide()` in pages or parent components isn't supported directly. To pass provided values to overlays, the recommended approach is to use props instead:

```vue
<script setup lang="ts">
import { LazyDialogExample } from '#components'

const overlay = useOverlay()

const providedValue = inject('valueProvidedInPage')

const modal = overlay.create(LazyDialogExample, {
  props: {
    providedValue
  }
})
</script>
```
