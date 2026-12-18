<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { CollapsibleOptions, CollapsiblePanelProps, CollapsibleOpenChangeReason, CollapsibleState } from '@ui-sdk/vue/collapsible'
import theme from '../theme/chat-reasoning'
import type { IconProps } from './Icon.vue'
import type { ChatShimmerProps } from './ChatShimmer.vue'
import type { ComponentConfig } from '../types/tv'

type ChatReasoning = ComponentConfig<typeof theme, AppConfig, 'chatReasoning'>

export interface ChatReasoningProps extends Pick<CollapsibleOptions, 'defaultOpen' | 'open' | 'disabled' | 'controller' | 'debug'>, CollapsiblePanelProps {
  /**
   * Keep the closed panel in the page as `hidden="until-found"`, so the browser's find in page matches its text and opens it. Set `false` to unmount it.
   * @defaultValue true
   */
  hiddenUntilFound?: boolean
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
  'update:open': [open: boolean]
  /** Runs when the panel wants to open or close, before `update:open`. `details.reason` says why, and `details.cancel()` stops it. */
  'openChange': [open: boolean, details: ChangeDetails<CollapsibleOpenChangeReason>]
  /** Runs once the panel has finished opening or closing, after any animation. */
  'openChangeComplete': [open: boolean]
}

export interface ChatReasoningSlots {
  default?(props: { open: boolean }): VNode[]
}
</script>

<script setup lang="ts">
import { ref, computed, watch, onUnmounted, nextTick, useTemplateRef } from 'vue'
import { collapsible } from '@ui-sdk/core/collapsible'
import { Collapsible, CollapsibleTrigger, CollapsiblePanel, createCollapsibleController } from '@ui-sdk/vue/collapsible'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { omitUnsafeAttrs } from '../utils'
import { useLocale } from '../composables/useLocale'
import { usePartClasses } from '../utils/parts'
import { tv } from '../utils/tv'
import UIcon from './Icon.vue'
import UChatShimmer from './ChatShimmer.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ChatReasoningProps>(), {
  streaming: false,
  chevron: 'trailing',
  autoOpen: true,
  autoCloseDelay: 500,
  hiddenUntilFound: true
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

// The parts keep the classes bound below and take none from a Collapsible around
usePartClasses([collapsible], () => ({}))

const rootProps = useForwardProps(props, ['open', 'disabled', 'debug'])
const panelProps = useForwardProps(props, ['keepMounted', 'hiddenUntilFound'])

// Opens and closes the panel while streaming, through the collapsible so the change reaches `@open-change` like any other, the caller's controller or our own
// Read through a computed, like Tabs', so a controller passed later or swapped takes over
const ownController = createCollapsibleController()
const controller = computed(() => props.controller ?? ownController)
const rootRef = useTemplateRef('rootRef')

const startTime = ref<number | null>(props.streaming ? Date.now() : null)
const internalDuration = ref<number | undefined>(undefined)
let autoCloseTimeout: ReturnType<typeof setTimeout> | undefined
// Set when the user toggles while streaming, so auto-close doesn't override their choice
let userToggled = false

function clearAutoClose() {
  clearTimeout(autoCloseTimeout)
  autoCloseTimeout = undefined
}

watch(() => props.streaming, (streaming) => {
  clearAutoClose()

  if (streaming) {
    userToggled = false
    startTime.value = Date.now()
    // Before the first render, `default-open` opens it
    if (props.autoOpen && rootRef.value) {
      controller.value.open()
    }
    return
  }

  if (startTime.value !== null) {
    internalDuration.value = Math.ceil((Date.now() - startTime.value) / 1000)
    startTime.value = null
  }
  if (props.autoCloseDelay > 0 && !userToggled) {
    autoCloseTimeout = setTimeout(() => controller.value.close(), props.autoCloseDelay)
  }
})

function onOpenChange(open: boolean, details: ChangeDetails<CollapsibleOpenChangeReason>) {
  emits('openChange', open, details)
  if (details.canceled) {
    return
  }

  clearAutoClose()
  if (props.streaming && details.reason === 'trigger-press') {
    userToggled = true
  }
}

onUnmounted(clearAutoClose)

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

const hasContent = computed(() => !!props.text || props.streaming)

const chevronIconName = computed(() => props.chevronIcon || appConfig.ui.icons?.chevronDown)

const bodyRef = useTemplateRef('bodyRef')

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

defineExpose({
  /** The controller of the collapsible: `open()`, `close()`, `toggle()`, `setOpen()`, `isOpen()` and `focus()`. */
  controller
})
</script>

<template>
  <Collapsible
    v-if="hasContent"
    ref="rootRef"
    v-slot="{ state }: { state: CollapsibleState }"
    v-bind="{ ...omitUnsafeAttrs($attrs), ...rootProps }"
    :default-open="props.defaultOpen ?? (props.streaming && props.autoOpen)"
    :controller="controller"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    @update:open="emits('update:open', $event)"
    @open-change="onOpenChange"
    @open-change-complete="emits('openChangeComplete', $event)"
  >
    <CollapsibleTrigger :class="ui.trigger({ class: props.ui?.trigger })">
      <span v-if="props.icon || props.chevron === 'leading'" data-slot="chat-reasoning-leading" :class="ui.leading({ class: props.ui?.leading })">
        <UIcon
          v-if="props.icon"
          :name="props.icon"
          data-slot="chat-reasoning-leading-icon"
          :class="ui.leadingIcon({ class: props.ui?.leadingIcon, alone: props.chevron !== 'leading' })"
        />
        <UIcon
          v-if="props.chevron === 'leading'"
          :name="chevronIconName"
          data-slot="chat-reasoning-chevron-icon"
          :class="ui.chevronIcon({ class: props.ui?.chevronIcon, alone: !props.icon })"
        />
      </span>

      <UChatShimmer v-if="props.streaming" :text="thinkingText" v-bind="props.shimmer" data-slot="chat-reasoning-label" :class="ui.label({ class: props.ui?.label })" />
      <span v-else data-slot="chat-reasoning-label" :class="ui.label({ class: props.ui?.label })">{{ thinkingText }}</span>

      <UIcon
        v-if="props.chevron === 'trailing'"
        :name="chevronIconName"
        data-slot="chat-reasoning-trailing-icon"
        :class="ui.trailingIcon({ class: props.ui?.trailingIcon })"
      />
    </CollapsibleTrigger>

    <CollapsiblePanel v-bind="panelProps" :class="ui.panel({ class: props.ui?.panel })">
      <div ref="bodyRef" data-slot="chat-reasoning-body" :class="ui.body({ class: props.ui?.body })">
        <slot :open="state.open">
          {{ props.text }}
        </slot>
      </div>
    </CollapsiblePanel>
  </Collapsible>
</template>
