<script setup lang="ts">
import type { AvatarEmits } from '@nuxt/ui'

const status = ref<AvatarEmits['loadingStatusChange'][0]>('idle')
</script>

<template>
  <div class="flex items-center gap-3">
    <UAvatar
      src="https://github.com/benjamincanac.png"
      alt="Benjamin Canac"
      size="lg"
      class="data-[loading-status=loaded]:ring-2 data-[loading-status=loaded]:ring-success"
      @loading-status-change="status = $event"
    />

    <UBadge :label="status" color="neutral" variant="outline" />
  </div>
</template>
