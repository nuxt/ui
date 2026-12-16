# Overlays

Patterns for dialogs, alert dialogs, drawers, and the command palette.

Overlays render in the browser's top layer: no portal, no provider and no `z-index`. Put the trigger in the default slot, or control them with `v-model:open`.

## Confirmation dialog

`UAlertDialog` asks a question and answers with a Cancel and a confirm button. A Promise returned by `onClick` keeps it open, with a loading button, until it resolves.

```vue
<script setup lang="ts">
async function deleteItem() {
  await $fetch('/api/items/1', { method: 'DELETE' })
}
</script>

<template>
  <UAlertDialog
    title="Delete item"
    description="This action cannot be undone. Are you sure?"
    :confirm="{ label: 'Delete', color: 'error', onClick: deleteItem }"
  >
    <UButton label="Delete" color="error" variant="soft" />
  </UAlertDialog>
</template>
```

## Programmatic confirmation (useOverlay)

Reusable pattern — no template state needed at the call site. The overlay mounts itself, there is nothing to add to the app.

```vue [components/ConfirmDialog.vue]
<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()

const emit = defineEmits<{
  close: [confirmed: boolean]
}>()
</script>

<template>
  <UDialog :close="{ onClick: () => emit('close', false) }" :title="title" :description="description">
    <template #footer>
      <UButton label="Cancel" color="neutral" variant="outline" @click="emit('close', false)" />
      <UButton label="Confirm" color="error" @click="emit('close', true)" />
    </template>
  </UDialog>
</template>
```

```ts
// Usage anywhere
const overlay = useOverlay()
const confirm = overlay.create(ConfirmDialog)

async function deleteItem(item) {
  const instance = confirm.open({
    title: 'Delete item',
    description: `Are you sure you want to delete "${item.name}"?`
  })

  if (await instance) {
    // user confirmed
  }
}
```

## Form in a side drawer

```vue
<script setup lang="ts">
import * as z from 'zod'

const isOpen = ref(false)

const schema = z.object({
  name: z.string().min(1),
  email: z.email()
})

type Schema = z.output<typeof schema>
const state = reactive<Partial<Schema>>({})

function onSave() {
  // save user
  isOpen.value = false
}
</script>

<template>
  <UDrawer
    v-model:open="isOpen"
    title="Add user"
    description="Fill in the details below."
    side="end"
    :inset="false"
    size="sm"
    close
  >
    <UButton label="Add user" />

    <template #body>
      <UForm id="user-form" :schema="schema" :state="state" class="space-y-4" @submit="onSave">
        <UField name="name" label="Name">
          <UInput v-model="state.name" />
        </UField>
        <UField name="email" label="Email">
          <UInput v-model="state.email" type="email" />
        </UField>
      </UForm>
    </template>

    <template #footer="{ close }">
      <UButton label="Cancel" color="neutral" variant="outline" @click="close" />
      <UButton type="submit" form="user-form" label="Save" />
    </template>
  </UDrawer>
</template>
```

## Command palette

In a dashboard, use `UDashboardSearch`: it wraps `UCommand` in a dialog and opens with `Cmd+K`. Otherwise put `UCommand` in the `#content` slot of a `UDialog`. Items are flat, with `{ type: 'group' }` entries. An item `shortcut` runs while the list is in the page.

```vue
<script setup lang="ts">
const isOpen = ref(false)

defineShortcuts({
  'mod+k': () => { isOpen.value = true }
})

const items = [{
  type: 'group' as const,
  label: 'Actions',
  items: [
    { label: 'New file', icon: 'i-lucide-file-plus', shortcut: 'mod+n', onSelect: () => newFile() },
    { label: 'New folder', icon: 'i-lucide-folder-plus', onSelect: () => newFolder() }
  ]
}, {
  type: 'group' as const,
  label: 'Navigation',
  items: [
    { label: 'Dashboard', icon: 'i-lucide-house', to: '/dashboard' },
    { label: 'Settings', icon: 'i-lucide-settings', to: '/settings' }
  ]
}]
</script>

<template>
  <UDialog v-model:open="isOpen">
    <UButton label="Search..." icon="i-lucide-search" color="neutral" variant="outline" />

    <template #content>
      <UCommand :items="items" close class="h-80" @update:open="isOpen = $event" />
    </template>
  </UDialog>
</template>
```

## Drawer (bottom sheet)

`UDrawer` slides in from the bottom by default, and can be swiped to dismiss.

```vue
<template>
  <UDrawer title="Options">
    <UButton label="Options" />

    <template #body>
      <div class="space-y-2">
        <UButton label="Share" icon="i-lucide-share" block variant="ghost" />
        <UButton label="Export" icon="i-lucide-download" block variant="ghost" />
        <USeparator />
        <UButton label="Delete" icon="i-lucide-trash" block variant="ghost" color="error" />
      </div>
    </template>
  </UDrawer>
</template>
```
