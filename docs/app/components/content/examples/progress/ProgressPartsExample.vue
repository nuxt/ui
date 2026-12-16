<script setup lang="ts">
import { Progress, ProgressLabel, ProgressValue, ProgressTrack, ProgressIndicator } from '@nuxt/ui/progress'
</script>

<template>
  <Progress :value="40" class="w-80">
    <div class="flex justify-between">
      <ProgressLabel>Uploading</ProgressLabel>
      <ProgressValue />
    </div>

    <ProgressTrack>
      <ProgressIndicator />
    </ProgressTrack>
  </Progress>
</template>
