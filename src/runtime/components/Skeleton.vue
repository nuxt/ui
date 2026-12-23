<script lang="ts">
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/skeleton'
import type { ComponentConfig } from '../types/tv'

type Skeleton = ComponentConfig<typeof theme, AppConfig, 'skeleton'>

export interface SkeletonProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  class?: any
  ui?: Skeleton['slots']
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { tv } from '../utils/tv'
import { useLocale } from '../composables/useLocale'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'

const _props = defineProps<SkeletonProps>()

const props = useComponentProps('skeleton', _props, theme)

const { t } = useLocale()
const overrides = useComponentOverrides((ui: Skeleton['AppConfig']['ui']) => ui.skeleton)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <Primitive
    :as="props.as"
    aria-busy="true"
    :aria-label="t('skeleton.label')"
    aria-live="polite"
    role="alert"
    data-slot="skeleton"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
  >
    <slot />
  </Primitive>
</template>
