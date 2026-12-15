<script setup lang="ts">
import { Select, SelectTrigger, SelectValue, SelectTrailing, SelectTrailingIcon, SelectContent, SelectList, SelectGroup, SelectGroupLabel, SelectSelectAll, SelectSelectAllIndicator, SelectSeparator, SelectItem, SelectItemWrapper, SelectItemText, SelectItemIndicator } from '@nuxt/ui/select'

const groups = [
  { label: 'Americas', items: ['Brazil', 'Canada', 'Mexico'] },
  { label: 'Europe', items: ['France', 'Germany', 'Spain'] }
]
const items = groups.map(group => ({ type: 'group' as const, ...group }))

const value = ref(['Canada'])
</script>

<template>
  <Select
    v-model:value="value"
    :items="items"
    multiple
    trailing
    placeholder="Select countries"
    class="w-56"
  >
    <SelectTrigger aria-label="Countries">
      <SelectValue :max-labels="2" :get-more-label="(count: number) => `${count} more`" />

      <SelectTrailing>
        <SelectTrailingIcon name="i-lucide-chevron-down" />
      </SelectTrailing>
    </SelectTrigger>

    <SelectContent>
      <SelectList>
        <template v-for="(group, index) in groups" :key="group.label">
          <SelectSeparator v-if="index > 0" />

          <SelectGroup>
            <SelectGroupLabel>{{ group.label }}</SelectGroupLabel>

            <SelectSelectAll v-slot="{ state }">
              All of {{ group.label }}

              <SelectSelectAllIndicator>
                <UIcon v-if="state.checked || state.indeterminate" :name="state.checked ? 'i-lucide-check' : 'i-lucide-minus'" />
              </SelectSelectAllIndicator>
            </SelectSelectAll>

            <SelectItem v-for="item in group.items" :key="item" :value="item" :label="item">
              <SelectItemWrapper>
                <SelectItemText />
              </SelectItemWrapper>

              <SelectItemIndicator>
                <UIcon name="i-lucide-check" />
              </SelectItemIndicator>
            </SelectItem>
          </SelectGroup>
        </template>
      </SelectList>
    </SelectContent>
  </Select>
</template>
