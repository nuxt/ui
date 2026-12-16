<script setup lang="ts">
import { Meter, MeterLabel, MeterValue, MeterTrack, MeterIndicator } from '@nuxt/ui/meter'
</script>

<template>
  <Meter :value="68" class="w-80">
    <MeterTrack>
      <MeterIndicator />
    </MeterTrack>

    <MeterLabel class="text-muted font-normal">
      Storage used
    </MeterLabel>
    <MeterValue />
  </Meter>
</template>
