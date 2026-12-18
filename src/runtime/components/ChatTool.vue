<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { CollapsibleOptions, CollapsiblePanelProps, CollapsibleOpenChangeReason, CollapsibleState } from '@ui-sdk/vue/collapsible'
import theme from '../theme/chat-tool'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { ChatShimmerProps } from './ChatShimmer.vue'
import type { ComponentConfig } from '../types/tv'

type ChatTool = ComponentConfig<typeof theme, AppConfig, 'chatTool'>

export interface ChatToolProps extends Pick<CollapsibleOptions, 'defaultOpen' | 'open' | 'disabled' | 'controller' | 'debug'>, CollapsiblePanelProps {
  /**
   * Keep the closed panel in the page as `hidden="until-found"`, so the browser's find in page matches its text and opens it. Set `false` to unmount it.
   * @defaultValue true
   */
  hiddenUntilFound?: boolean
  /**
   * The text content to display.
   */
  text?: string
  /**
   * The suffix text displayed after the main text.
   */
  suffix?: string
  /**
   * The icon displayed next to the trigger.
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /**
   * Whether the tool is in a loading state.
   * @defaultValue false
   */
  loading?: boolean
  /**
   * The icon displayed when loading.
   * @defaultValue appConfig.ui.icons.loading
   * @IconifyIcon
   */
  loadingIcon?: IconProps['name']
  /**
   * Whether the tool call failed.
   * @defaultValue false
   */
  error?: boolean
  /**
   * The icon displayed when the tool call failed.
   * @defaultValue appConfig.ui.icons.error
   * @IconifyIcon
   */
  errorIcon?: IconProps['name']
  /**
   * Whether the tool content is currently streaming.
   * @defaultValue false
   */
  streaming?: boolean
  /**
   * The visual variant of the tool display.
   * @defaultValue 'inline'
   */
  variant?: ChatTool['variants']['variant']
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
   * Customize the [`ChatShimmer`](https://ui.nuxt.com/docs/components/chat-shimmer) component when streaming.
   */
  shimmer?: Partial<Omit<ChatShimmerProps, 'text'>>
  /**
   * Display a list of actions below the trigger, useful for tool approval flows.
   * `{ size: 'xs' }`{lang="ts-type"}
   */
  actions?: ButtonProps[]
  class?: any
  ui?: ChatTool['slots']
}

export interface ChatToolEmits {
  'update:open': [open: boolean]
  /** Runs when the panel wants to open or close, before `update:open`. `details.reason` says why, and `details.cancel()` stops it. */
  'openChange': [open: boolean, details: ChangeDetails<CollapsibleOpenChangeReason>]
  /** Runs once the panel has finished opening or closing, after any animation. */
  'openChangeComplete': [open: boolean]
}

export interface ChatToolSlots {
  default?(props: { open: boolean }): VNode[]
  actions?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed, watch, useTemplateRef } from 'vue'
import { collapsible } from '@ui-sdk/core/collapsible'
import { Collapsible, CollapsibleTrigger, CollapsiblePanel, createCollapsibleController } from '@ui-sdk/vue/collapsible'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { omitUnsafeAttrs } from '../utils'
import { usePartClasses } from '../utils/parts'
import { tv } from '../utils/tv'
import UButton from './Button.vue'
import UIcon from './Icon.vue'
import UChatShimmer from './ChatShimmer.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ChatToolProps>(), {
  loading: false,
  error: false,
  streaming: false,
  variant: 'inline',
  chevron: 'trailing',
  hiddenUntilFound: true
})
const emits = defineEmits<ChatToolEmits>()
const slots = defineSlots<ChatToolSlots>()

const props = useComponentProps('chatTool', _props, theme)

const appConfig = useThemeConfig() as ChatTool['AppConfig']
const overrides = useComponentOverrides((ui: ChatTool['AppConfig']['ui']) => ui.chatTool)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  variant: props.variant,
  chevron: props.chevron,
  loading: props.loading,
  error: props.error && !props.loading
}))

// The parts keep the classes bound below and take none from a Collapsible around
usePartClasses([collapsible], () => ({}))

const rootProps = useForwardProps(props, ['open', 'debug'])
const panelProps = useForwardProps(props, ['keepMounted', 'hiddenUntilFound'])

// Read on every render, `slots` isn't reactive and a conditional default slot can appear later
const hasContent = () => !!slots.default

// Opens the panel when actions appear, through the collapsible so the change reaches `@open-change` like any other, the caller's controller or our own
// Read through a computed, like Tabs', so a controller passed later or swapped takes over
const ownController = createCollapsibleController()
const controller = computed(() => props.controller ?? ownController)
const rootRef = useTemplateRef('rootRef')

// Auto-open when actions appear (e.g. a pending tool approval) so the content is visible while the user decides.
// Uncontrolled only, respects an explicit `defaultOpen`, and fires once so the user can still collapse it.
// Actions there on the first render open it through `default-open`.
watch(() => !!props.actions?.length, (hasActions) => {
  if (hasActions && hasContent() && rootRef.value && props.open === undefined && props.defaultOpen === undefined) {
    controller.value.open()
  }
})

const resolvedLoadingIcon = computed(() => props.loadingIcon || appConfig.ui.icons?.loading)
const resolvedIcon = computed(() => {
  if (props.loading) return resolvedLoadingIcon.value
  if (props.error) return props.errorIcon || appConfig.ui.icons?.error

  return props.icon
})
const chevronIconName = computed(() => props.chevronIcon || appConfig.ui.icons?.chevronDown)

defineExpose({
  /** The controller of the collapsible: `open()`, `close()`, `toggle()`, `setOpen()`, `isOpen()` and `focus()`. */
  controller
})
</script>

<template>
  <Collapsible
    ref="rootRef"
    v-slot="{ state }: { state: CollapsibleState }"
    v-bind="{ ...omitUnsafeAttrs($attrs), ...rootProps }"
    :default-open="props.defaultOpen ?? (!!props.actions?.length && hasContent())"
    :disabled="props.disabled || !hasContent()"
    :controller="controller"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    @update:open="emits('update:open', $event)"
    @open-change="(open: boolean, details: ChangeDetails<CollapsibleOpenChangeReason>) => emits('openChange', open, details)"
    @open-change-complete="emits('openChangeComplete', $event)"
  >
    <CollapsibleTrigger :class="ui.trigger({ class: props.ui?.trigger })">
      <span v-if="resolvedIcon || (hasContent() && props.chevron === 'leading')" data-slot="chat-tool-leading" :class="ui.leading({ class: props.ui?.leading })">
        <UIcon
          v-if="resolvedIcon"
          :name="resolvedIcon"
          data-slot="chat-tool-leading-icon"
          :class="ui.leadingIcon({ class: props.ui?.leadingIcon, alone: !(hasContent() && props.chevron === 'leading') })"
        />
        <UIcon
          v-if="hasContent() && props.chevron === 'leading'"
          :name="chevronIconName"
          data-slot="chat-tool-chevron-icon"
          :class="ui.chevronIcon({ class: props.ui?.chevronIcon, alone: !resolvedIcon })"
        />
      </span>

      <span data-slot="chat-tool-label" :class="ui.label({ class: props.ui?.label })">
        <UChatShimmer v-if="props.streaming && props.text" :text="props.text" v-bind="props.shimmer" />
        <template v-else>{{ props.text }}</template>
        <span v-if="props.suffix" data-slot="chat-tool-suffix" :class="ui.suffix({ class: props.ui?.suffix })">{{ props.suffix }}</span>
      </span>

      <UIcon
        v-if="hasContent() && props.chevron === 'trailing'"
        :name="chevronIconName"
        data-slot="chat-tool-trailing-icon"
        :class="ui.trailingIcon({ class: props.ui?.trailingIcon })"
      />
    </CollapsibleTrigger>

    <CollapsiblePanel v-bind="panelProps" :class="ui.panel({ class: props.ui?.panel })">
      <div data-slot="chat-tool-body" :class="ui.body({ class: props.ui?.body })">
        <slot :open="state.open" />
      </div>
    </CollapsiblePanel>

    <div
      v-if="props.actions?.length || !!slots.actions"
      data-slot="chat-tool-actions"
      :data-open="hasContent() && state.open ? '' : undefined"
      :data-closed="hasContent() && state.open ? undefined : ''"
      :class="ui.actions({ class: props.ui?.actions })"
    >
      <slot name="actions">
        <UButton v-for="(action, index) in props.actions" :key="index" size="xs" v-bind="action" />
      </slot>
    </div>
  </Collapsible>
</template>
