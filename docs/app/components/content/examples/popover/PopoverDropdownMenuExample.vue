<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

type Filter = 'Status' | 'Country'

const filters = ref<Filter[]>([])
const openFilters = reactive<Partial<Record<Filter, boolean>>>({})
let pendingFilter: Filter | undefined

const items: DropdownMenuItem[] = (['Status', 'Country'] as const).map(filter => ({
  label: filter,
  onSelect: () => {
    pendingFilter = filter
  }
}))

function onCloseAutoFocus(event: Event) {
  if (!pendingFilter) return

  // Move focus to the filter editor instead of back to the menu trigger.
  event.preventDefault()

  const filter = pendingFilter
  pendingFilter = undefined
  if (!filters.value.includes(filter)) {
    filters.value.push(filter)
  }
  openFilters[filter] = true
}
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <UPopover
      v-for="filter in filters"
      :key="filter"
      v-model:open="openFilters[filter]"
    >
      <UButton :label="filter" color="neutral" variant="subtle" />

      <template #content>
        <div class="p-4">
          <UInput :aria-label="`Filter by ${filter}`" placeholder="Filter value" />
        </div>
      </template>
    </UPopover>

    <UDropdownMenu :items="items" :content="{ onCloseAutoFocus }">
      <UButton label="Add filter" />
    </UDropdownMenu>
  </div>
</template>
