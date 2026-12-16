<script setup lang="ts">
const message = ref('')
const sent = ref<string[]>([])

function onSubmit(value: string) {
  if (!value.trim()) {
    return
  }
  sent.value.push(value)
  message.value = ''
}
</script>

<template>
  <div class="flex flex-col gap-2 w-80">
    <p v-for="(text, index) in sent" :key="index" class="text-sm text-muted">
      {{ text }}
    </p>

    <UTextarea
      v-model="message"
      submit-shortcut="enter"
      auto-resize
      :rows="1"
      placeholder="Write a message, Enter to send"
      aria-label="Message"
      @submit="onSubmit"
    />
  </div>
</template>
