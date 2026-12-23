<script setup lang="ts">
const message = useTemplateRef('message')
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Quick reply" color="neutral" variant="outline" @click="message?.controller.setValue('On my way!')" />
      <UButton label="Clear" color="neutral" variant="outline" @click="message?.controller.clear()" />
      <UButton label="Focus" color="neutral" variant="outline" @click="message?.controller.focus()" />
    </div>

    <UInput ref="message" placeholder="Message" aria-label="Message" />
  </div>
</template>
