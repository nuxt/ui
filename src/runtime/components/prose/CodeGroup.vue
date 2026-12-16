<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../../types/tv'
import theme from '../../theme/prose/code-group'

type ProseCodeGroup = ComponentConfig<typeof theme, AppConfig, 'codeGroup', 'ui.prose'>

export interface ProseCodeGroupProps {
  /**
   * The default tab to select.
   * @example '1'
   */
  defaultValue?: string
  /**
   * Sync the selected tab with a local storage key.
   */
  sync?: string
  class?: any
  ui?: ProseCodeGroup['slots']
}

export interface ProseCodeGroupSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed, watch, onMounted, onBeforeUnmount, ref, onBeforeUpdate } from 'vue'
import { createLocalStorage } from '@ui-sdk/core'
import { Tabs, TabsList, TabsIndicator, TabsTab, TabsPanel } from '@ui-sdk/vue/tabs'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { omit, omitObjectAttrs, omitUnsafeAttrs } from '../../utils'
import { tv } from '../../utils/tv'
import { tabs } from '@ui-sdk/core/tabs'
import { usePartClasses } from '../../utils/parts'
import UCodeIcon from './CodeIcon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ProseCodeGroupProps>(), {
  defaultValue: '0'
})
const slots = defineSlots<ProseCodeGroupSlots>()

const props = useComponentProps('prose.codeGroup', _props, theme)

const model = defineModel<string>()

const overrides = useComponentOverrides((ui: ProseCodeGroup['AppConfig']['ui']) => ui.prose?.codeGroup)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

// The parts take the classes of their theme slot from here
usePartClasses([tabs], () => ui.value, () => props.ui)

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
    label: slot.props?.filename || slot.props?.label || `${index}`,
    icon: slot.props?.icon,
    component: slot
  }
}

// The tabs stay controlled: a value synced after mount would otherwise switch them from uncontrolled
const value = computed(() => model.value ?? props.defaultValue)

// Every code group with the same `sync` key shows the same tab, on the page and in other tabs, and keeps it on the next visit
let unsubscribe: (() => void) | undefined

onMounted(() => {
  if (!props.sync) {
    return
  }

  const storage = createLocalStorage(`code-group-${props.sync}`)

  const saved = storage.get()
  if (saved) {
    model.value = saved
  }

  unsubscribe = storage.subscribe((value) => {
    if (value) {
      model.value = value
    }
  })

  watch(model, (value) => {
    if (value) {
      storage.set(value)
    }
  })
})

onBeforeUnmount(() => unsubscribe?.())

onBeforeUpdate(() => rerenderCount.value++)
</script>

<template>
  <Tabs
    :value="value"
    :class="props.class"
    v-bind="omit(omitUnsafeAttrs(omitObjectAttrs($attrs)), ['aria-label', 'aria-labelledby'])"
    @update:value="model = $event ?? undefined"
  >
    <TabsList :aria-label="($attrs['aria-label'] as string)" :aria-labelledby="($attrs['aria-labelledby'] as string)">
      <TabsIndicator />

      <TabsTab v-for="(item, index) of items" :key="index" :value="String(index)">
        <UCodeIcon :icon="item.icon" :filename="item.label" :class="ui.tabIcon({ class: props.ui?.tabIcon })" />

        <span :class="ui.label({ class: props.ui?.label })">{{ item.label }}</span>
      </TabsTab>
    </TabsList>

    <TabsPanel v-for="(item, index) of items" :key="index" :value="String(index)" keep-mounted>
      <component :is="item.component" hide-header />
    </TabsPanel>
  </Tabs>
</template>
