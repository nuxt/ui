<script setup lang="ts">
const volume = useTemplateRef('volume')
</script>

<template>
  <div class="flex flex-col items-center gap-4 w-full">
    <div class="flex items-center gap-2">
      <UButton label="Mute" color="neutral" variant="outline" @click="volume?.controller.setValue(0)" />
      <UButton label="Louder" color="neutral" variant="outline" @click="volume?.controller.setValue(Number(volume?.controller.getValue()) + 10)" />
      <UButton label="Focus" color="neutral" variant="outline" @click="volume?.controller.focus()" />
    </div>

    <USlider ref="volume" :default-value="40" aria-label="Volume" />
  </div>
</template>
