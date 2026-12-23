<script setup lang="ts">
import type { ChatMessage, ChatMessageProps } from '@nuxt/ui'

interface Message extends ChatMessage, Pick<ChatMessageProps, 'avatar'> {
  name: string
}

const messages: Message[] = [{
  id: '1',
  role: 'grace',
  name: 'Grace',
  avatar: { alt: 'Grace Hopper' },
  parts: [{ type: 'text', text: 'Can you review the release notes before noon?' }]
}, {
  id: '2',
  role: 'alan',
  name: 'Alan',
  avatar: { alt: 'Alan Turing' },
  parts: [{ type: 'text', text: 'I can take the migration section.' }]
}, {
  id: '3',
  role: 'user',
  name: 'You',
  parts: [{ type: 'text', text: 'Great, I will read the rest.' }]
}]
</script>

<template>
  <UChatMessages
    :messages="messages"
    :assistant="{ variant: 'outline' }"
    :should-scroll-to-bottom="false"
  >
    <template #content="{ message, parts }">
      <p v-if="message.role !== 'user'" class="text-xs font-medium text-muted">
        {{ message.name }}
      </p>

      <p v-for="(part, index) in parts" :key="index">
        {{ part.text }}
      </p>
    </template>
  </UChatMessages>
</template>
