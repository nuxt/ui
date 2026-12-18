<script setup lang="ts">
import { omitObjectAttrs } from '../../utils'
import UIcon from '../Icon.vue'

// Markdown binds JSON objects as attributes, only its strings reach the icon
defineOptions({ inheritAttrs: false })

defineProps<{ name: string }>()
</script>

<template>
  <UIcon :name="name" v-bind="omitObjectAttrs($attrs)" />
</template>
