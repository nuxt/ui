<script setup lang="ts">
const items = ref(['Designer', 'Engineer', 'Engineering manager', 'Product manager', 'Researcher'])
const value = ref<string | null>(null)
</script>

<template>
  <UCombobox
    v-model="value"
    allow-custom-value
    :items="items"
    placeholder="Type any title"
    aria-label="Job title"
    class="w-56"
  >
    <template #empty="{ query }">
      Press Enter to use "{{ query }}".
    </template>
  </UCombobox>
</template>
