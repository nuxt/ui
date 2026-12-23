<script setup lang="ts">
import { DialogClose } from '@nuxt/ui/dialog'

const toast = useToast()

async function save() {
  await new Promise(resolve => setTimeout(resolve, 2000))

  toast.add({ title: 'Changes saved' })
}
</script>

<template>
  <UDialog title="Edit profile" description="The Dialog stays open while your changes are saved." :ui="{ footer: 'justify-end' }">
    <UButton label="Open" color="neutral" variant="subtle" />

    <template #body>
      <Placeholder class="h-48" />
    </template>

    <template #footer>
      <DialogClose label="Cancel" color="neutral" variant="outline" size="md" />
      <DialogClose :action="save">
        <template #render="{ props, state }">
          <UButton label="Save" color="neutral" :loading="state.pending" v-bind="props" />
        </template>
      </DialogClose>
    </template>
  </UDialog>
</template>
