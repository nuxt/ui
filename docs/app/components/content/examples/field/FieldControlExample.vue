<script setup lang="ts">
import { FieldControl } from '@nuxt/ui/field'
</script>

<template>
  <UField label="Department" description="Where you'll work day to day." class="w-full max-w-sm">
    <FieldControl name="department">
      <template #render="{ props }">
        <select v-bind="props" class="w-full rounded-md bg-default px-2.5 py-1.5 text-sm ring ring-inset ring-strong outline-accent-focus focus-visible:outline-(length:--ui-focus-width) focus-visible:ring-accent">
          <option value="design">
            Design
          </option>
          <option value="engineering">
            Engineering
          </option>
          <option value="sales">
            Sales
          </option>
        </select>
      </template>
    </FieldControl>
  </UField>
</template>
