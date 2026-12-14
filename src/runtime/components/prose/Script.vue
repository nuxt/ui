<script setup lang="ts">
import { omitObjectAttrs } from '../../utils'

defineOptions({ inheritAttrs: false })

defineProps<{
  src: string
}>()

const isDev = import.meta.dev
</script>

<template>
  <div v-if="isDev" v-bind="omitObjectAttrs($attrs)">
    Rendering the <code>script</code> element is dangerous and is disabled by default. Consider implementing your own <code>ProseScript</code> element to have control over script rendering.
  </div>
</template>
