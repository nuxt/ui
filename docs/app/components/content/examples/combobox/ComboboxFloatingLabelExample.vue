<script setup lang="ts">
const items = ref([
  'Backlog',
  'Todo',
  'In Progress',
  'Done'
])

const value = ref<string | null>(null)
</script>

<template>
  <UCombobox id="status" v-model="value" :items="items" placeholder="" :ui="{ input: 'peer' }">
    <label for="status" class="pointer-events-none absolute left-0 -top-2.5 text-strong text-xs font-medium px-1.5 transition-all peer-focus:-top-2.5 peer-focus:text-strong peer-focus:text-xs peer-focus:font-medium peer-placeholder-shown:text-sm peer-placeholder-shown:text-faint peer-placeholder-shown:top-1.5 peer-placeholder-shown:font-normal">
      <span class="inline-flex bg-default px-1">Status</span>
    </label>
  </UCombobox>
</template>
