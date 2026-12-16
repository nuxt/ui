<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { SeparatorOptions } from '@ui-sdk/vue/separator'
import theme from '../theme/separator'
import type { AvatarProps } from './Avatar.vue'
import type { IconProps } from './Icon.vue'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Separator = ComponentConfig<typeof theme, AppConfig, 'separator'>

export type { SeparatorOrientation, SeparatorState } from '@ui-sdk/vue/separator'

export interface SeparatorProps extends Omit<SeparatorOptions, 'orientation'> {
  /**
   * The element the separator renders as.
   * @defaultValue 'div'
   */
  as?: PartTag
  /** Display a label on the separator. */
  label?: string
  /**
   * Display an icon on the separator.
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /** Display an avatar on the separator. */
  avatar?: AvatarProps
  /**
   * @defaultValue 'neutral'
   */
  color?: Separator['variants']['color']
  /**
   * @defaultValue 'xs'
   */
  size?: Separator['variants']['size']
  /**
   * @defaultValue 'solid'
   */
  type?: Separator['variants']['type']
  /**
   * Which way the line runs. A vertical separator divides items in a row.
   * @defaultValue 'horizontal'
   */
  orientation?: Separator['variants']['orientation']
  /**
   * The position of the content.
   * @defaultValue 'center'
   */
  position?: Separator['variants']['position']
  class?: any
  ui?: Separator['slots']
}

export interface SeparatorSlots {
  default?(props: { ui: Separator['ui'] }): VNode[]
}
</script>

<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { Separator as Root } from '@ui-sdk/vue/separator'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { isUnsafeAs } from '../utils'
import { tv } from '../utils/tv'
import { useSeparatorParts } from '../parts/separator'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<SeparatorProps>(), {
  orientation: 'horizontal',
  position: 'center'
})
const slots = defineSlots<SeparatorSlots>()

const props = useComponentProps('separator', _props, theme)

const overrides = useComponentOverrides((ui: Separator['AppConfig']['ui']) => ui.separator)

const rootProps = useForwardProps(props, ['decorative', 'orientation', 'debug'])

const tag = computed(() => props.as && !isUnsafeAs(props.as) ? props.as : 'div')

// UI SDK's part sets its own `data-slot`: the one a caller gives the separator wins, like the `auth-form-separator` of an AuthForm
const attrs = useAttrs()

const [DefineContainer, ReuseContainer] = createReusableTemplate()

const hasContent = computed(() => !!(props.label || props.icon || props.avatar || slots.default))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: props.color,
  orientation: props.orientation,
  size: props.size,
  position: props.position,
  type: props.type
}))

// The parts take the classes of their theme slot from here
useSeparatorParts(ui, () => props.ui)
</script>

<template>
  <DefineContainer>
    <div data-slot="separator-container" :class="ui.container({ class: props.ui?.container })">
      <slot :ui="ui">
        <span v-if="props.label" data-slot="separator-label" :class="ui.label({ class: props.ui?.label })">{{ props.label }}</span>
        <UIcon v-else-if="props.icon" :name="props.icon" data-slot="separator-icon" :class="ui.icon({ class: props.ui?.icon })" />
        <UAvatar v-else-if="props.avatar" size="3xs" v-bind="props.avatar" data-slot="separator-avatar" :class="ui.avatar({ class: props.ui?.avatar })" />
      </slot>
    </div>
  </DefineContainer>

  <Root v-bind="rootProps" :class="props.class">
    <template #render="{ props: part }">
      <component :is="tag" data-slot="separator" v-bind="{ ...attrs, ...part, 'data-slot': attrs['data-slot'] ?? 'separator' }">
        <ReuseContainer v-if="hasContent && props.position === 'start'" />

        <div data-slot="separator-border" :class="ui.border({ class: props.ui?.border })" />

        <template v-if="hasContent && props.position === 'center'">
          <ReuseContainer />

          <div data-slot="separator-border" :class="ui.border({ class: props.ui?.border })" />
        </template>

        <ReuseContainer v-if="hasContent && props.position === 'end'" />
      </component>
    </template>
  </Root>
</template>
