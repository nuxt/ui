<script setup lang="ts">
import { DateInput, DateInputSegment } from '@nuxt/ui/date-input'
</script>

<template>
  <DateInput v-slot="{ state }" default-value="2026-11-02" aria-label="Start date">
    <template v-for="segment in state.segments" :key="segment.key">
      <DateInputSegment v-if="segment.editable" :segment="segment" />
      <DateInputSegment v-else :segment="segment">
        –
      </DateInputSegment>
    </template>
  </DateInput>
</template>
