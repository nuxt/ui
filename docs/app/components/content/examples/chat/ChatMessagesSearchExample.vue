<script setup lang="ts">
import { isTextUIPart } from 'ai'
import { useChat } from '@ai-sdk/vue'
import { isPartStreaming } from '@nuxt/ui/utils/ai'
import { Markdown } from '@comark/vue'
import shiki from '@comark/vue/plugins/shiki'
import security from '@comark/vue/plugins/security'
import * as proseComponents from '@nuxt/ui/components/prose'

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
  <UDialog open title="Search" class="sm:max-w-3xl h-full sm:h-112">
    <template #content>
      <div v-if="ai" class="relative flex-1 flex flex-col min-h-0 min-w-0">
        <div class="overflow-y-auto flex-1 flex flex-col py-3 px-0.5 text-sm">
          <UChatMessages
            compact
            :messages="messages"
            :status="status"
            :user="{ side: 'start', variant: 'naked', avatar: { src: 'https://github.com/benjamincanac.png', size: '3xs', loading: 'lazy' as const }, ui: { text: 'leading-6' } }"
            :assistant="{ icon: 'i-lucide-bot', ui: { leadingIcon: 'size-4' } }"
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
          icon="i-lucide-search"
          variant="naked"
          :status="status"
          class="mx-1 mb-1 w-auto p-0 gap-0 rounded-md bg-tint"
          :ui="{ body: 'gap-0 [--ui-control-text-step:0px] [--ui-control-px:var(--ui-control-py-md)]', base: 'ps-(--ui-control-gap) pe-(--ui-control-px)' }"
          @submit="onSubmit"
          @close="onClose"
        />
      </div>

      <UCommand v-else v-model:query="query" :items="items" />
    </template>
  </UDialog>
</template>
