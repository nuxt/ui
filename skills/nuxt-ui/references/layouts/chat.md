# Chat Layout

Build AI chat interfaces with message streams, reasoning and tool calling. The examples use the Vercel AI SDK, but the components take any message with an `id`, a `role` and `parts`. Each part needs a `type`, and the text of a `text` part is read from `text` or `content`. TanStack AI messages work as they are (`part.type === 'thinking'`, `part.type === 'tool-call'`, and `isPartStreaming(part, streaming, message)` since its text and thinking parts have no `state`).

## When to use

- AI chatbot interfaces
- Customer support chat
- Any conversational UI with streaming responses

## Setup

### Install dependencies

```bash
pnpm add ai @ai-sdk/vue @comark/vue @comark/plugin-shiki
```

### Register Comark module

**Nuxt:**

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@comark/vue'
  ]
})
```

**Vue (Vite):** No module registration needed, import `Markdown` directly from `@comark/vue`.

> `@comark/vue` provides the `Markdown` component used to render AI responses as streaming Markdown, it incrementally renders tokens as they arrive and renders Nuxt UI's prose components you pass to `components`.
>
> `Markdown` is an async component. Nuxt pages already render inside `<Suspense>`, in a Vue app wrap it yourself: `<Suspense><Markdown :value="part.text" /></Suspense>`.

### Dark mode for syntax highlighting

When using the `shiki` plugin, add the following CSS to your stylesheet:

```css [main.css]
html.dark .shiki span {
  color: var(--shiki-dark) !important;
  background-color: var(--shiki-dark-bg) !important;
  font-style: var(--shiki-dark-font-style) !important;
  font-weight: var(--shiki-dark-font-weight) !important;
  text-decoration: var(--shiki-dark-text-decoration) !important;
}
```

### Server endpoint

These examples target AI SDK v7 (`instructions`, `toUIMessageStream`).

Using [Vercel AI Gateway](https://vercel.com/ai-gateway) (recommended):

```ts [server/api/chat.post.ts]
import { streamText, convertToModelMessages, toUIMessageStream, createUIMessageStreamResponse } from 'ai'

export default defineEventHandler(async (event) => {
  const { messages } = await readBody(event)

  const result = streamText({
    model: 'anthropic/claude-sonnet-5.5',
    instructions: 'You are a helpful assistant.',
    messages: await convertToModelMessages(messages)
  })

  const stream = toUIMessageStream({ stream: result.stream })
  return createUIMessageStreamResponse({ stream })
})
```

Or with a direct provider (e.g., `pnpm add @ai-sdk/openai`):

```ts [server/api/chat.post.ts]
import { streamText, convertToModelMessages, toUIMessageStream, createUIMessageStreamResponse } from 'ai'
import { openai } from '@ai-sdk/openai'

export default defineEventHandler(async (event) => {
  const { messages } = await readBody(event)

  const result = streamText({
    model: openai('gpt-5-nano'),
    instructions: 'You are a helpful assistant.',
    messages: await convertToModelMessages(messages)
  })

  const stream = toUIMessageStream({ stream: result.stream })
  return createUIMessageStreamResponse({ stream })
})
```

## Component tree

```
div.flex.flex-col.flex-1.min-h-0
├── UNavbar (see the dashboard layout)
├── div.overflow-y-auto → UContainer → UChatMessages
│                                       ├── #part → UChatReasoning, UChatTool, Markdown
│                                       └── #indicator (loading)
└── UContainer → UChatPrompt
                 └── UChatPromptSubmit
```

## Full page chat

```vue [pages/chat/[id].vue]
<script setup lang="ts">
import { isReasoningUIPart, isTextUIPart, isToolUIPart, getToolName } from 'ai'
import { useChat } from '@ai-sdk/vue'
import { isPartStreaming, isToolStreaming } from '@nuxt/ui/utils/ai'
import shiki from '@comark/plugin-shiki'
import * as proseComponents from '@nuxt/ui/components/prose'

definePageMeta({ layout: 'dashboard' })

const { isSidebarOpen } = useDashboard()

const plugins = [shiki()]

const input = ref('')

const { messages, status, error, sendMessage, stop, regenerate } = useChat({
  onError(error) {
    console.error(error)
  }
})

function onSubmit() {
  if (!input.value.trim()) return
  sendMessage({ text: input.value })
  input.value = ''
}
</script>

<template>
  <div class="flex flex-col flex-1 min-h-0">
    <UNavbar v-model:open="isSidebarOpen" title="Chat" />

    <div class="flex-1 overflow-y-auto">
      <UContainer>
        <UChatMessages :messages="messages" :status="status">
          <template #part="{ part, message, streaming }">
            <UChatReasoning
              v-if="isReasoningUIPart(part)"
              :text="part.text"
              :streaming="isPartStreaming(part, streaming)"
            >
              <Markdown
                :value="part.text"
                :streaming="isPartStreaming(part, streaming)"
                :plugins="plugins"
                :components="proseComponents"
                class="*:first:mt-0 *:last:mb-0"
              />
            </UChatReasoning>

            <UChatTool
              v-else-if="isToolUIPart(part)"
              :text="getToolName(part)"
              :streaming="isToolStreaming(part, streaming)"
              :error="part.state === 'output-error'"
            />

            <Markdown
              v-else-if="isTextUIPart(part) && message.role === 'assistant'"
              :value="part.text"
              :streaming="isPartStreaming(part, streaming)"
              :plugins="plugins"
              :components="proseComponents"
              class="*:first:mt-0 *:last:mb-0"
            />
          </template>
        </UChatMessages>
      </UContainer>
    </div>

    <div class="shrink-0">
      <UContainer class="pb-4 sm:pb-6">
        <UChatPrompt v-model="input" :error="error" @submit="onSubmit">
          <UChatPromptSubmit :status="status" @stop="stop()" @reload="regenerate()" />
        </UChatPrompt>
      </UContainer>
    </div>
  </div>
</template>
```

## Key components

- `UChatMessages` — scrollable message list with auto-scroll. Props: `messages`, `status`. Slots: `#part` (per part, unrendered parts fall back to the default output), `#content` (per message), `#actions`, `#indicator`.
- `UChatMessage` — individual bubble. Props: `message`, `side` (`'start'`/`'end'`).
- `UChatReasoning` — collapsible reasoning block. Auto-opens during streaming, auto-closes when done. Use `isPartStreaming(part, streaming)` from `@nuxt/ui/utils/ai`, with `streaming` from the `#part` slot.
- `UChatTool` — tool invocation status. Use `isToolStreaming(part, streaming)`. Variants: `'inline'` (default), `'card'`.
- `UChatPrompt` — enhanced textarea for chat. Its typed API exposes a selected subset of `UTextarea` props, forwards additional attributes to the underlying textarea, and adds chat-specific props such as `error` and `submitOnEnter`.
- `UChatPromptSubmit` — submit button with automatic status handling (send/stop/reload).

## Chat in a modal

```vue
<UModal v-model:open="isOpen">
  <template #content>
    <div class="flex-1 flex flex-col min-h-0">
      <div class="overflow-y-auto flex-1 py-3">
        <UChatMessages compact :messages="messages" :status="status" />
      </div>

      <UChatPrompt v-model="input" class="rounded-t-none border-t border-default" @submit="onSubmit">
        <UChatPromptSubmit :status="status" />
      </UChatPrompt>
    </div>
  </template>
</UModal>
```

## With model selector

```vue
<UChatPrompt v-model="input" @submit="onSubmit">
  <UChatPromptSubmit :status="status" />

  <template #footer>
    <USelect
      v-model="model"
      :icon="models.find(m => m.value === model)?.icon"
      placeholder="Select a model"
      variant="ghost"
      :items="models"
    />
  </template>
</UChatPrompt>
```

## Conversation sidebar

Combine with dashboard layout for a ChatGPT-like interface:

```vue [layouts/dashboard.vue]
<script setup lang="ts">
const { isSidebarOpen } = useDashboard()
</script>

<template>
  <div class="flex h-svh overflow-hidden">
    <USidebar v-model:open="isSidebarOpen" variant="inset" collapsible="offcanvas">
      <template #header>
        <UButton icon="i-lucide-plus" label="New chat" block />
      </template>

      <template #default>
        <UNavigationMenu :items="conversations" orientation="vertical" />
      </template>
    </USidebar>

    <USidebarInset>
      <slot />
    </USidebarInset>
  </div>
</template>
```
