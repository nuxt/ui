---
description: Build AI chat interfaces with streaming, reasoning, and tool calling.
category: chat
index: true
links:
  - label: AI SDK
    icon: i-simple-icons-vercel
    to: https://ai-sdk.dev/
    target: _blank
---

Nuxt UI provides a set of components designed to build AI-powered chat interfaces. They work with the [Vercel AI SDK](https://ai-sdk.dev/), [TanStack AI](#with-tanstack-ai) or your own messages, for streaming responses, reasoning, tool calling, and more.

::callout{icon="i-simple-icons-github"}
Check out the [`Nuxt`](https://github.com/nuxt-ui-templates/chat) and [`Vue`](https://github.com/nuxt-ui-templates/chat-vue) AI Chat templates on GitHub for production-ready implementations.
::

::tip{to="/templates/chat"}
Follow the **How to Build an AI Chatbot** guide to build a full app with chat history, database persistence and a model selector.
::

## Components

| Component | Description |
| --- | --- |
| [ChatAttachment](/docs/components/chat-attachment) | File attached to a prompt or a message, with upload states. |
| [ChatMessages](/docs/components/chat-messages) | Scrollable message list with auto-scroll and loading indicator. |
| [ChatMessage](/docs/components/chat-message) | Individual message bubble with avatar, actions, and slots. |
| [ChatPrompt](/docs/components/chat-prompt) | Enhanced textarea for submitting prompts. |
| [ChatPromptSubmit](/docs/components/chat-prompt-submit) | Submit button with automatic status handling. |
| [ChatReasoning](/docs/components/chat-reasoning) | Collapsible block for AI reasoning / thinking process. |
| [ChatTool](/docs/components/chat-tool) | Collapsible block for AI tool invocation status. |
| [ChatShimmer](/docs/components/chat-shimmer) | Text shimmer animation for streaming states. |

## Installation

The Chat components don't depend on a library. Most examples use the [Vercel AI SDK](https://ai-sdk.dev/), specifically the [`Chat`](https://ai-sdk.dev/docs/reference/ai-sdk-ui/use-chat) class for managing chat state and streaming responses, and target its v7.

Install the required dependencies:

::framework-only
#nuxt
:::div

::::code-group{sync="pm"}

```bash [pnpm]
pnpm add ai @ai-sdk/vue @comark/vue @comark/plugin-shiki
```

```bash [yarn]
yarn add ai @ai-sdk/vue @comark/vue @comark/plugin-shiki
```

```bash [npm]
npm install ai @ai-sdk/vue @comark/vue @comark/plugin-shiki
```

```bash [bun]
bun add ai @ai-sdk/vue @comark/vue @comark/plugin-shiki
```

::::

Add `@comark/vue` to your modules:

```ts [nuxt.config.ts]
export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@comark/vue'
  ]
})
```

::::note
[`@comark/vue`](https://comark.dev/rendering/vue#nuxt) provides the `Markdown` component used to render AI responses as streaming Markdown, it incrementally renders tokens as they arrive, avoiding the flicker and re-parsing that traditional Markdown renderers cause.<br><br>Pass Nuxt UI's [prose components](/docs/typography) to its `components` prop to style the Markdown.
::::

:::

#vue
:::div

::::code-group{sync="pm"}

```bash [pnpm]
pnpm add ai @ai-sdk/vue @comark/vue @comark/plugin-shiki
```

```bash [yarn]
yarn add ai @ai-sdk/vue @comark/vue @comark/plugin-shiki
```

```bash [npm]
npm install ai @ai-sdk/vue @comark/vue @comark/plugin-shiki
```

```bash [bun]
bun add ai @ai-sdk/vue @comark/vue @comark/plugin-shiki
```

::::

::::note
[`@comark/vue`](https://comark.dev/rendering/vue) provides the `Markdown` component used to render AI responses as streaming Markdown, it incrementally renders tokens as they arrive, avoiding the flicker and re-parsing that traditional Markdown renderers cause.
<br><br>Pass Nuxt UI's [prose components](/docs/typography) to its `components` prop to style the Markdown.
::::

:::

::

## Server Setup

Create a server API endpoint to handle chat requests using [`streamText`](https://ai-sdk.dev/docs/reference/ai-sdk-core/stream-text). You can use the [Vercel AI Gateway](https://vercel.com/ai-gateway) to access AI models through a centralized endpoint:

```ts [server/api/chat.post.ts]
import { defineEventHandler, readBody } from 'nuxt/server'
import { streamText, convertToModelMessages, toUIMessageStream, createUIMessageStreamResponse } from 'ai'

export default defineEventHandler(async (event) => {
  const { messages } = await readBody(event)

  const result = streamText({
    model: 'anthropic/claude-sonnet-5.5',
    maxOutputTokens: 10000,
    instructions: 'You are a helpful assistant.',
    messages: await convertToModelMessages(messages)
  })

  const stream = toUIMessageStream({ stream: result.stream })
  return createUIMessageStreamResponse({ stream })
})
```

To stream reasoning, search the web, call tools from an MCP server or ask for a user approval before a tool runs, see the [ChatReasoning](/docs/components/chat-reasoning#with-reasoning-models) and [ChatTool](/docs/components/chat-tool#with-web-search) examples.

## Client Setup

Use the `useChat` composable from `@ai-sdk/vue` to manage chat state and connect to your server endpoint:

::framework-only
#nuxt
```vue
<script setup lang="ts">
import { isReasoningUIPart, isTextUIPart, isToolUIPart, getToolName } from 'ai'
import { useChat } from '@ai-sdk/vue'
import { isPartStreaming, isToolStreaming } from '@nuxt/ui/utils/ai'
import shiki from '@comark/plugin-shiki'
import * as proseComponents from '@nuxt/ui/components/prose'

const plugins = [shiki()]

const input = ref('')

const { messages, status, sendMessage, regenerate, stop } = useChat({
  onError(error) {
    console.error(error)
  }
})

function onSubmit() {
  sendMessage({ text: input.value })

  input.value = ''
}
</script>

<template>
  <UChatMessages
    :messages="messages"
    :status="status"
  >
    <template #part="{ part, message, streaming }">
      <UChatReasoning
        v-if="isReasoningUIPart(part)"
        :text="part.text"
        :streaming="isPartStreaming(part, streaming)"
      >
        <Markdown
          :value="part.text"
          :components="proseComponents"
          :streaming="isPartStreaming(part, streaming)"
          :plugins="plugins"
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
        :components="proseComponents"
        :streaming="isPartStreaming(part, streaming)"
        :plugins="plugins"
        class="*:first:mt-0 *:last:mb-0"
      />
    </template>
  </UChatMessages>

  <UChatPrompt
    v-model="input"
    :status="status"
    @submit="onSubmit"
  >
    <UChatPromptSubmit
      :status="status"
      @stop="stop()"
      @reload="regenerate()"
    />
  </UChatPrompt>
</template>
```

#vue
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { isReasoningUIPart, isTextUIPart, isToolUIPart, getToolName } from 'ai'
import { useChat } from '@ai-sdk/vue'
import { isPartStreaming, isToolStreaming } from '@nuxt/ui/utils/ai'
import { Markdown } from '@comark/vue'
import shiki from '@comark/plugin-shiki'
import * as proseComponents from '@nuxt/ui/components/prose'

const plugins = [shiki()]

const input = ref('')

const { messages, status, sendMessage, regenerate, stop } = useChat({
  onError(error) {
    console.error(error)
  }
})

function onSubmit() {
  sendMessage({ text: input.value })

  input.value = ''
}
</script>

<template>
  <UChatMessages
    :messages="messages"
    :status="status"
  >
    <template #part="{ part, message, streaming }">
      <UChatReasoning
        v-if="isReasoningUIPart(part)"
        :text="part.text"
        :streaming="isPartStreaming(part, streaming)"
      >
        <Markdown
          :value="part.text"
          :components="proseComponents"
          :streaming="isPartStreaming(part, streaming)"
          :plugins="plugins"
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
        :components="proseComponents"
        :streaming="isPartStreaming(part, streaming)"
        :plugins="plugins"
        class="*:first:mt-0 *:last:mb-0"
      />
    </template>
  </UChatMessages>

  <UChatPrompt
    v-model="input"
    :status="status"
    @submit="onSubmit"
  >
    <UChatPromptSubmit
      :status="status"
      @stop="stop()"
      @reload="regenerate()"
    />
  </UChatPrompt>
</template>
```

::

::note
The `#part` slot is called once for each part of a message, with the `part`, its `index` and the `message`. A part the slot doesn't render, like the user's text above, falls back to the default output. Use the `#content` slot instead to render the whole message yourself.
::

::tip
For reusable Comark configuration (plugins, class, etc.), use [`defineMarkdownComponent`](https://comark.dev/rendering/vue#code-markdown-code-definemarkdowncomponent-code) to create a custom component instead of passing props inline each time.

::framework-only
#nuxt
:::div{class="*:my-0"}
```ts [components/chat/Markdown.ts]
import shiki from '@comark/plugin-shiki'
import * as proseComponents from '@nuxt/ui/components/prose'

export default defineMarkdownComponent({
  name: 'ChatMarkdown',
  components: proseComponents,
  plugins: [shiki()],
  class: '*:first:mt-0 *:last:mb-0'
})
```
:::

#vue
:::div{class="*:my-0"}
```ts [components/chat/Markdown.ts]
import { defineMarkdownComponent } from '@comark/vue'
import shiki from '@comark/plugin-shiki'
import * as proseComponents from '@nuxt/ui/components/prose'

export default defineMarkdownComponent({
  name: 'ChatMarkdown',
  components: proseComponents,
  plugins: [shiki()],
  class: '*:first:mt-0 *:last:mb-0'
})
```
:::
::

::

::note
When using the `shiki` plugin, add the following CSS to your stylesheet to support dark mode:

```css [main.css]
html.dark .shiki span {
  color: var(--shiki-dark) !important;
  background-color: var(--shiki-dark-bg) !important;
  font-style: var(--shiki-dark-font-style) !important;
  font-weight: var(--shiki-dark-font-weight) !important;
  text-decoration: var(--shiki-dark-text-decoration) !important;
}
```
::

To let users send messages while a response streams, see the [ChatPrompt](/docs/components/chat-prompt#with-queued-messages) queue example.

## With TanStack AI

The messages and the status of [TanStack AI](https://tanstack.com/ai) also work as they are. Install it with the adapter of your provider:

::code-group{sync="pm"}

```bash [pnpm]
pnpm add @tanstack/ai @tanstack/ai-vue @tanstack/ai-anthropic
```

```bash [yarn]
yarn add @tanstack/ai @tanstack/ai-vue @tanstack/ai-anthropic
```

```bash [npm]
npm install @tanstack/ai @tanstack/ai-vue @tanstack/ai-anthropic
```

```bash [bun]
bun add @tanstack/ai @tanstack/ai-vue @tanstack/ai-anthropic
```

::

Stream the response from your server endpoint:

```ts [server/api/chat.post.ts]
import { defineEventHandler, readBody } from 'nuxt/server'
import { chat, chatParamsFromRequestBody, toServerSentEventsResponse } from '@tanstack/ai'
import { anthropicText } from '@tanstack/ai-anthropic'

export default defineEventHandler(async (event) => {
  const { messages, threadId, runId } = await chatParamsFromRequestBody(await readBody(event))

  const stream = chat({
    adapter: anthropicText('claude-sonnet-5-5'),
    messages,
    threadId,
    runId
  })

  return toServerSentEventsResponse(stream)
})
```

Then render its parts in the `#part` slot, where they keep their own types:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { useChat, fetchServerSentEvents } from '@tanstack/ai-vue'
import { isPartStreaming, isToolStreaming } from '@nuxt/ui/utils/ai'

const input = ref('')

const { messages, status, sendMessage, reload, stop } = useChat({
  threadId: 'support',
  connection: fetchServerSentEvents('/api/chat')
})

function onSubmit() {
  sendMessage(input.value)

  input.value = ''
}
</script>

<template>
  <UChatMessages
    :messages="messages"
    :status="status"
  >
    <template #part="{ part, message, streaming }">
      <UChatReasoning
        v-if="part.type === 'thinking'"
        :text="part.content"
        :streaming="isPartStreaming(part, streaming, message)"
      >
        {{ part.content }}
      </UChatReasoning>

      <UChatTool
        v-else-if="part.type === 'tool-call'"
        :text="part.name"
        :streaming="isToolStreaming(part, streaming)"
        :error="part.state === 'error'"
      />
    </template>
  </UChatMessages>

  <UChatPrompt
    v-model="input"
    :status="status"
    @submit="onSubmit"
  >
    <UChatPromptSubmit
      :status="status"
      @stop="stop()"
      @reload="reload()"
    />
  </UChatPrompt>
</template>
```

::note
TanStack AI doesn't set a `state` on text and thinking parts. Pass the `message` to `isPartStreaming` so only its last part streams.
::
