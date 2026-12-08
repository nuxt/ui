---
title: ChatPrompt
description: 'An enhanced Textarea for submitting prompts in AI chat interfaces.'
category: chat
links:
  - label: Textarea
    to: /docs/components/textarea
    icon: i-simple-icons-nuxtdotjs
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v4/src/runtime/components/ChatPrompt.vue
---

## Usage

The ChatPrompt component renders a `<form>` element and extends the [Textarea](/docs/components/textarea) component so you can pass any property such as `icon`, `placeholder`, `autofocus`, etc.

::component-example
---
collapse: true
name: 'chat-prompt-example'
---
::

::note
The ChatPrompt handles the following events:

- The form is submitted when the user presses :kbd{value="enter"} or when the user clicks on the submit button. Set the `submit-on-enter` prop to `false` to submit with :kbd{value="ctrl"} + :kbd{value="enter"} (or :kbd{value="cmd"} + :kbd{value="enter"} on macOS) instead, allowing :kbd{value="enter"} to insert a newline.
- The form is not submitted while the `status` prop is `submitted` or `streaming`, so pressing :kbd{value="enter"} during a response doesn't send a second message.
- The textarea is disabled while the `error` prop is set. Leave it out to let the user send a new message after an error, a [ChatPromptSubmit](/docs/components/chat-prompt-submit) inside the prompt then sends when it holds a message and retries when it is empty.
- The textarea is blurred when :kbd{value="escape"} is pressed and emits a `close` event.
::

### Variant

Use the `variant` prop to change the style of the prompt. Defaults to `outline`.

::component-code
---
hide:
  - autofocus
props:
  variant: 'soft'
  autofocus: false
---
::

### Files :badge{label="4.13+" class="align-text-top"}

Use the `v-model:files` directive to let users attach files. They can paste them in the textarea or drop them on the prompt, and each one shows above the textarea as a [ChatAttachment](/docs/components/chat-attachment) they can remove. The `#footer` slot receives an `open` function to pick files from a button.

::component-example
---
collapse: true
name: 'chat-prompt-files-example'
---
::

::tip
Use the `attachment` prop to customize the attachments, like `{ variant: 'thumbnail', size: 'xl' }`{lang="ts-type"} for image previews, or the `#files` slot to render them yourself.
::

::note
Use the `accept` prop to restrict the file types and set `multiple` to `false` to keep a single file. The form is submitted with files even when the textarea is empty. While a file is dragged over the prompt, its root has `data-dragging="true"`, which you can style with `data-[dragging=true]:`.
::

::tip
Use the `toFileUIParts` utility from `@nuxt/ui/utils/ai` to send the files as data URLs with the AI SDK, and the `#files` slot of [ChatMessages](/docs/components/chat-messages) to display them in the conversation.

```vue
<script setup lang="ts">
import { useChat } from '@ai-sdk/vue'
import { toFileUIParts } from '@nuxt/ui/utils/ai'

const input = ref('')
const files = ref<File[]>([])

const { messages, status, sendMessage } = useChat()

async function onSubmit() {
  const text = input.value
  const submitted = files.value

  input.value = ''
  files.value = []

  const parts = await toFileUIParts(submitted)
  sendMessage(text.trim() ? { text, files: parts } : { files: parts })
}
</script>

<template>
  <UChatMessages :messages="messages" :status="status">
    <template #files="{ parts }">
      <UChatAttachment
        v-for="(part, index) in parts"
        :key="index"
        :name="part.filename"
        :type="part.mediaType"
        :url="part.url"
      />
    </template>
  </UChatMessages>

  <UChatPrompt v-model="input" v-model:files="files" @submit="onSubmit">
    <UChatPromptSubmit :status="status" />
  </UChatPrompt>
</template>
```
::

### Queue :badge{label="4.13+" class="align-text-top"}

Use the `v-model:queue` directive to queue the messages submitted while the chat is `submitted` or `streaming` instead of ignoring them. They show in a panel attached above the prompt, where the user can send one now, put it back in the prompt to edit it, or remove it. The `send` event is emitted when one is picked to be sent now, after it moved to the front of the queue. While the prompt holds a message to queue, a [ChatPromptSubmit](/docs/components/chat-prompt-submit) inside it queues the message instead of stopping the response.

When the app keeps the queue, like the AI SDK does, pass it to the `queue` prop without `v-model`. The prompt then leaves it untouched: it emits `submit` while the chat is busy, `send` when one is picked to be sent now and `remove` when one is removed or put back in the prompt. The items can be messages from the AI SDK, the prompt lists their text. Check the **With the AI SDK queue** example.

::component-example
---
collapse: true
name: 'chat-prompt-queue-example'
---
::

::tip{to="#with-queued-messages"}
Sending the queued messages is up to you, check the **With queued messages** example for a recipe with the AI SDK.
::

## Examples

::tip{to="/docs/components/chat"}
Check the **Chat** overview page for installation instructions, server setup and usage examples.
::

### With an Editor :badge{label="4.10+" class="align-text-top"}

Compose the `#body` and `#footer` slots with `v-model:files` to build a rich prompt: file attachments, an [Editor](/docs/components/editor) with `@` mentions and `/` commands through [EditorMentionMenu](/docs/components/editor-mention-menu), and a mode selector.

::component-example
---
collapse: true
name: 'chat-prompt-editor-example'
class: 'justify-center'
---
::

::note
The `#body` slot replaces the internal textarea and exposes `submit` and `close` handlers, so you can wire the editor's keyboard shortcuts to the form. When a mention menu is open, pressing :kbd{value="enter"} selects the highlighted item instead of submitting.
::

### As home page

You can also use it in your chat interface home page.

```vue [pages/index.vue] {2,4,8-15,24,26}
<script setup lang="ts">
import { useChat } from '@ai-sdk/vue'

const input = ref('')

const { messages, status, sendMessage } = useChat()

async function onSubmit() {
  sendMessage({ text: input.value })

  // Navigate to chat page after first message
  if (messages.value.length === 1) {
    await navigateTo('/chat')
  }
}
</script>

<template>
  <UDashboardPanel>
    <template #body>
      <UContainer>
        <h1>How can I help you today?</h1>

        <UChatPrompt v-model="input" :status="status" @submit="onSubmit">
          <UChatPromptSubmit :status="status" />
        </UChatPrompt>
      </UContainer>
    </template>
  </UDashboardPanel>
</template>
```

### With queued messages :badge{label="4.13+" class="align-text-top"}

By default, the AI SDK doesn't queue messages: calling `sendMessage` during a response starts a second request next to the current one. With `status`, `UChatPrompt` ignores submits while the chat is `submitted` or `streaming`. Bind `v-model:queue` to keep them instead: the prompt lists the queued messages in a panel above it, where the user can send one now, edit it or remove it, and you send the next one once the chat is `ready` again.

::framework-only
#nuxt
```vue
<script setup lang="ts">
import type { ChatPromptQueueItem } from '@nuxt/ui'
import { useChat } from '@ai-sdk/vue'

const input = ref('')
const queue = ref<ChatPromptQueueItem[]>([])

const { status, sendMessage, regenerate, stop } = useChat()

function onSubmit() {
  sendMessage({ text: input.value })
  input.value = ''
}

function sendNext() {
  const item = queue.value.shift()
  if (item) {
    sendMessage({ text: item.text })
  }
}

watch(status, (value) => {
  if (value === 'ready') {
    sendNext()
  }
})

// The message picked to be sent now is at the front of the queue
function onSend() {
  if (status.value === 'submitted' || status.value === 'streaming') {
    stop()
  } else {
    sendNext()
  }
}
</script>

<template>
  <UChatPrompt
    v-model="input"
    v-model:queue="queue"
    :status="status"
    @submit="onSubmit"
    @send="onSend"
  >
    <UChatPromptSubmit :status="status" @stop="stop()" @reload="regenerate()" />
  </UChatPrompt>
</template>
```

#vue
```vue
<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ChatPromptQueueItem } from '@nuxt/ui'
import { useChat } from '@ai-sdk/vue'

const input = ref('')
const queue = ref<ChatPromptQueueItem[]>([])

const { status, sendMessage, regenerate, stop } = useChat()

function onSubmit() {
  sendMessage({ text: input.value })
  input.value = ''
}

function sendNext() {
  const item = queue.value.shift()
  if (item) {
    sendMessage({ text: item.text })
  }
}

watch(status, (value) => {
  if (value === 'ready') {
    sendNext()
  }
})

// The message picked to be sent now is at the front of the queue
function onSend() {
  if (status.value === 'submitted' || status.value === 'streaming') {
    stop()
  } else {
    sendNext()
  }
}
</script>

<template>
  <UChatPrompt
    v-model="input"
    v-model:queue="queue"
    :status="status"
    @submit="onSubmit"
    @send="onSend"
  >
    <UChatPromptSubmit :status="status" @stop="stop()" @reload="regenerate()" />
  </UChatPrompt>
</template>
```
::

After an `error`, the queue waits until the user sends a new message or reloads the failed response. Stopping the response sends the next queued message right away.

::note
With [tool approval](/docs/components/chat-tool#with-approval-flow), a response waiting for the user's answer is `ready` too. Skip `sendNext` while the last message has a part in the `approval-requested` state, a new message would leave the approval unanswered.
::

### With the AI SDK queue :badge{label="Soon" class="align-text-top"}

Instead of keeping the queue yourself, enable the experimental `experimental_queue` option of `useChat`, added in AI SDK 7.0.170, so the chat holds the messages sent during a response and sends them one at a time. Pass them to the `queue` prop: the prompt emits `submit` as usual, `send` when one is picked to be sent now and `remove` when one is removed or put back in the prompt.

::framework-only
#nuxt
```vue
<script setup lang="ts">
import { useChat } from '@ai-sdk/vue'

const input = ref('')

const {
  status,
  sendMessage,
  regenerate,
  stop,
  experimental_queuedMessages,
  experimental_removeQueuedMessage,
  experimental_sendQueuedMessageNow
} = useChat({ experimental_queue: true })

function onSubmit() {
  sendMessage({ text: input.value })
  input.value = ''
}
</script>

<template>
  <UChatPrompt
    v-model="input"
    :queue="experimental_queuedMessages"
    :status="status"
    @submit="onSubmit"
    @send="message => experimental_sendQueuedMessageNow(message.id)"
    @remove="message => experimental_removeQueuedMessage(message.id)"
  >
    <UChatPromptSubmit :status="status" @stop="stop()" @reload="regenerate()" />
  </UChatPrompt>
</template>
```

#vue
```vue
<script setup lang="ts">
import { ref } from 'vue'
import { useChat } from '@ai-sdk/vue'

const input = ref('')

const {
  status,
  sendMessage,
  regenerate,
  stop,
  experimental_queuedMessages,
  experimental_removeQueuedMessage,
  experimental_sendQueuedMessageNow
} = useChat({ experimental_queue: true })

function onSubmit() {
  sendMessage({ text: input.value })
  input.value = ''
}
</script>

<template>
  <UChatPrompt
    v-model="input"
    :queue="experimental_queuedMessages"
    :status="status"
    @submit="onSubmit"
    @send="message => experimental_sendQueuedMessageNow(message.id)"
    @remove="message => experimental_removeQueuedMessage(message.id)"
  >
    <UChatPromptSubmit :status="status" @stop="stop()" @reload="regenerate()" />
  </UChatPrompt>
</template>
```
::

The chat waits for an answer to a [tool approval](/docs/components/chat-tool#with-approval-flow) before it sends the next message. Stopping the response or an error pauses the queue until the next message is sent or one is sent now. Retrying a failed response, editing a message or regenerating one clears it. A queued message with files can't be put back in the prompt, the chat keeps its file parts instead of the files.

## API

### Props

:component-props

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/textarea#attributes" target="_blank"}
This component also supports all native `<textarea>` HTML attributes.
::

### Slots

:component-slots

### Emits

:component-emits

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `textareaRef`{lang="ts-type"} | `Ref<HTMLTextAreaElement \| null>`{lang="ts-type"} |
| `open()`{lang="ts-type"} | `void`{lang="ts-type"} |

## Theme

:component-theme

## Changelog

:component-changelog
