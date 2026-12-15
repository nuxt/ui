<script setup lang="ts">
const items = ref(['English', 'French', 'German', 'Japanese', 'Portuguese', 'Spanish'])
const value = ref(['English', 'Japanese', 'Spanish'])
</script>

<template>
  <USelect
    v-model="value"
    :items="items"
    aria-label="Languages"
    multiple
    placeholder="Select languages"
    class="w-48"
  >
    <template #default="{ label, labels }">
      {{ labels.length > 2 ? `${labels[0]} +${labels.length - 1}` : label || 'Select languages' }}
    </template>
  </USelect>
</template>
