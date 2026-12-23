<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/prose/accordion'
import type { AccordionProps } from '../Accordion.vue'
import type { ComponentConfig } from '../../types/tv'

type ProseAccordion = ComponentConfig<typeof theme, AppConfig, 'accordion', 'ui.prose'>

export interface ProseAccordionProps {
  /**
   * Whether several items can be open at the same time.
   * @defaultValue true
   */
  multiple?: boolean
  /**
   * The item or items open by default.
   * @example ['0']
   */
  defaultValue?: string | string[]
  class?: any
  ui?: ProseAccordion['slots'] & AccordionProps['ui']
}

export interface ProseAccordionSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed, ref, onBeforeUpdate } from 'vue'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { omit, omitObjectAttrs, transformUI } from '../../utils'
import { tv } from '../../utils/tv'
import UAccordion from '../Accordion.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ProseAccordionProps>(), {
  multiple: true
})
const slots = defineSlots<ProseAccordionSlots>()

const props = useComponentProps('prose.accordion', _props, theme)

const model = defineModel<string[]>()

// The accordion takes a list, markdown may give one value
const openByDefault = computed(() => props.defaultValue === undefined ? undefined : [props.defaultValue].flat())

const overrides = useComponentOverrides((ui: ProseAccordion['AppConfig']['ui']) => ui.prose?.accordion)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value))

const rerenderCount = ref(1)

const items = computed<{
  index: number
  label: string
  icon: string
  component: any
}[]>(() => {
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  rerenderCount.value
  return slots.default?.()?.flatMap(transformSlot).filter(Boolean) || []
})

function transformSlot(slot: any, index: number) {
  if (typeof slot.type === 'symbol') {
    return slot.children?.map(transformSlot)
  }

  return {
    index,
    label: slot.props?.label || `${index}`,
    description: slot.props?.description,
    icon: slot.props?.icon,
    component: slot
  }
}

onBeforeUpdate(() => rerenderCount.value++)
</script>

<template>
  <UAccordion
    v-model="model"
    :multiple="props.multiple"
    :default-value="openByDefault"
    :items="items"
    keep-mounted
    :class="props.class"
    :ui="transformUI(ui(), props.ui)"
    v-bind="omitObjectAttrs(omit($attrs, ['items']))"
  >
    <template #panel="{ item }">
      <component :is="item.component" />
    </template>
  </UAccordion>
</template>
