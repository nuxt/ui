<script setup lang="ts">
const controller = createSelectController<string>()
const items = ref(['Backlog', 'Todo', 'In Progress', 'Done'])
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <USelect :controller="controller" :items="items" aria-label="Status" placeholder="Select status" class="w-48" />

    <UButton label="Open" color="neutral" variant="outline" @click="controller.open()" />
    <UButton label="Set Done" color="neutral" variant="outline" @click="controller.setValue('Done')" />
    <UButton label="Clear" color="neutral" variant="outline" @click="controller.clear()" />
  </div>
</template>
