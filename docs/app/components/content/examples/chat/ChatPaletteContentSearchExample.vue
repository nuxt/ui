<script setup lang="ts">
import { isTextUIPart } from 'ai'
import { useChat } from '@ai-sdk/vue'
import { isPartStreaming } from '@nuxt/ui/utils/ai'
import { Markdown } from '@comark/vue'
import shiki from '@comark/vue/plugins/shiki'
import security from '@comark/vue/plugins/security'

const plugins = [shiki(), security({ blockedTags: ['script', 'style', 'iframe', 'object', 'embed', 'form'] })]

const input = ref('')

const { messages, status, sendMessage, regenerate } = useChat()

// The label holds the query, so the search always keeps it
const items = computed(() => [{
  type: 'group' as const,
  items: [{
    value: 'ask-ai',
    label: query.value ? `Ask AI for “${query.value}”` : 'Ask AI',
    icon: 'i-lucide-bot',
    onSelect: (e: any) => {
      e.preventDefault()

      ai.value = true

      if (query.value) {
        messages.value = [...messages.value, {
          id: '1',
          role: 'user',
          parts: [{ type: 'text', text: query.value }]
        }]

        regenerate()
      }
    }
  }]
}])

const ai = ref(false)
const query = ref('')

function onSubmit() {
  if (!input.value.trim()) return

  sendMessage({ text: input.value })

  input.value = ''
}

function onClose(e: Event) {
  e.preventDefault()

  ai.value = false
}
</script>

<template>
  <UContentSearch v-model:query="query" open :items="items">
    <template v-if="ai" #content>
      <UChatPalette>
        <UChatMessages
          :messages="messages"
          :status="status"
          :user="{ side: 'start', variant: 'naked', avatar: { src: 'https://github.com/benjamincanac.png', loading: 'lazy' as const }, ui: { text: 'leading-6' } }"
          :assistant="{ icon: 'i-lucide-bot' }"
        >
          <template #part="{ part, message, streaming }">
            <Markdown
              v-if="isTextUIPart(part) && message.role === 'assistant'"
              :value="part.text"
              :streaming="isPartStreaming(part, streaming)"
              :plugins="plugins"
              class="[--ui-prose-flow:0.5rem] [--ui-prose-leading:1.5] [--ui-prose-scale-ratio:1.1] *:first:mt-0 *:last:mb-0"
            />
          </template>
        </UChatMessages>

        <template #prompt>
          <UChatPrompt
            v-model="input"
            icon="i-lucide-search"
            variant="naked"
            :status="status"
            @submit="onSubmit"
            @close="onClose"
          />
        </template>
      </UChatPalette>
    </template>
  </UContentSearch>
</template>
