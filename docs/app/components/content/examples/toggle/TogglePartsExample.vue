<script setup lang="ts">
import { ToggleGroup, Toggle, ToggleIcon } from '@nuxt/ui/toggle'
</script>

<template>
  <ToggleGroup :default-value="['start']" aria-label="Text alignment">
    <Toggle value="start" square aria-label="Align start">
      <ToggleIcon mirror>
        <UIcon name="i-lucide-align-left" />
      </ToggleIcon>
    </Toggle>
    <Toggle value="center" icon="i-lucide-align-center" aria-label="Align center" />
    <Toggle value="end" square aria-label="Align end">
      <ToggleIcon mirror>
        <UIcon name="i-lucide-align-right" />
      </ToggleIcon>
    </Toggle>
  </ToggleGroup>
</template>
