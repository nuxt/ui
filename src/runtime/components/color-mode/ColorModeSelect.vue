<script lang="ts">
import type { SelectProps, SelectItemObject } from '../Select.vue'

export interface ColorModeSelectProps extends Omit<SelectProps<SelectItemObject[]>, 'icon' | 'items' | 'modelValue' | 'defaultValue' | 'multiple' | 'itemToValue' | 'itemToLabel' | 'isItemEqualToValue'> {
}
</script>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { useForwardAssignedProps } from '../../composables/useForwardProps'
import { useColorMode } from '#imports'
import { useLocale } from '../../composables/useLocale'
import { formFieldInjectionKey } from '../../composables/useFormField'
import USelect from '../Select.vue'
import { useThemeConfig } from '../../composables/useComponentProps'

defineOptions({ inheritAttrs: false })

const props = defineProps<ColorModeSelectProps>()

const { t } = useLocale()
// Named after the color mode, unless a Field around names it with its label
const inField = !!inject(formFieldInjectionKey, undefined)
const colorMode = useColorMode()
const appConfig = useThemeConfig()

const selectProps = useForwardAssignedProps(props)

const items = computed(() => [
  { label: t('colorMode.system'), value: 'system', icon: appConfig.ui.icons.system },
  { label: t('colorMode.light'), value: 'light', icon: appConfig.ui.icons.light },
  { label: t('colorMode.dark'), value: 'dark', icon: appConfig.ui.icons.dark }
])

const preference = computed({
  get() {
    return items.value.some(option => option.value === colorMode.preference) ? colorMode.preference : 'system'
  },
  set(value: string | null) {
    if (value) {
      colorMode.preference = value
    }
  }
})

const icon = computed(() => items.value.find(option => option.value === preference.value)?.icon)
</script>

<template>
  <ClientOnly v-if="!colorMode?.forced">
    <USelect
      v-model="preference"
      :icon="icon"
      v-bind="{ 'aria-label': inField ? undefined : t('colorMode.label'), ...(selectProps as any), ...$attrs }"
      :items="items"
    />

    <template #fallback>
      <USelect
        :icon="items[0]?.icon"
        :model-value="items[0]?.value"
        v-bind="{ 'aria-label': inField ? undefined : t('colorMode.label'), ...(selectProps as any), ...$attrs }"
        :items="items"
        disabled
      />
    </template>
  </ClientOnly>
</template>
