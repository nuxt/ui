<script setup lang="ts">
const toggle = useTemplateRef('toggle')

defineShortcuts({
  'mod+b': () => toggle.value?.controller.toggle()
})
</script>

<template>
  <div class="flex items-center gap-2">
    <UToggle ref="toggle" icon="i-lucide-bold" aria-label="Toggle bold" />
    <UKbd value="mod" /> <UKbd value="b" />
  </div>
</template>
