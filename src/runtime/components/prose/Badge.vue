<script setup lang="ts">
import { omitObjectAttrs } from '../../utils'
import UBadge from '../Badge.vue'

// Markdown binds JSON objects as attributes, only its strings reach the badge
defineOptions({ inheritAttrs: false })
</script>

<template>
  <UBadge v-bind="omitObjectAttrs($attrs)">
    <slot mdc-unwrap="p" />
  </UBadge>
</template>
