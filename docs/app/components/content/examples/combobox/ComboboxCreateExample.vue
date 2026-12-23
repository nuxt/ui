<script setup lang="ts">
const items = ref(['Bug', 'Feature', 'Documentation'])
const value = ref(['Bug'])

async function onCreate(label: string) {
  // Save the label. The option is pending until the Promise settles
  await new Promise(resolve => setTimeout(resolve, 800))

  items.value.push(label)
  value.value.push(label)
}
</script>

<template>
  <UCombobox
    v-model="value"
    multiple
    create
    :items="items"
    placeholder="Add or create a label"
    aria-label="Labels"
    class="w-72"
    @create="onCreate"
  />
</template>
