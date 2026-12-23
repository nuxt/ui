<script setup lang="ts">
const items = ref(['Backlog', 'Todo', 'In Progress', 'Done'])
const value = ref<string | null>(null)
const closed = ref('')

const controller = createComboboxController<string>()

async function openAndWait() {
  // Resolves once the list closes, with the reason
  const { reason } = await controller.open()

  closed.value = `Closed by ${reason}, value: ${controller.getValue()}`
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex flex-wrap items-center gap-2">
      <UButton label="Open and wait" color="neutral" variant="outline" @click="openAndWait" />
      <UButton label="Choose Done" color="neutral" variant="outline" @click="controller.setValue('Done')" />
      <UButton label="Type &quot;to&quot;" color="neutral" variant="outline" @click="controller.setQuery('to'); controller.focus()" />
      <UButton label="Clear" color="neutral" variant="outline" @click="controller.clear()" />
    </div>

    <UCombobox v-model="value" :controller="controller" :items="items" aria-label="Status" class="w-48" />

    <p v-if="closed" class="text-sm text-muted">
      {{ closed }}
    </p>
  </div>
</template>
