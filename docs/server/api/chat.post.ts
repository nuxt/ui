import { defineEventHandler, readBody, createError } from 'nuxt/server'
import type { UIMessage } from 'ai'
import { streamText, convertToModelMessages, toUIMessageStream, createUIMessageStreamResponse } from 'ai'
import type { GatewayProviderOptions } from '@ai-sdk/gateway'
import { checkBotId } from 'botid/server'
import { getChatUser } from '../utils/chatUser'

export default defineEventHandler(async (event) => {
  const { isBot } = await checkBotId()
  if (isBot) {
    throw createError({ status: 403, message: 'Forbidden' })
  }

  const { messages } = await readBody<{ messages: UIMessage[] }>(event)

  const result = streamText({
    model: 'deepseek/deepseek-v4.1-flash',
    instructions: 'You are a helpful assistant for Nuxt UI, a UI library for Nuxt and Vue.',
    messages: await convertToModelMessages(messages),
    reasoning: 'none',
    providerOptions: {
      gateway: {
        caching: 'auto',
        order: ['baseten'],
        zeroDataRetention: true,
        disallowPromptTraining: true,
        user: getChatUser(event),
        tags: ['docs-chat-example']
      } satisfies GatewayProviderOptions
    }
  })

  const stream = toUIMessageStream({ stream: result.stream })
  return createUIMessageStreamResponse({ stream })
})
