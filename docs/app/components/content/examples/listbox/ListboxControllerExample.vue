<script setup lang="ts">
const controller = createListboxController<string, true>()
const items = ref(['Basil', 'Extra cheese', 'Mushroom', 'Olive', 'Onion', 'Pepper'])
</script>

<template>
  <div class="flex flex-col gap-2 w-56">
    <div class="flex flex-wrap gap-2">
      <UButton label="Select all" color="neutral" variant="outline" size="sm" @click="controller.selectAll()" />
      <UButton label="Clear" color="neutral" variant="outline" size="sm" @click="controller.clear()" />
      <UButton label="Focus" color="neutral" variant="outline" size="sm" @click="controller.focus()" />
    </div>

    <UListbox :controller="controller" :items="items" multiple aria-label="Toppings" />
  </div>
</template>
