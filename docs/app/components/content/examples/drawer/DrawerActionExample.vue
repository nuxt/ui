<script setup lang="ts">
import { DrawerClose } from '@nuxt/ui/drawer'

const toast = useToast()

async function save() {
  await new Promise(resolve => setTimeout(resolve, 2000))

  toast.add({ title: 'Changes saved' })
}
</script>

<template>
  <UDrawer title="Edit profile" description="The Drawer stays open while your changes are saved." :ui="{ content: 'max-w-xl mx-auto', footer: 'justify-end' }">
    <UButton label="Open" color="neutral" variant="subtle" />

    <template #body>
      <Placeholder class="h-48" />
    </template>

    <template #footer>
      <DrawerClose label="Cancel" color="neutral" variant="outline" size="md" />
      <DrawerClose :action="save">
        <template #render="{ props, state }">
          <UButton label="Save" color="neutral" :loading="state.pending" v-bind="props" />
        </template>
      </DrawerClose>
    </template>
  </UDrawer>
</template>
