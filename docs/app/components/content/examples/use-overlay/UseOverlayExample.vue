<script setup lang="ts">
import { LazyUseOverlayDialogExample } from '#components'

const overlay = useOverlay()

const modal = overlay.create(LazyUseOverlayDialogExample)
</script>

<template>
  <UButton label="Open modal" @click="modal.open()" />
</template>
