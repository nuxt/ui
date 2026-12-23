import type { ComputedRef, InjectionKey } from 'vue'
import type { ChatMessagePart } from '../types/chat'

// What a submit from `UChatPrompt` would do right now, so `UChatPromptSubmit` submits instead of stopping or retrying:
// `queue` during a response with a queue, `send` after an error when the prompt holds a message and has no `error`
export const chatPromptSubmitInjectionKey: InjectionKey<ComputedRef<{ queue: boolean, send: boolean }>> = Symbol('nuxt-ui.chat-prompt-submit')

// The AI SDK writes the text of a part in `text`, TanStack AI in `content`
export function getPartText(part: ChatMessagePart): string {
  return part.text ?? part.content ?? ''
}

// The AI SDK has one `file` part, TanStack AI one per kind of media
export function isFilePart(part: ChatMessagePart): boolean {
  return ['file', 'image', 'audio', 'video', 'document'].includes(part.type)
}
