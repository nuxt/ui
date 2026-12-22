<script setup lang="ts">
import { isTextUIPart } from 'ai'
import type { UIMessage } from 'ai'
import { useChat } from '@ai-sdk/vue'
import { isPartStreaming } from '@nuxt/ui/utils/ai'
import { Markdown } from '@comark/vue'
import shiki from '@comark/vue/plugins/shiki'
import security from '@comark/vue/plugins/security'
import * as proseComponents from '@nuxt/ui/components/prose'

const plugins = [shiki(), security({ blockedTags: ['script', 'style', 'iframe', 'object', 'embed', 'form'] })]

const initialMessages: UIMessage[] = [{
  id: '1',
  role: 'user',
  parts: [{ type: 'text', text: 'What is Nuxt UI?' }]
}, {
  id: '2',
  role: 'assistant',
  parts: [{ type: 'text', text: 'Nuxt UI is a Vue component library built on Reka UI, Tailwind CSS, and Tailwind Variants. It provides 125+ accessible components for building modern web apps.' }]
}]
const input = ref('')

const { messages, status, sendMessage } = useChat({
  messages: initialMessages
})

function onSubmit() {
  if (!input.value.trim()) return

  sendMessage({ text: input.value })

  input.value = ''
}
</script>

<template>
  <UModal open :ui="{ content: 'sm:max-w-3xl sm:h-112' }">
    <template #content>
      <div class="relative flex-1 flex flex-col min-h-0 min-w-0">
        <div class="overflow-y-auto flex-1 flex flex-col py-3">
          <UChatMessages
            compact
            :messages="messages"
            :status="status"
            :user="{ side: 'start', variant: 'naked', avatar: { src: 'https://github.com/benjamincanac.png', loading: 'lazy' as const }, ui: { text: 'leading-6' } }"
            :assistant="{ icon: 'i-lucide-bot' }"
          >
            <template #part="{ part, message, streaming }">
              <Markdown
                v-if="isTextUIPart(part) && message.role === 'assistant'"
                :value="part.text"
                :components="proseComponents"
                :streaming="isPartStreaming(part, streaming)"
                :plugins="plugins"
                class="[--ui-prose-flow:0.5rem] [--ui-prose-leading:1.5] [--ui-prose-scale-ratio:1.1] *:first:mt-0 *:last:mb-0"
              />
            </template>
          </UChatMessages>
        </div>

        <UChatPrompt
          v-model="input"
          class="px-0 rounded-t-none border-t border-default"
          icon="i-lucide-search"
          variant="naked"
          :status="status"
          @submit="onSubmit"
        />
      </div>
    </template>
  </UModal>
</template>
