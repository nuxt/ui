<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/prose/prompt'
import type { IconProps } from '../Icon.vue'
import type { ComponentConfig } from '../../types/tv'

type ProsePrompt = ComponentConfig<typeof theme, AppConfig, 'prompt', 'ui.prose'>

export interface ProsePromptProps {
  description?: string
  /**
   * The prompt to copy, kept as written.
   * The default slot is copied as plain text when not set.
   */
  prompt?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /**
   * The `copy` action is always displayed, list any additional actions to show alongside it.
   * @defaultValue ['copy']
   */
  actions?: ('copy' | 'cursor' | 'windsurf' | 'claude')[]
  class?: any
  ui?: ProsePrompt['slots']
}

export interface ProsePromptSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useClipboard } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../../composables/useComponentProps'
import { useLocale } from '../../composables/useLocale'
import { getSlotChildrenText, omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'
import UIcon from '../Icon.vue'
import UButton from '../Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ProsePromptProps>(), {
  actions: () => []
})
const slots = defineSlots<ProsePromptSlots>()

const props = useComponentProps('prose.prompt', _props, theme)

const { t } = useLocale()
const { copy, copied } = useClipboard()
const appConfig = useThemeConfig() as ProsePrompt['AppConfig']
const overrides = useComponentOverrides((ui: ProsePrompt['AppConfig']['ui']) => ui.prose?.prompt)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

// eslint-disable-next-line vue/no-dupe-keys
const actions = computed(() => [...new Set(['copy', ...props.actions])])

function getPromptText() {
  if (props.prompt) {
    return props.prompt.trim()
  }

  const children = slots.default?.()
  return children ? getSlotChildrenText(children).trim() : ''
}

function copyPrompt() {
  copy(getPromptText())
}

function openInCursor() {
  window.open(`cursor://anysphere.cursor-deeplink/prompt?text=${encodeURIComponent(getPromptText())}`, '_self')
}

function openInWindsurf() {
  window.open(`windsurf://cascade/newChat?prompt=${encodeURIComponent(getPromptText())}`, '_self')
}

function openInClaude() {
  window.open(`claude://code/new?q=${encodeURIComponent(getPromptText())}`, '_self')
}
</script>

<template>
  <div :class="ui.root({ class: [props.ui?.root, props.class] })" v-bind="omitObjectAttrs($attrs)">
    <UIcon v-if="props.icon" :name="props.icon" :class="ui.icon({ class: props.ui?.icon })" />

    <div :class="ui.content({ class: props.ui?.content })">
      <p v-if="props.description" :class="ui.description({ class: props.ui?.description })">
        {{ props.description }}
      </p>
    </div>

    <div :class="ui.actions({ class: props.ui?.actions })">
      <UButton
        v-if="actions.includes('copy')"
        :icon="copied ? appConfig.ui.icons.copyCheck : appConfig.ui.icons.copy"
        size="sm"
        :label="t('prose.prompt.copy')"
        @click="copyPrompt"
      />

      <UButton
        v-if="actions.includes('cursor')"
        icon="i-simple-icons-cursor"
        color="neutral"
        variant="outline"
        size="sm"
        :label="t('prose.prompt.openIn', { name: 'Cursor' })"
        @click="openInCursor"
      />

      <UButton
        v-if="actions.includes('windsurf')"
        icon="i-simple-icons-windsurf"
        color="neutral"
        variant="outline"
        size="sm"
        :label="t('prose.prompt.openIn', { name: 'Windsurf' })"
        @click="openInWindsurf"
      />

      <UButton
        v-if="actions.includes('claude')"
        icon="i-simple-icons-claude"
        color="neutral"
        variant="outline"
        size="sm"
        :label="t('prose.prompt.openIn', { name: 'Claude' })"
        @click="openInClaude"
      />
    </div>
  </div>
</template>
