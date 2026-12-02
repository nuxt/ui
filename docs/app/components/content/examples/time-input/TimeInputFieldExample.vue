<script setup lang="ts">
import { Time } from '@internationalized/date'

const time = shallowRef(new Time(12, 30, 0))
</script>

<template>
  <UField label="Time" help="Specify the time" required>
    <UTimeInput v-model="time" />
  </UField>
</template>
