---
title: ChatReasoning
description: Display a collapsible AI reasoning or thinking process.
category: chat
links:
  - label: Collapsible
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/collapsible
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/ChatReasoning.vue
---

## Usage

The ChatReasoning component renders a collapsible block that displays AI reasoning or thinking content. It auto-opens during streaming and auto-closes after.

::component-example
---
collapse: true
prettier: true
name: 'chat-reasoning-example'
class: 'h-[252px]'
---
::

::note{to="/docs/getting-started/theme/design-system#scroll-shadow"}
The body uses the `scroll-shadow-y` utility to fade its edges when it overflows.
::

### Text

Use the `text` prop to set the reasoning content. The text is displayed inside the collapsible body.

::component-code
---
prettier: true
hide:
  - class
props:
  text: 'The user is asking about Vue components...'
  class: 'w-60'
---
::

### Streaming

Use the `streaming` prop to indicate active reasoning. The component auto-opens when streaming starts and auto-closes when it ends.

::component-code
---
prettier: true
hide:
  - class
ignore:
  - text
props:
  streaming: true
  text: 'The user is asking about Vue components...'
  class: 'w-60'
---
::

::tip
Set the `auto-open` prop to `false` to keep the component closed when streaming starts, and `auto-close-delay` to `0` to keep it open when streaming ends. If the user toggles it while streaming, it stays as they left it.
::

::tip
Use the `isPartStreaming` utility from `@nuxt/ui/utils/ai` to determine if a part is currently being streamed. Pass it the `streaming` slot prop of [ChatMessages](/docs/components/chat-messages#slots) so it stops when the chat is stopped.
::

### Duration

The label shows how long the reasoning took, measured while `streaming` is `true`. Use the `duration` prop to set it in seconds, like a duration saved with the message.

::component-code
---
prettier: true
hide:
  - class
ignore:
  - text
props:
  duration: 45
  text: 'The user is asking about Vue components...'
  class: 'w-60'
---
::

### Shimmer

When streaming, the trigger label uses the [`ChatShimmer`](/docs/components/chat-shimmer) component. Use the `shimmer` prop to customize its `duration` and `spread`.

::component-code
---
prettier: true
hide:
  - class
ignore:
  - text
props:
  streaming: true
  text: 'The user is asking about Vue components...'
  shimmer:
    duration: 2
    spread: 2
  class: 'w-60'
---
::

### Icon

Use the `icon` prop to display an [Icon](/docs/components/icon) component next to the trigger.

::component-code
---
prettier: true
hide:
  - class
ignore:
  - text
props:
  icon: i-lucide-brain
  text: 'The user is asking about Vue components...'
  class: 'w-60'
---
::

### Chevron

Use the `chevron` prop to change the position of the chevron icon.

::note
When `chevron` is set to `leading` with an `icon`, the icon swaps with the chevron on hover and when open.
::

::component-code
---
prettier: true
hide:
  - class
ignore:
  - text
props:
  chevron: leading
  icon: i-lucide-brain
  text: 'The user is asking about Vue components...'
  class: 'w-60'
---
::

### Chevron Icon

Use the `chevron-icon` prop to customize the chevron [Icon](/docs/components/icon). Defaults to `i-lucide-chevron-down`.

::component-code
---
prettier: true
hide:
  - class
ignore:
  - text
props:
  chevronIcon: 'i-lucide-arrow-down'
  text: 'The user is asking about Vue components...'
  class: 'w-60'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.chevronDown` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.chevronDown` key.
:::
::

### Keep Mounted

A closed ChatReasoning keeps its content in the page as `hidden="until-found"`, so the browser's find in page matches its text and opens it. Set `:hidden-until-found="false"` to unmount it when closed, and add the `keep-mounted` prop with it to keep it in the page with `display: none` instead.

::note{to="https://ui-sdk.dev/docs/vue/components/collapsible"}
The ChatReasoning is built on UI SDK's Collapsible. `@open-change` gives the reason of each change, and `details.cancel()` stops it.
::

## Examples

::tip{to="/docs/components/chat"}
Check the **Chat** overview page for installation instructions, server setup and usage examples.
::

### With reasoning models

To stream [reasoning](https://ai-sdk.dev/docs/ai-sdk-ui/chatbot#reasoning) parts, configure `providerOptions` for your provider ([Anthropic](https://ai-sdk.dev/providers/ai-sdk-providers/anthropic#reasoning), [Google](https://ai-sdk.dev/providers/ai-sdk-providers/google#thinking), [OpenAI](https://ai-sdk.dev/providers/ai-sdk-providers/openai#reasoning)):

```ts [server/api/chat.post.ts]
import { defineEventHandler, readBody } from 'nuxt/server'
import { streamText, convertToModelMessages, toUIMessageStream, createUIMessageStreamResponse } from 'ai'

export default defineEventHandler(async (event) => {
  const { messages } = await readBody(event)

  const result = streamText({
    model: 'anthropic/claude-sonnet-5.5',
    maxOutputTokens: 10000,
    instructions: 'You are a helpful assistant.',
    messages: await convertToModelMessages(messages),
    providerOptions: {
      anthropic: {
        thinking: {
          type: 'adaptive'
        },
        effort: 'low'
      },
      google: {
        thinkingConfig: {
          includeThoughts: true,
          thinkingLevel: 'low'
        }
      },
      openai: {
        reasoningEffort: 'low',
        reasoningSummary: 'detailed'
      }
    }
  })

  const stream = toUIMessageStream({ stream: result.stream })
  return createUIMessageStreamResponse({ stream })
})
```

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

### Expose

When accessing the component through a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `CollapsibleController`{lang="ts-type"}, with `isOpen()`, `setOpen(open)`, `open()`, `close()`, `toggle()` and `focus()` |

::tip
You can also pass your own controller to the `controller` prop, created with `createCollapsibleController()`, to open and close the ChatReasoning from anywhere.
::

## Theme

:component-theme

## Changelog

:component-changelog
