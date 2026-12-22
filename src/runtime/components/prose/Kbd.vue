<script setup lang="ts">
import { omitObjectAttrs } from '../../utils'
import UKbd from '../Kbd.vue'

// Markdown binds JSON objects as attributes, only its strings reach the kbd
defineOptions({ inheritAttrs: false })
</script>

<template>
  <UKbd v-bind="omitObjectAttrs($attrs)">
    <slot />
  </UKbd>
</template>
