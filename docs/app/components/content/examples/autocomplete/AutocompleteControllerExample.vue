<script setup lang="ts">
const items = ref(['Backlog', 'Todo', 'In Progress', 'Done'])
const value = ref('')
const closed = ref('')

const controller = createAutocompleteController()

async function openAndWait() {
  // Resolves once the suggestions close, with the reason
  const { reason } = await controller.open()

  closed.value = `Closed by ${reason}, text: ${controller.getValue()}`
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex flex-wrap items-center gap-2">
      <UButton label="Open and wait" color="neutral" variant="outline" @click="openAndWait" />
      <UButton label="Type &quot;do&quot;" color="neutral" variant="outline" @click="controller.setValue('do'); controller.focus()" />
      <UButton label="Clear" color="neutral" variant="outline" @click="controller.clear()" />
    </div>

    <UAutocomplete v-model="value" :controller="controller" :items="items" aria-label="Status" class="w-48" />

    <p v-if="closed" class="text-sm text-muted">
      {{ closed }}
    </p>
  </div>
</template>
