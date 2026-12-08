<script setup lang="ts">
const toggle = useTemplateRef('toggle')

defineShortcuts({
  meta_b: () => toggle.value?.controller.toggle()
})
</script>

<template>
  <div class="flex items-center gap-2">
    <UToggle ref="toggle" icon="i-lucide-bold" aria-label="Toggle bold" />
    <UKbd value="meta" /> <UKbd value="b" />
  </div>
</template>
