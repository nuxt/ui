<script setup lang="ts">
import { TimeInput, TimeInputSegment, TimeInputLeading } from '@nuxt/ui/time-input'
</script>

<template>
  <TimeInput v-slot="{ state }" default-value="09:30" leading aria-label="Alarm">
    <TimeInputLeading>
      <UIcon name="i-lucide-alarm-clock" class="size-5 text-faint" />
    </TimeInputLeading>

    <TimeInputSegment v-for="segment in state.segments" :key="segment.key" :segment="segment" />
  </TimeInput>
</template>
