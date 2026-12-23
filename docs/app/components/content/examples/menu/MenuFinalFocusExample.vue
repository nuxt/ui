<script setup lang="ts">
const input = useTemplateRef('input')
</script>

<template>
  <div class="flex items-center gap-3">
    <UMenu :items="['Rename', 'Duplicate']" :content="{ finalFocus: () => input?.inputRef }" :ui="{ content: 'w-48' }">
      <UButton label="Open" color="neutral" variant="outline" icon="i-lucide-menu" />
    </UMenu>

    <UInput ref="input" placeholder="Focus lands here" />
  </div>
</template>
