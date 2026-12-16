<script lang="ts">
import type { RuntimeOptions } from '@nuxt/icon'

export interface IconProps {
  name: string | any
  mode?: 'svg' | 'css'
  size?: string | number
  customize?: RuntimeOptions['customize'] | boolean | null
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useForwardAssignedProps } from '../composables/useForwardProps'
import NuxtIcon from '@nuxt/icon/runtime/components/index.js'
import { isUnsafeComponent } from '../utils'

const props = defineProps<IconProps>()

const iconProps = useForwardAssignedProps(computed(() => ({ mode: props.mode, size: props.size, customize: props.customize })))
</script>

<template>
  <NuxtIcon v-if="typeof name === 'string'" :name="name" v-bind="iconProps" />
  <component :is="name" v-else-if="!isUnsafeComponent(name)" />
</template>
