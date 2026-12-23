<script setup lang="ts">
const open = ref(false)
const items = ref(['Backlog', 'Todo', 'In Progress', 'Done'])
const value = ref<string | null>('Backlog')

defineShortcuts({
  o: () => open.value = !open.value
})
</script>

<template>
  <UCombobox v-model="value" v-model:open="open" :items="items" aria-label="Status" />
</template>
