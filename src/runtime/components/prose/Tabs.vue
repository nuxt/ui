<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '#build/ui/prose/tabs'
import type { TabsProps } from '../Tabs.vue'
import type { ComponentConfig } from '../../types/tv'

type ProseTabs = ComponentConfig<typeof theme, AppConfig, 'tabs', 'ui.prose'>

export interface ProseTabsProps {
  /**
   * The default tab to select.
   * @example '1'
   */
  defaultValue?: string
  /**
   * Sync the selected tab with a local storage key.
   */
  sync?: string
  /**
   * The hash to scroll to when the tab is selected.
   */
  hash?: string
  class?: any
  ui?: ProseTabs['slots'] & TabsProps['ui']
}

export interface ProseTabsSlots {
  default(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed, watch, onMounted, ref, onBeforeUpdate, useAttrs } from 'vue'
import { useState, useAppConfig } from '#imports'
import { useComponentProps } from '../../composables/useComponentProps'
import { get, omit, transformUI } from '../../utils'
import { tv } from '../../utils/tv'
import UTabs from '../Tabs.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ProseTabsProps>(), {
  defaultValue: '0'
})
const slots = defineSlots<ProseTabsSlots>()
const attrs = useAttrs()

const props = useComponentProps('prose.tabs', _props)

const model = defineModel<string>()

const appConfig = useAppConfig() as ProseTabs['AppConfig']

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv({ extend: theme, ...(appConfig.ui?.prose?.tabs || {}) }))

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

onMounted(() => {
  if (props.sync) {
    const syncKey = `tabs-${props.sync}`
    const syncValue = useState<string>(syncKey, () => localStorage.getItem(syncKey) as string)

    // Same value as in `UTabs`, which gets `value-key` from the attributes
    const valueKey = () => (attrs.valueKey ?? attrs['value-key'] ?? 'value') as string
    const hasSyncedTab = () => items.value.some((item, index) => (get(item, valueKey()) ?? String(index)) === syncValue.value)

    // A group without that tab keeps its own selection
    watch(() => hasSyncedTab() && syncValue.value, (value) => {
      if (!value) return

      model.value = value
    }, { immediate: true })

    watch(model, () => {
      if (!model.value) return

      syncValue.value = model.value
      localStorage.setItem(syncKey, model.value)
    })
  }
})

async function onUpdateModelValue() {
  if (props.hash) {
    const hash = props.hash.startsWith('#') ? props.hash : `#${props.hash}`
    setTimeout(() => {
      document.querySelector(hash)?.scrollIntoView()
    }, 200)
  }
}

onBeforeUpdate(() => rerenderCount.value++)
</script>

<template>
  <UTabs
    v-model="model"
    color="primary"
    variant="link"
    :items="items"
    :class="props.class"
    :unmount-on-hide="false"
    :ui="transformUI(ui(), props.ui)"
    v-bind="omit($attrs, ['items'])"
    @update:model-value="onUpdateModelValue"
  >
    <template #content="{ item }">
      <component :is="item.component" />
    </template>
  </UTabs>
</template>
