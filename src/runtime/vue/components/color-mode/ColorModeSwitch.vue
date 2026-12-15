<script lang="ts">
import type { SwitchProps } from '../../../components/Switch.vue'

export interface ColorModeSwitchProps extends Omit<SwitchProps, 'checkedIcon' | 'uncheckedIcon' | 'modelValue' | 'defaultChecked'> {
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useForwardAssignedProps } from '../../../composables/useForwardProps'
import { useColorMode } from '#imports'
import { useLocale } from '../../../composables/useLocale'
import USwitch from '../../../components/Switch.vue'
import { useThemeConfig } from '../../../composables/useComponentProps'

defineOptions({ inheritAttrs: false })

const props = defineProps<ColorModeSwitchProps>()

const { t } = useLocale()
const colorMode = useColorMode()
const appConfig = useThemeConfig()

const switchProps = useForwardAssignedProps(props)

const isDark = computed({
  get() {
    return colorMode.value === 'dark'
  },
  set(_isDark: boolean) {
    colorMode.preference = _isDark ? 'dark' : 'light'
  }
})
</script>

<template>
  <USwitch
    v-model="isDark"
    :checked-icon="appConfig.ui.icons.dark"
    :unchecked-icon="appConfig.ui.icons.light"
    v-bind="{
      ...switchProps,
      'aria-label': isDark ? t('colorMode.switchToLight') : t('colorMode.switchToDark'),
      ...$attrs
    }"
  />
</template>
