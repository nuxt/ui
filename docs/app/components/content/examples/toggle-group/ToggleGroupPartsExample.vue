<script setup lang="ts">
import { ToggleGroup, Toggle } from '@nuxt/ui/toggle'

const marks = ref(['bold'])
</script>

<template>
  <ToggleGroup v-model:value="marks" multiple aria-label="Text formatting">
    <UTooltip text="Bold">
      <Toggle value="bold" icon="i-lucide-bold" aria-label="Bold" />
    </UTooltip>
    <UTooltip text="Italic">
      <Toggle value="italic" icon="i-lucide-italic" aria-label="Italic" />
    </UTooltip>

    <USeparator orientation="vertical" class="h-5 mx-1" />

    <UTooltip text="Clear formatting">
      <Toggle value="clear" icon="i-lucide-remove-formatting" aria-label="Clear formatting" />
    </UTooltip>
  </ToggleGroup>
</template>
