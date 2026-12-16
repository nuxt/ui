<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../../types/tv'
import theme from '../../theme/prose/h4'

type ProseH4 = ComponentConfig<typeof theme, AppConfig, 'h4', 'ui.prose'>

export interface ProseH4Props {
  id?: string
  /**
   * Wrap the heading in an anchor link when an `id` is present.
   * `@nuxt/content` and `@nuxtjs/mdc` enable this for H2–H4 by default.
   * @defaultValue false
   */
  anchor?: boolean
  class?: any
  ui?: ProseH4['slots']
}

export interface ProseH4Slots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { omitObjectAttrs } from '../../utils'
import { tv } from '../../utils/tv'

defineOptions({ inheritAttrs: false })

const _props = defineProps<ProseH4Props>()

defineSlots<ProseH4Slots>()

const props = useComponentProps('prose.h4', _props, theme)

const overrides = useComponentOverrides((ui: ProseH4['AppConfig']['ui']) => ui.prose?.h4)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

const generate = computed(() => !!props.id && !!props.anchor)
</script>

<template>
  <h4 :id="props.id" :class="ui.root({ class: [props.ui?.root, props.class] })" v-bind="omitObjectAttrs($attrs)">
    <a v-if="props.id && generate" :href="`#${props.id}`" :class="ui.link({ class: props.ui?.link })">
      <slot />
    </a>
    <slot v-else />
  </h4>
</template>
