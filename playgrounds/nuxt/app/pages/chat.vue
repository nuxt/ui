<script setup lang="ts">
import { isReasoningUIPart, isTextUIPart, isToolUIPart, getToolName, lastAssistantMessageIsCompleteWithApprovalResponses } from 'ai'
import { useChat } from '@ai-sdk/vue'
import { isPartStreaming, isToolStreaming, isToolApprovalPending, toFileUIParts } from '@nuxt/ui/utils/ai'
import { Markdown } from '@comark/vue'
import shiki from '@comark/vue/plugins/shiki'
import * as proseComponents from '@nuxt/ui/components/prose'

const toast = useToast()

const input = ref('')
const files = ref<File[]>([])

const {
  messages,
  status,
  sendMessage,
  regenerate,
  stop,
  addToolApprovalResponse,
  experimental_queuedMessages,
  experimental_removeQueuedMessage,
  experimental_sendQueuedMessageNow
} = useChat({
  // Messages sent while a response is in progress wait in `experimental_queuedMessages`
  experimental_queue: true,
  sendAutomaticallyWhen: lastAssistantMessageIsCompleteWithApprovalResponses,
  onError(error) {
    let message = error.message
    try {
      if (typeof message === 'string' && message[0] === '{') {
        message = JSON.parse(message).message || message
      }
    } catch { /* keep original */ }

    toast.add({
      description: message,
      icon: 'i-lucide-alert-circle',
      color: 'error',
      duration: 0
    })
  }
})

// Reading the files is async, each message waits for the one before it to keep the order
let reading = Promise.resolve()
// Clearing the chat drops the messages whose files are still read
let generation = 0

function onSubmit() {
  const text = input.value
  const submitted = files.value
  const current = generation
  input.value = ''
  files.value = []

  reading = reading.then(async () => {
    if (current !== generation) return

    const parts = await toFileUIParts(submitted)
    if (current !== generation) return

    // An empty text part is rejected by some providers, send the files alone
    sendMessage(text.trim() ? { text, files: parts } : { files: parts })
  }).catch((error) => {
    toast.add({ description: (error as Error).message, icon: 'i-lucide-alert-circle', color: 'error' })
  })
}

function clearMessages() {
  if (status.value === 'streaming' || status.value === 'submitted') {
    stop()
  }
  generation++
  for (const message of experimental_queuedMessages.value) {
    experimental_removeQueuedMessage(message.id)
  }
  messages.value = []
}

function getEmailToolText(state: string): string {
  if (isToolApprovalPending({ state })) return 'Send this email?'
  if (state === 'output-available') return 'Email sent'
  if (state === 'output-denied') return 'Email cancelled'
  if (state === 'output-error') return 'Email failed'
  return 'Preparing email'
}

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

function getFaviconUrl(url: string): string {
  return `https://www.google.com/s2/favicons?sz=32&domain=${getDomain(url)}`
}

function generateMessages() {
  messages.value = [
    ...messages.value,
    {
      id: '1',
      parts: [{ type: 'text', text: 'Hello, how are you?' }],
      role: 'user'
    },
    {
      id: '2',
      parts: [{ type: 'text', text: 'Fine, and you ?' }],
      role: 'assistant'
    }
  ]
}
</script>

<template>
  <PlaygroundNavbar class="absolute top-0 inset-x-0 z-5 border-b-0 lg:pointer-events-none">
    <template #end>
      <UButton
        v-if="!messages.length"
        icon="i-lucide-messages-square"
        label="Generate messages"
        color="neutral"
        variant="ghost"
        class="pointer-events-auto"
        @click="generateMessages"
      />
      <UButton
        v-if="messages.length"
        icon="i-lucide-list-x"
        color="neutral"
        variant="ghost"
        class="pointer-events-auto"
        @click="clearMessages"
      />
    </template>
  </PlaygroundNavbar>

  <div class="flex-1 flex flex-col gap-4 sm:gap-6 max-w-xl w-full mx-auto min-h-0">
    <UChatMessages
      should-auto-scroll
      :messages="messages"
      :status="status"
      :assistant="{ actions: [{ label: 'Edit', icon: 'i-lucide-pencil', onClick: () => console.log('edit') }] }"
      :ui="{ footer: 'pt-4' }"
      :user="{ actions: [{ label: 'Edit', icon: 'i-lucide-pencil', onClick: () => console.log('edit') }], icon: 'i-lucide-user' }"
    >
      <template #files="{ parts }">
        <UChatAttachment
          v-for="(part, index) in parts"
          :key="index"
          :name="part.filename"
          :type="part.mediaType"
          :url="part.url"
        />
      </template>

      <template #part="{ part, message, streaming }">
        <UChatReasoning
          v-if="isReasoningUIPart(part)"
          :text="part.text"
          :streaming="isPartStreaming(part, streaming)"
          chevron="leading"
        >
          <Markdown
            :value="part.text"
            :components="proseComponents"
            :streaming="isPartStreaming(part, streaming)"
            :plugins="[shiki()]"
            class="*:first:mt-0 *:last:mb-0"
          />
        </UChatReasoning>

        <Markdown
          v-else-if="isTextUIPart(part) && message.role === 'assistant'"
          :value="part.text"
          :components="proseComponents"
          :streaming="isPartStreaming(part, streaming)"
          :plugins="[shiki()]"
          class="*:first:mt-0 *:last:mb-0"
        />

        <UChatTool
          v-else-if="isToolUIPart(part) && getToolName(part) === 'web_search'"
          :text="isToolStreaming(part, streaming) ? 'Searching the web...' : part.state === 'output-available' ? 'Searched the web' : part.state === 'output-error' ? 'Failed to search the web' : 'Stopped searching the web'"
          :suffix="(part.input as { query?: string })?.query"
          :streaming="isToolStreaming(part, streaming)"
          :error="part.state === 'output-error'"
          chevron="leading"
        >
          <div v-if="part.output && (part.output as any[]).length" class="p-1 border border-default rounded-md max-h-40 overflow-y-auto">
            <a
              v-for="source in (part.output as any[])"
              :key="source.url"
              :href="source.url"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-2 px-2 py-1 text-sm text-muted hover:text-default hover:bg-tint transition-colors min-w-0 rounded-md"
            >
              <img
                :src="getFaviconUrl(source.url)"
                :alt="getDomain(source.url)"
                class="size-4 shrink-0 rounded-sm"
                loading="lazy"
                @error="($event.target as HTMLImageElement).style.display = 'none'"
              >
              <span class="truncate">{{ source.title || source.url }}</span>
              <span class="text-xs text-faint ms-auto shrink-0">{{ getDomain(source.url) }}</span>
            </a>
          </div>
        </UChatTool>

        <UChatTool
          v-else-if="isToolUIPart(part) && getToolName(part) === 'send_email'"
          :text="getEmailToolText(part.state)"
          :suffix="(part.input as { to?: string })?.to"
          icon="i-lucide-mail"
          chevron="leading"
          variant="card"
          :streaming="isToolStreaming(part, streaming)"
          :error="part.state === 'output-error'"
          :actions="part.state === 'approval-requested' ? [
            { label: 'Approve', color: 'neutral', onClick: () => addToolApprovalResponse({ id: part.approval!.id, approved: true }) },
            { label: 'Deny', color: 'neutral', variant: 'soft', onClick: () => addToolApprovalResponse({ id: part.approval!.id, approved: false }) }
          ] : undefined"
        >
          <pre class="text-xs whitespace-pre-wrap">{{ JSON.stringify(part.input, null, 2) }}</pre>
        </UChatTool>
      </template>

      <template #footer>
        <UChatPrompt
          v-model="input"
          v-model:files="files"
          :queue="experimental_queuedMessages"
          accept="image/*,application/pdf"
          :status="status"
          variant="subtle"
          @submit="onSubmit"
          @send="message => experimental_sendQueuedMessageNow(message.id)"
          @remove="message => experimental_removeQueuedMessage(message.id)"
        >
          <template #footer="{ open }">
            <UButton
              icon="i-lucide-paperclip"
              color="neutral"
              variant="ghost"
              size="sm"
              aria-label="Attach files"
              @click="open"
            />

            <UChatPromptSubmit :status="status" @stop="stop()" @reload="regenerate()" />
          </template>
        </UChatPrompt>
      </template>
    </UChatMessages>
  </div>
</template>
