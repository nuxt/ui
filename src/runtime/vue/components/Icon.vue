<script lang="ts">
import type { IconifyRenderMode } from '@iconify/vue'
import type { IconProps } from '../../components/Icon.vue'

type CustomizeFn = Exclude<IconProps['customize'], boolean | null | undefined>
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Icon as IconifyIcon, iconLoaded } from '@iconify/vue'
import { useAppConfig } from '#imports'
import { isUnsafeComponent } from '../../utils'

const props = withDefaults(defineProps<IconProps>(), { customize: undefined })

const appConfig = useAppConfig()

function resolveCustomizeFn(
  customize: IconProps['customize'],
  globalCustomize: CustomizeFn | undefined
): CustomizeFn | undefined {
  if (customize === false) return undefined
  if (customize === true || customize == null) return globalCustomize
  return customize
}

const mode = computed(() => {
  const mode = props.mode || appConfig.icon?.mode
  if (mode === 'css') return 'style'
  return mode as IconifyRenderMode
})

const size = computed(() => props.size || appConfig.icon?.size)

const customize = computed(() => resolveCustomizeFn(props.customize, appConfig.icon?.customize))

const icon = computed(() => typeof props.name === 'string' ? props.name.replace(/^i-/, '') : '')

// `@iconify/vue` only resolves icon data in `setup()` when `ssr` is set. Only opt in for icons
// already in memory (bundled) so the others keep loading from the API on mount.
const ssr = computed(() => iconLoaded(icon.value))
</script>

<template>
  <IconifyIcon
    v-if="typeof name === 'string'"
    :icon="icon"
    :mode="mode"
    :width="size"
    :height="size"
    :customise="customize"
    :ssr="ssr"
  />
  <component :is="name" v-else-if="!isUnsafeComponent(name)" />
</template>
