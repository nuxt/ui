<script lang="ts">
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/chat-prompt-submit'
import type { ButtonProps, ButtonSlots } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ChatStatus } from '../types/chat'
import type { ComponentConfig } from '../types/tv'

type ChatPromptSubmit = ComponentConfig<typeof theme, AppConfig, 'chatPromptSubmit'>

export interface ChatPromptSubmitProps extends Omit<ButtonProps, LinkPropsKeys | 'icon' | 'color' | 'variant'> {
  status?: ChatStatus
  /**
   * The icon displayed in the button when the status is `ready`. Set to `false` to hide the icon.
   * @defaultValue appConfig.ui.icons.arrowUp
   * @IconifyIcon
   */
  icon?: IconProps['name'] | false
  /**
   * The color of the button when the status is `ready`.
   * @defaultValue 'primary'
   */
  color?: ButtonProps['color']
  /**
   * The variant of the button when the status is `ready`.
   * @defaultValue 'solid'
   */
  variant?: ButtonProps['variant']
  /**
   * The icon displayed in the button when the status is `streaming`.
   * @defaultValue appConfig.ui.icons.stop
   * @IconifyIcon
   */
  streamingIcon?: IconProps['name']
  /**
   * The color of the button when the status is `streaming`.
   * @defaultValue 'neutral'
   */
  streamingColor?: ButtonProps['color']
  /**
   * The variant of the button when the status is `streaming`.
   * @defaultValue 'subtle'
   */
  streamingVariant?: ButtonProps['variant']
  /**
   * The icon displayed in the button when the status is `submitted`.
   * @defaultValue appConfig.ui.icons.stop
   * @IconifyIcon
   */
  submittedIcon?: IconProps['name']
  /**
   * The color of the button when the status is `submitted`.
   * @defaultValue 'neutral'
   */
  submittedColor?: ButtonProps['color']
  /**
   * The variant of the button when the status is `submitted`.
   * @defaultValue 'subtle'
   */
  submittedVariant?: ButtonProps['variant']
  /**
   * The icon displayed in the button when the status is `error`.
   * @defaultValue appConfig.ui.icons.reload
   * @IconifyIcon
   */
  errorIcon?: IconProps['name']
  /**
   * The color of the button when the status is `error`.
   * @defaultValue 'error'
   */
  errorColor?: ButtonProps['color']
  /**
   * The variant of the button when the status is `error`.
   * @defaultValue 'soft'
   */
  errorVariant?: ButtonProps['variant']
  ui?: ChatPromptSubmit['slots'] & ButtonProps['ui']
  class?: any
}

export interface ChatPromptSubmitEmits {
  stop: [event: MouseEvent]
  reload: [event: MouseEvent]
}
</script>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useLocale } from '../composables/useLocale'
import { transformUI } from '../utils'
import { chatPromptSubmitInjectionKey } from '../utils/chat'
import { tv } from '../utils/tv'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ChatPromptSubmitProps>(), {
  status: 'ready',
  streamingColor: 'neutral',
  streamingVariant: 'subtle',
  submittedColor: 'neutral',
  submittedVariant: 'subtle',
  errorColor: 'error',
  errorVariant: 'soft'
})
const emits = defineEmits<ChatPromptSubmitEmits>()
const slots = defineSlots<ButtonSlots>()

const props = useComponentProps('chatPromptSubmit', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as ChatPromptSubmit['AppConfig']
const overrides = useComponentOverrides((ui: ChatPromptSubmit['AppConfig']['ui']) => ui.chatPromptSubmit)

const buttonProps = useForwardProps(reactiveOmit(props, 'icon', 'color', 'variant', 'status', 'disabled', 'streamingIcon', 'streamingColor', 'streamingVariant', 'submittedIcon', 'submittedColor', 'submittedVariant', 'errorIcon', 'errorColor', 'errorVariant', 'class', 'ui'))

// Inside a `UChatPrompt` that would queue or send what is typed, the button submits it instead of stopping or retrying
const prompt = inject(chatPromptSubmitInjectionKey, undefined)
const currentStatus = computed(() => prompt?.value.queue || (props.status === 'error' && prompt?.value.send) ? 'ready' : props.status)

const disabled = computed(() => currentStatus.value === 'ready' ? props.disabled : false)

const statusButtonProps = computed(() => ({
  ready: {
    icon: props.icon === false ? undefined : (props.icon ?? appConfig.ui.icons.arrowUp),
    color: props.color,
    variant: props.variant,
    type: 'submit' as const
  },
  submitted: {
    icon: props.submittedIcon || appConfig.ui.icons.stop,
    color: props.submittedColor,
    variant: props.submittedVariant,
    onClick(e) {
      emits('stop', e)
    }
  },
  streaming: {
    icon: props.streamingIcon || appConfig.ui.icons.stop,
    color: props.streamingColor,
    variant: props.streamingVariant,
    onClick(e) {
      emits('stop', e)
    }
  },
  error: {
    icon: props.errorIcon || appConfig.ui.icons.reload,
    color: props.errorColor,
    variant: props.errorVariant,
    onClick(e) {
      emits('reload', e)
    }
  }
} satisfies { [key: string]: ButtonProps })[currentStatus.value])

const ariaLabel = computed(() => ({
  ready: t('chatPromptSubmit.label'),
  submitted: t('chatPromptSubmit.stop'),
  streaming: t('chatPromptSubmit.stop'),
  error: t('chatPromptSubmit.reload')
})[currentStatus.value])

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <UButton
    data-slot="chat-prompt-submit"
    v-bind="{
      ...buttonProps,
      ...statusButtonProps,
      disabled,
      'aria-label': ariaLabel,
      ...$attrs
    }"
    :class="ui.base({ class: [props.ui?.base, props.class] })"
    :ui="transformUI(ui, props.ui)"
  >
    <template v-for="(_, name) in slots" #[name]="slotData">
      <slot :name="name" v-bind="slotData" />
    </template>
  </UButton>
</template>
