<script setup lang="ts">
const open = ref(false)
const items = ref(['Backlog', 'Todo', 'In Progress', 'Done'])
const value = ref('')

defineShortcuts({
  o: () => open.value = !open.value
})
</script>

<template>
  <UAutocomplete v-model="value" v-model:open="open" :items="items" aria-label="Status" />
</template>
