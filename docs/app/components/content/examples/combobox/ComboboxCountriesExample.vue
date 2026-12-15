<script setup lang="ts">
const { state: countries, reload } = useAsyncOptions(async (_query, { signal }) => {
  const response = await fetch('/api/countries.json', { signal })
  const data: { name: string, code: string, emoji: string }[] = await response.json()

  return data.map(country => ({ label: country.name, value: country.code, emoji: country.emoji }))
})

function onOpen(open: boolean) {
  if (open && !countries.value.items.length) {
    reload()
  }
}
</script>

<template>
  <UCombobox
    :items="countries.items"
    :loading="countries.status === 'loading'"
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
