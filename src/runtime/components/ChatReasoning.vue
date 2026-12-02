<script lang="ts">
import type { CollapsibleRootProps } from 'reka-ui'
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/chat-reasoning'
import type { IconProps } from './Icon.vue'
import type { ChatShimmerProps } from './ChatShimmer.vue'
import type { ComponentConfig } from '../types/tv'

type ChatReasoning = ComponentConfig<typeof theme, AppConfig, 'chatReasoning'>

export interface ChatReasoningProps extends Pick<CollapsibleRootProps, 'defaultOpen' | 'open' | 'disabled' | 'unmountOnHide'> {
  /**
   * The reasoning text content to display.
   */
  text?: string
  /**
   * Whether the reasoning content is currently streaming.
   * @defaultValue false
   */
  streaming?: boolean
  /**
   * The duration in seconds that the AI spent reasoning.
   * If not provided, it will be calculated automatically based on streaming time.
   */
  duration?: number
  /**
   * The icon displayed next to the trigger.
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /**
   * The position of the chevron icon.
   * @defaultValue 'trailing'
   */
  chevron?: 'leading' | 'trailing'
  /**
   * The icon displayed as the chevron.
   * @defaultValue appConfig.ui.icons.chevronDown
   * @IconifyIcon
   */
  chevronIcon?: IconProps['name']
  /**
   * Whether to automatically open when streaming starts.
   * @defaultValue true
   */
  autoOpen?: boolean
  /**
   * The delay in milliseconds before auto-closing when streaming ends.
   * Set to `0` to disable auto-close. Skipped when the user toggled it while streaming.
   * @defaultValue 500
   */
  autoCloseDelay?: number
  /**
   * Customize the [`ChatShimmer`](https://ui.nuxt.com/docs/components/chat-shimmer) component when streaming.
   */
  shimmer?: Partial<Omit<ChatShimmerProps, 'text'>>
  class?: any
  ui?: ChatReasoning['slots']
}

export interface ChatReasoningEmits {
  'update:open': [value: boolean]
}

export interface ChatReasoningSlots {
  default?(props: { open: boolean }): VNode[]
}
</script>

<script setup lang="ts">
import { ref, computed, watch, onUnmounted, nextTick, useTemplateRef } from 'vue'
import { CollapsibleRoot, CollapsibleTrigger, CollapsibleContent } from 'reka-ui'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { omitUnsafeAttrs } from '../utils'
import { useLocale } from '../composables/useLocale'
import { useScrollShadow } from '../composables/useScrollShadow'
import { tv } from '../utils/tv'
import UIcon from './Icon.vue'
import UChatShimmer from './ChatShimmer.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ChatReasoningProps>(), {
  open: undefined,
  streaming: false,
  chevron: 'trailing',
  unmountOnHide: false,
  autoOpen: true,
  autoCloseDelay: 500
})
const emits = defineEmits<ChatReasoningEmits>()

defineSlots<ChatReasoningSlots>()

const props = useComponentProps('chatReasoning', _props, theme)

const { t, code } = useLocale()
const appConfig = useThemeConfig() as ChatReasoning['AppConfig']
const overrides = useComponentOverrides((ui: ChatReasoning['AppConfig']['ui']) => ui.chatReasoning)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  chevron: props.chevron
}))

const isControlled = computed(() => props.open !== undefined)
const internalOpen = ref(props.defaultOpen ?? (props.streaming && props.autoOpen))
const startTime = ref<number | null>(props.streaming ? Date.now() : null)
const internalDuration = ref<number | undefined>(undefined)
const autoCloseTimeout = ref<ReturnType<typeof setTimeout> | null>(null)
// Set when the user toggles while streaming, so auto-close doesn't override their choice
const userToggled = ref(false)

watch(() => props.streaming, (streaming, wasStreaming) => {
  if (streaming) {
    if (autoCloseTimeout.value) {
      clearTimeout(autoCloseTimeout.value)
      autoCloseTimeout.value = null
    }
    if (!wasStreaming) {
      userToggled.value = false
      if (props.autoOpen) {
        setOpen(true)
      }
      startTime.value = Date.now()
    }
  } else if (wasStreaming) {
    if (startTime.value !== null) {
      internalDuration.value = Math.ceil((Date.now() - startTime.value) / 1000)
      startTime.value = null
    }
    if (props.autoCloseDelay > 0 && !userToggled.value) {
      autoCloseTimeout.value = setTimeout(() => {
        setOpen(false)
      }, props.autoCloseDelay)
    }
  }
}, { immediate: true })

const actualDuration = computed(() => props.duration ?? internalDuration.value)

const thinkingText = computed(() => {
  if (props.streaming || actualDuration.value === 0) {
    return t('chatReasoning.thinking')
  }
  if (actualDuration.value === undefined) {
    return t('chatReasoning.thought')
  }

  const d = actualDuration.value
  const unit = d < 60 ? 'second' : 'minute'
  const value = d < 60 ? d : Math.floor(d / 60)
  const duration = new Intl.NumberFormat(code.value, { style: 'unit', unit, unitDisplay: 'long' }).format(value)

  return t('chatReasoning.thoughtFor', { duration })
})

const resolvedOpen = computed(() => isControlled.value ? props.open : internalOpen.value)

function setOpen(value: boolean) {
  if (autoCloseTimeout.value) {
    clearTimeout(autoCloseTimeout.value)
    autoCloseTimeout.value = null
  }
  internalOpen.value = value
  emits('update:open', value)
}

function onUpdateOpen(value: boolean) {
  if (props.streaming) {
    userToggled.value = true
  }
  setOpen(value)
}

onUnmounted(() => {
  if (autoCloseTimeout.value) {
    clearTimeout(autoCloseTimeout.value)
  }
})

const hasContent = computed(() => !!props.text || props.streaming)

const chevronIconName = computed(() => props.chevronIcon || appConfig.ui.icons?.chevronDown)

const bodyRef = useTemplateRef('bodyRef')
const { style: scrollShadowStyle } = useScrollShadow(bodyRef)

watch(() => props.text, () => {
  if (!props.streaming || !bodyRef.value) return

  const el = bodyRef.value
  const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight

  if (distanceFromBottom < 50) {
    nextTick(() => {
      el.scrollTop = el.scrollHeight
    })
  }
})
</script>

<template>
  <CollapsibleRoot
    v-if="hasContent"
    v-slot="{ open: isOpen }"
    :open="resolvedOpen"
    :disabled="props.disabled"
    :unmount-on-hide="props.unmountOnHide"
    data-slot="chat-reasoning"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    v-bind="omitUnsafeAttrs($attrs)"
    @update:open="onUpdateOpen"
  >
    <CollapsibleTrigger as-child :disabled="!hasContent">
      <button
        type="button"
        data-slot="chat-reasoning-trigger"
        :class="ui.trigger({ class: props.ui?.trigger })"
      >
        <span v-if="props.icon || (hasContent && props.chevron === 'leading')" data-slot="chat-reasoning-leading" :class="ui.leading({ class: props.ui?.leading })">
          <UIcon
            v-if="props.icon"
            :name="props.icon"
            data-slot="chat-reasoning-leading-icon"
            :class="ui.leadingIcon({ class: props.ui?.leadingIcon, alone: !(hasContent && props.chevron === 'leading') })"
          />
          <UIcon
            v-if="hasContent && props.chevron === 'leading'"
            :name="chevronIconName"
            data-slot="chat-reasoning-chevron-icon"
            :class="ui.chevronIcon({ class: props.ui?.chevronIcon, alone: !props.icon })"
          />
        </span>

        <UChatShimmer v-if="props.streaming" :text="thinkingText" v-bind="props.shimmer" data-slot="chat-reasoning-label" :class="ui.label({ class: props.ui?.label })" />
        <span v-else data-slot="chat-reasoning-label" :class="ui.label({ class: props.ui?.label })">{{ thinkingText }}</span>

        <UIcon
          v-if="hasContent && props.chevron === 'trailing'"
          :name="chevronIconName"
          data-slot="chat-reasoning-trailing-icon"
          :class="ui.trailingIcon({ class: props.ui?.trailingIcon })"
        />
      </button>
    </CollapsibleTrigger>

    <CollapsibleContent data-slot="chat-reasoning-content" :class="ui.content({ class: props.ui?.content })">
      <div ref="bodyRef" data-slot="chat-reasoning-body" :class="ui.body({ class: props.ui?.body })" :style="scrollShadowStyle">
        <slot :open="isOpen">
          {{ props.text }}
        </slot>
      </div>
    </CollapsibleContent>
  </CollapsibleRoot>
</template>
