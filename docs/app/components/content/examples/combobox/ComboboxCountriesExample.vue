<script setup lang="ts">
const { data: countries, status, execute } = await useLazyFetch('/api/countries.json', {
  key: 'api-countries-combobox',
  transform: (data: { name: string, code: string, emoji: string }[]) => {
    return data?.map(country => ({ label: country.name, value: country.code, emoji: country.emoji }))
  },
  immediate: false
})

function onOpen() {
  if (!countries.value?.length) {
    execute()
  }
}
</script>

<template>
  <UCombobox
    :items="countries"
    :loading="status === 'pending'"
    placeholder="Select country"
    aria-label="Country"
    class="w-48"
    @update:open="onOpen"
  >
    <template #leading="{ item, ui }">
      <span v-if="item" class="size-(--ui-control-icon-size) text-center">
        {{ item.emoji }}
      </span>
      <UIcon v-else name="i-lucide-earth" :class="ui.leadingIcon()" />
    </template>
    <template #item-leading="{ item }">
      <span class="size-(--ui-control-icon-size) text-center">
        {{ item.emoji }}
      </span>
    </template>
  </UCombobox>
</template>
