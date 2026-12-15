<script setup lang="ts">
import { TextareaGroup, Textarea, TextareaTrailing } from '@nuxt/ui/textarea'

const message = ref('')
</script>

<template>
  <TextareaGroup trailing class="w-80">
    <Textarea v-model:value="message" placeholder="Write a message..." aria-label="Message" :rows="3" />

    <TextareaTrailing>
      <UButton
        icon="i-lucide-send"
        color="neutral"
        variant="ghost"
        size="sm"
        aria-label="Send"
        :disabled="!message"
      />
    </TextareaTrailing>
  </TextareaGroup>
</template>
