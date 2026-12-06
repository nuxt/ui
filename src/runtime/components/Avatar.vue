<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '#build/ui/avatar'
import type { ChipProps } from './Chip.vue'
import type { IconProps } from './Icon.vue'
import type { ImgHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type Avatar = ComponentConfig<typeof theme, AppConfig, 'avatar'>

export interface AvatarProps extends /** @vue-ignore */ Omit<ImgHTMLAttributes, 'src' | 'alt'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'span'
   */
  as?: any | { root?: any, img?: any }
  src?: string
  alt?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  text?: string
  /**
   * @defaultValue 'md'
   */
  size?: Avatar['variants']['size']
  /**
   * @defaultValue 'neutral'
   */
  color?: Avatar['variants']['color']
  chip?: boolean | ChipProps
  class?: any
  style?: any
  ui?: Avatar['slots']
}

export interface AvatarSlots {
  default?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Primitive, Slot } from 'reka-ui'
import { useAppConfig } from '#imports'
import ImageComponent from '#build/ui-image-component'
import { useComponentProps } from '../composables/useComponentProps'
import { useAvatarGroup } from '../composables/useAvatarGroup'
import { resolveAs } from '../utils'
import { tv } from '../utils/tv'
import UIcon from './Icon.vue'
import UChip from './Chip.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<AvatarProps>()

const props = useComponentProps('avatar', _props)

// eslint-disable-next-line vue/no-dupe-keys
const as = computed(() => resolveAs<{ root: any, img?: any }>(props.as, { root: 'span' }))

// Iterate over code points instead of UTF-16 code units: `charAt` splits an emoji surrogate
// pair and renders a replacement glyph (e.g. `alt="Rémi 👌"` used to render `R`).
const initials = (alt: string) => Array.from(alt.split(' ').map(word => Array.from(word)[0] || '').join('')).slice(0, 2).join('')

const fallback = computed(() => props.text || initials(props.alt || ''))

const appConfig = useAppConfig() as Avatar['AppConfig']

const { size, color } = useAvatarGroup(_props)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv({ extend: theme, ...(appConfig.ui?.avatar || {}) })({
  size: size.value ?? props.size,
  color: color.value ?? props.color
}))

const rootClass = computed(() => ui.value.root({ class: [props.ui?.root, props.class] }))

const sizePx = computed(() => {
  const sizeClass = (rootClass.value || '').split(' ').find(c => /^size-\d+$/.test(c))
  if (sizeClass) {
    const num = Number.parseFloat(sizeClass.split('-')[1] ?? '')
    if (!Number.isNaN(num)) return num * 4
  }

  return null
})

const error = ref(false)

watch(() => props.src, () => {
  if (error.value) {
    error.value = false
  }
})

function onError() {
  error.value = true
}
</script>

<template>
  <component
    :is="props.chip ? UChip : Primitive"
    :as="as.root"
    v-bind="props.chip ? (typeof props.chip === 'object' ? { inset: true, ...props.chip } : { inset: true }) : {}"
    :data-slot="($attrs['data-slot'] as string | undefined) ?? 'root'"
    :class="rootClass"
    :style="props.style"
  >
    <component
      :is="as.img || ImageComponent"
      v-if="props.src && !error"
      :src="props.src"
      :alt="props.alt"
      :width="sizePx"
      :height="sizePx"
      v-bind="$attrs"
      data-slot="image"
      :class="ui.image({ class: props.ui?.image })"
      @error="onError"
    />

    <Slot v-else v-bind="{ ...$attrs, 'data-slot': undefined }">
      <slot>
        <UIcon v-if="props.icon" :name="props.icon" data-slot="icon" :class="ui.icon({ class: props.ui?.icon })" />
        <span v-else data-slot="fallback" :class="ui.fallback({ class: props.ui?.fallback })">{{ fallback || '&nbsp;' }}</span>
      </slot>
    </Slot>
  </component>
</template>
