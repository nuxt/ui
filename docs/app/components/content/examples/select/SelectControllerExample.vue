<script setup lang="ts">
import { SelectTrigger } from '@nuxt/ui/select'

const controller = createSelectController<string>()
const items = ref(['Backlog', 'Todo', 'In Progress', 'Done'])
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <USelect :controller="controller" :items="items" aria-label="Status" placeholder="Select status" class="w-48" />

    <SelectTrigger :controller="controller">
      <template #render="{ props }">
        <UButton
          label="Change status"
          aria-label="Change status"
          icon="i-lucide-list-filter"
          color="neutral"
          variant="outline"
          v-bind="props"
        />
      </template>
    </SelectTrigger>

    <UButton label="Set Done" color="neutral" variant="outline" @click="controller.setValue('Done')" />
    <UButton label="Clear" color="neutral" variant="outline" @click="controller.clear()" />
  </div>
</template>
