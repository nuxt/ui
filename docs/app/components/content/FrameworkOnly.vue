<script setup lang="ts">
import { Slot } from '#ui/utils/primitive'
</script>

<template>
  <Slot class="nuxt-only">
    <slot name="nuxt" />
  </Slot>
  <Slot class="vue-only">
    <slot name="vue" />
  </Slot>
</template>
