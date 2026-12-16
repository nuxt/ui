<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { AvatarOptions, AvatarFallbackProps, AvatarLoadingStatus, AvatarLoadingStatusChangeReason } from '@ui-sdk/vue/avatar'
import theme from '../theme/avatar'
import type { ChipProps } from './Chip.vue'
import type { IconProps } from './Icon.vue'
import type { ImgHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Avatar = ComponentConfig<typeof theme, AppConfig, 'avatar'>

export type { AvatarLoadingStatus, AvatarLoadingStatusChangeReason, AvatarState, AvatarFallbackProps } from '@ui-sdk/vue/avatar'

export interface AvatarProps extends Omit<AvatarOptions, 'onLoadingStatusChange'>, Pick<AvatarFallbackProps, 'delay'>, /** @vue-ignore */ Omit<ImgHTMLAttributes, 'src' | 'alt'> {
  /**
   * The element each part should render as. A single value is the root.
   * `img` also takes a component, `NuxtImg` by default when `@nuxt/image` is installed.
   * @defaultValue 'span'
   */
  as?: PartTag | { root?: PartTag, img?: any }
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

export interface AvatarEmits {
  loadingStatusChange: [status: AvatarLoadingStatus, details: ChangeDetails<AvatarLoadingStatusChangeReason>]
}

export interface AvatarSlots {
  default?(props: { loadingStatus: AvatarLoadingStatus }): VNode[]
}
</script>

<script setup lang="ts">
import { computed, mergeProps, useAttrs } from 'vue'
import { Avatar as AvatarRoot, AvatarImage, AvatarFallback } from '@ui-sdk/vue/avatar'
import ImageComponent from '#build/ui-image-component'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useAvatarGroup } from '../composables/useAvatarGroup'
import { usePrefix } from '../composables/usePrefix'
import { resolveAs } from '../utils'
import { Primitive } from '../utils/primitive'
import { tv } from '../utils/tv'
import { useAvatarParts } from '../parts/avatar'
import UIcon from './Icon.vue'
import UChip from './Chip.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<AvatarProps>()
const emits = defineEmits<AvatarEmits>()
defineSlots<AvatarSlots>()

const attrs = useAttrs()

const props = useComponentProps('avatar', _props, theme)

// eslint-disable-next-line vue/no-dupe-keys
const as = computed(() => resolveAs<{ root: PartTag, img?: any }>(props.as, { root: 'span' }))

// The image's element: `NuxtImg` when `@nuxt/image` is installed, or what `as.img` asks for
const imageAs = computed(() => as.value.img ?? ImageComponent)

const fallback = computed(() => props.text || Array.from((props.alt || '').split(' ').map(word => Array.from(word)[0] ?? '').join('')).slice(0, 2).join(''))

// Initials and an icon drawn from `alt` say nothing to a screen reader, so the fallback reads the `alt` instead
const named = computed(() => !props.text && !!props.alt)
const prefix = usePrefix()

const overrides = useComponentOverrides((ui: Avatar['AppConfig']['ui']) => ui.avatar)

const { size, color } = useAvatarGroup(_props)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: size.value ?? props.size,
  color: color.value ?? props.color
}))

// The parts take the classes of their theme slot from here
useAvatarParts(ui, () => props.ui, ['root'])

const rootClass = computed(() => ui.value.root({ class: [props.ui?.root, props.class] }))

const sizePx = computed(() => {
  const sizeClass = (rootClass.value || '').split(' ').find(c => /^size-\d+(?:\.\d+)?$/.test(c))
  if (sizeClass) {
    const num = Number.parseFloat(sizeClass.split('-')[1] ?? '')
    if (!Number.isNaN(num)) return num * 4
  }

  return undefined
})

// The attributes of the image: the native ones and the props of its component, like `NuxtImg`'s `provider`.
// Every other attribute goes to the root, which stays the element a tooltip or a click binds to while the fallback shows.
const IMAGE_ATTRS = ['srcset', 'sizes', 'crossorigin', 'referrerpolicy', 'decoding', 'loading', 'fetchpriority', 'usemap', 'ismap', 'width', 'height', 'elementtiming', 'onload', 'onerror']
const normalize = (key: string) => key.replace(/-/g, '').toLowerCase()
const imageAttrs = computed(() => {
  const componentProps = typeof imageAs.value === 'object' ? imageAs.value?.props : undefined
  return new Set([...IMAGE_ATTRS, ...(Array.isArray(componentProps) ? componentProps : Object.keys(componentProps ?? {})).map(normalize)])
})

function attrsOf(part: 'root' | 'image') {
  const result: Record<string, unknown> = {}
  for (const key in attrs) {
    if (imageAttrs.value.has(normalize(key)) === (part === 'image')) {
      result[key] = attrs[key]
    }
  }
  return result
}

function onLoadingStatusChange(status: AvatarLoadingStatus, details: ChangeDetails<AvatarLoadingStatusChangeReason>) {
  emits('loadingStatusChange', status, details)
}
</script>

<template>
  <AvatarRoot :debug="props.debug" @loading-status-change="onLoadingStatusChange">
    <template #render="{ props: part, children }">
      <component :is="as.root" v-bind="mergeProps(part, attrsOf('root'))" :class="rootClass" :style="props.style">
        <component :is="children" />

        <UChip
          v-if="props.chip"
          as="span"
          inset
          v-bind="typeof props.chip === 'object' ? props.chip : {}"
          data-slot="avatar-chip"
          :class="ui.chip({ class: props.ui?.chip })"
        />
      </component>
    </template>

    <AvatarImage
      v-if="props.src"
      :src="props.src"
      :alt="props.alt"
      :width="sizePx"
      :height="sizePx"
      v-bind="attrsOf('image')"
    >
      <template v-if="imageAs !== 'img'" #render="{ props: part }">
        <Primitive :as="imageAs" v-bind="part" />
      </template>
    </AvatarImage>

    <AvatarFallback v-slot="{ state }" :delay="props.delay">
      <slot :loading-status="state.loadingStatus">
        <template v-if="named">
          <UIcon v-if="props.icon" :name="props.icon" data-slot="avatar-icon" :class="ui.icon({ class: props.ui?.icon })" />
          <span v-else aria-hidden="true">{{ fallback }}</span>
          <span :class="prefix('sr-only')">{{ props.alt }}</span>
        </template>
        <UIcon v-else-if="props.icon" :name="props.icon" data-slot="avatar-icon" :class="ui.icon({ class: props.ui?.icon })" />
        <template v-else>
          {{ fallback || '&nbsp;' }}
        </template>
      </slot>
    </AvatarFallback>
  </AvatarRoot>
</template>
