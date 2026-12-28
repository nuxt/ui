import { defineEventHandler, readBody, createError } from 'nuxt/server'
import { streamText, createTextStreamResponse } from 'ai'
import type { GatewayProviderOptions } from '@ai-sdk/gateway'
import { checkBotId } from 'botid/server'
import { getChatUser } from '../utils/chatUser'

export default defineEventHandler(async (event) => {
  const { isBot } = await checkBotId()
  if (isBot) {
    throw createError({ status: 403, message: 'Forbidden' })
  }

  const { prompt, mode, language } = await readBody<{ prompt?: string, mode?: string, language?: string }>(event)
  if (!prompt) {
    throw createError({ status: 400, message: 'Prompt is required' })
  }
  if (prompt.length > 10_000) {
    throw createError({ status: 413, message: 'Prompt is too long' })
  }

  let instructions: string
  let maxOutputTokens: number

  const preserveMarkdown = 'IMPORTANT: Preserve all markdown formatting (bold, italic, links, etc.) exactly as in the original.'

  switch (mode) {
    case 'fix':
      instructions = `You are a writing assistant. Fix all spelling and grammar errors in the given text. ${preserveMarkdown} Only output the corrected text, nothing else.`
      maxOutputTokens = 500
      break
    case 'extend':
      instructions = `You are a writing assistant. Extend the given text with more details, examples, and explanations while maintaining the same style. ${preserveMarkdown} Only output the extended text, nothing else.`
      maxOutputTokens = 500
      break
    case 'reduce':
      instructions = `You are a writing assistant. Make the given text more concise by removing unnecessary words while keeping the meaning. ${preserveMarkdown} Only output the reduced text, nothing else.`
      maxOutputTokens = 300
      break
    case 'simplify':
      instructions = `You are a writing assistant. Simplify the given text to make it easier to understand, using simpler words and shorter sentences. ${preserveMarkdown} Only output the simplified text, nothing else.`
      maxOutputTokens = 400
      break
    case 'summarize':
      instructions = 'You are a writing assistant. Summarize the given text concisely while keeping the key points. Only output the summary, nothing else.'
      maxOutputTokens = 200
      break
    case 'translate':
      instructions = `You are a writing assistant. Translate the given text to ${language || 'English'}. ${preserveMarkdown} Only output the translated text, nothing else.`
      maxOutputTokens = 500
      break
    case 'continue':
    default:
      instructions = `You are a writing assistant providing inline autocompletions.
CRITICAL RULES:
- Output ONLY the NEW text that comes AFTER the user's input
- NEVER repeat any words from the end of the user's text
- Keep completions short (1 sentence max)
- Match the tone and style of the existing text
- Output plain text only, never use markdown syntax`
      maxOutputTokens = 25
      break
  }

  const result = streamText({
    model: 'deepseek/deepseek-v4.1-flash',
    instructions,
    prompt,
    maxOutputTokens,
    reasoning: 'none',
    providerOptions: {
      gateway: {
        caching: 'auto',
        order: ['baseten'],
        zeroDataRetention: true,
        disallowPromptTraining: true,
        user: getChatUser(event),
        tags: ['docs-completion']
      } satisfies GatewayProviderOptions
    }
  })

  return createTextStreamResponse({ stream: result.textStream })
})
