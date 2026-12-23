<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/chat-message'
import type { AvatarProps } from './Avatar.vue'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { ChatMessage as Message, ChatMessagePart } from '../types/chat'
import type { ComponentConfig } from '../types/tv'

type ChatMessage = ComponentConfig<typeof theme, AppConfig, 'chatMessage'>

type MessageData<T extends Message> = Pick<T, 'id' | 'role' | 'parts' | 'metadata'>

// The parts whose `type` can be one of a file, `string` and unions like `'text' | 'image'` included
type FilePart<T extends ChatMessagePart> = T extends unknown ? [T['type'] & ('file' | 'image' | 'audio' | 'video' | 'document')] extends [never] ? never : T : never

export interface ChatMessageProps<T extends Message = Message> {
  /**
   * The unique identifier of the message.
   */
  id: T['id']
  /**
   * The role of the author of the message.
   */
  role: T['role']
  /**
   * The parts of the message, like its text, files, reasoning or tool calls.
   */
  parts: T['parts']
  /**
   * The custom data of the message, available in the slots.
   */
  metadata?: T['metadata']
  /**
   * The element or component this component should render as.
   * @defaultValue 'article'
   */
  as?: any
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  avatar?: AvatarProps & { [key: string]: any }
  /**
   * @defaultValue 'naked'
   */
  variant?: ChatMessage['variants']['variant']
  /**
   * @defaultValue 'neutral'
   */
  color?: ChatMessage['variants']['color']
  /**
   * @defaultValue 'start'
   */
  side?: ChatMessage['variants']['side']
  /**
   * Display a list of actions under the message.
   * The `label` will be used in a tooltip and as the button's `aria-label`.
   * `{ size: 'xs', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   */
  actions?: (Omit<ButtonProps, 'onClick'> & { onClick?: (e: MouseEvent, message: MessageData<T>) => void })[]
  /**
   * Render the message in a compact style.
   * @defaultValue false
   */
  compact?: boolean
  /**
   * @deprecated Use `parts` instead. (https://ai-sdk.dev/docs/migration-guides/migration-guide-5-0#content--parts-array)
   * Use to display the content of the message.
   */
  content?: string
  class?: any
  ui?: ChatMessage['slots']
}

export interface ChatMessageSlots<T extends Message = Message> {
  header?(props: MessageData<T>): VNode[]
  leading?(props: MessageData<T> & { avatar: ChatMessageProps<T>['avatar'], ui: ChatMessage['ui'] }): VNode[]
  files?(props: Omit<MessageData<T>, 'parts'> & { parts: FilePart<T['parts'][number]>[] }): VNode[]
  body?(props: MessageData<T>): VNode[]
  content?(props: MessageData<T> & { content?: string }): VNode[]
  /**
   * Render each part of the message, parts the slot doesn't render fall back to the default output.
   * Ignored when the `content` slot is used.
   */
  part?(props: { part: T['parts'][number], index: number, message: MessageData<T> }): VNode[]
  actions?(props: MessageData<T> & { actions: ChatMessageProps<T>['actions'] }): VNode[]
}
</script>

<script setup lang="ts" generic="TPart extends ChatMessagePart, TMetadata">
import { computed } from 'vue'
import { Primitive } from 'reka-ui'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { omit } from '../utils'
import { getPartText, isFilePart } from '../utils/chat'
import { tv } from '../utils/tv'
import UButton from './Button.vue'
import UTooltip from './Tooltip.vue'
import UAvatar from './Avatar.vue'
import UIcon from './Icon.vue'

const _props = withDefaults(defineProps<ChatMessageProps<Message<TPart, TMetadata>>>(), {
  as: 'article'
})
const slots = defineSlots<ChatMessageSlots<Message<TPart, TMetadata>>>()

const props = useComponentProps<ChatMessageProps<Message<TPart, TMetadata>>>('chatMessage', _props, theme)

const overrides = useComponentOverrides((ui: ChatMessage['AppConfig']['ui']) => ui.chatMessage)

const fileParts = computed(() => (props.parts?.filter(isFilePart) ?? []) as FilePart<TPart>[])
const textParts = computed(() => props.parts?.filter(part => part.type === 'text') ?? [])

const hasContent = computed(() => !!props.content || !!textParts.value.length || !!slots.content || (!!slots.part && !!props.parts?.length))

const messageProps = computed(() => omit(props, ['as', 'icon', 'avatar', 'variant', 'color', 'side', 'actions', 'compact', 'class', 'ui', 'content']))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  variant: props.variant,
  color: props.color,
  side: props.side,
  leading: !!props.icon || !!props.avatar || !!slots.leading,
  actions: !!props.actions || !!slots.actions,
  compact: props.compact
}))
</script>

<template>
  <Primitive :as="props.as" :data-role="props.role" data-slot="chat-message" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <div v-if="(!!slots.files && fileParts.length) || !!slots.header" data-slot="chat-message-header" :class="ui.header({ class: props.ui?.header })">
      <slot name="header" v-bind="{ ...messageProps }">
        <div v-if="!!slots.files && fileParts.length" data-slot="chat-message-files" :class="ui.files({ class: props.ui?.files })">
          <slot name="files" v-bind="{ ...messageProps, parts: fileParts }" />
        </div>
      </slot>
    </div>

    <div data-slot="chat-message-container" :class="ui.container({ class: props.ui?.container })">
      <div v-if="props.icon || props.avatar || !!slots.leading" data-slot="chat-message-leading" :class="ui.leading({ class: props.ui?.leading })">
        <slot name="leading" v-bind="{ ...messageProps, avatar: props.avatar, ui }">
          <UIcon v-if="props.icon" :name="props.icon" data-slot="chat-message-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon })" />
          <UAvatar v-else-if="props.avatar" :size="props.compact ? '2xs' : 'md'" v-bind="props.avatar" data-slot="chat-message-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar })" />
        </slot>
      </div>

      <div v-if="hasContent || props.actions || !!slots.actions || !!slots.body" data-slot="chat-message-body" :class="ui.body({ class: props.ui?.body })">
        <slot name="body" v-bind="{ ...messageProps }">
          <div v-if="hasContent" data-slot="chat-message-content" :class="ui.content({ class: props.ui?.content })">
            <slot name="content" v-bind="{ ...messageProps, content: props.content }">
              <template v-if="!!slots.part && props.parts?.length">
                <template v-for="(part, index) in props.parts" :key="`${props.id}-${part.type}-${index}`">
                  <slot name="part" :part="part" :index="index" :message="messageProps">
                    <span v-if="part.type === 'text'" data-slot="chat-message-text" :class="ui.text({ class: props.ui?.text })">{{ getPartText(part) }}</span>
                  </slot>
                </template>
              </template>
              <template v-else-if="props.content">
                {{ props.content }}
              </template>
              <template v-else>
                <span v-for="(part, index) in textParts" :key="`${props.id}-${part.type}-${index}`" data-slot="chat-message-text" :class="ui.text({ class: props.ui?.text })">{{ getPartText(part) }}</span>
              </template>
            </slot>
          </div>

          <div v-if="props.actions || !!slots.actions" data-slot="chat-message-actions" :class="ui.actions({ class: props.ui?.actions })">
            <slot name="actions" v-bind="{ ...messageProps, actions: props.actions }">
              <UTooltip v-for="(action, index) in props.actions" :key="index" :text="action.label">
                <UButton
                  size="sm"
                  color="neutral"
                  variant="ghost"
                  :aria-label="action.label"
                  v-bind="omit(action, ['onClick'])"
                  :label="undefined"
                  @click="typeof action.onClick === 'function' ? action.onClick($event, messageProps) : undefined"
                />
              </UTooltip>
            </slot>
          </div>
        </slot>
      </div>
    </div>
  </Primitive>
</template>
