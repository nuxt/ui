/**
 * The status of a chat.
 */
export type ChatStatus = 'ready' | 'submitted' | 'streaming' | 'error'

/**
 * A part of a chat message, told apart by its `type`.
 *
 * The text of a `text` part is read from `text` or `content`.
 */
export interface ChatMessagePart {
  type: string
  [key: string]: any
}

/**
 * The message the chat components need. The messages of the AI SDK and TanStack AI match it as they are.
 */
export interface ChatMessage<TPart extends ChatMessagePart = ChatMessagePart, TMetadata = unknown> {
  id: string
  /**
   * `user` messages take the `user` props of `UChatMessages`, any other role takes the `assistant` ones.
   */
  role: 'system' | 'user' | 'assistant' | (string & {})
  parts: TPart[]
  metadata?: TMetadata
}
