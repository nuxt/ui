<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/prose/pre'
import type { IconProps } from '../Icon.vue'
import type { ButtonProps } from '../Button.vue'
import type { ComponentConfig } from '../../types/tv'

type ProsePre = ComponentConfig<typeof theme, AppConfig, 'pre', 'ui.prose'>

type CopyKeys = 'color' | 'variant' | 'size' | 'icon' | 'square' | 'class' | 'ui'

export interface ProsePreProps {
  icon?: IconProps['name']
  code?: string
  language?: string
  filename?: string
  highlights?: number[]
  hideHeader?: boolean
  meta?: string
  /**
   * Display a button to copy the code to the clipboard.
   * `{ size: 'sm', color: 'neutral', variant: 'outline' }`{lang="ts-type"}
   * @defaultValue true
   */
  copy?: boolean | Pick<ButtonProps, CopyKeys>
  class?: any
  ui?: ProsePre['slots']
}

export interface ProsePreSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import { useClipboard } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../../composables/useComponentProps'
import { useLocale } from '../../composables/useLocale'
import { omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'
import UCodeIcon from './CodeIcon.vue'
import UButton from '../Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ProsePreProps>(), {
  copy: true
})

defineSlots<ProsePreSlots>()

const props = useComponentProps('prose.pre', _props, theme)

const { t } = useLocale()
const { copy: copyToClipboard, copied } = useClipboard()
const appConfig = useThemeConfig() as ProsePre['AppConfig']
const overrides = useComponentOverrides((ui: ProsePre['AppConfig']['ui']) => ui.prose?.pre)

const baseRef = useTemplateRef('baseRef')

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  filename: !!props.filename,
  copy: !!props.copy
}))

const copyKeys: string[] = ['color', 'variant', 'size', 'icon', 'square', 'class', 'ui'] satisfies CopyKeys[]
// Only the options set on `copy`, so an absent one keeps the button's default
const copyProps = computed(() => typeof props.copy === 'object' ? Object.fromEntries(Object.entries(props.copy).filter(([key]) => copyKeys.includes(key))) : {})

function copyCode() {
  const code = props.code ?? baseRef.value?.textContent ?? ''

  copyToClipboard(code)
}
</script>

<template>
  <div :class="ui.root({ class: props.ui?.root })" v-bind="omitObjectAttrs($attrs)">
    <div v-if="props.filename && !props.hideHeader" :class="ui.header({ class: props.ui?.header })">
      <UCodeIcon :icon="props.icon" :filename="props.filename" :class="ui.icon({ class: props.ui?.icon })" />

      <span :class="ui.filename({ class: props.ui?.filename })">{{ props.filename }}</span>
    </div>

    <UButton
      v-if="props.copy"
      :icon="copied ? appConfig.ui.icons.copyCheck : appConfig.ui.icons.copy"
      color="neutral"
      variant="ghost"
      size="xs"
      :aria-label="t('prose.pre.copy')"
      v-bind="copyProps"
      :class="ui.copy({ class: props.ui?.copy })"
      @click="copyCode"
    />

    <pre ref="baseRef" :class="ui.base({ class: [props.ui?.base, props.class] })" v-bind="omitObjectAttrs($attrs)"><slot /></pre>
  </div>
</template>
