<script setup lang="ts">
const group = useTemplateRef('group')
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Weekdays" color="neutral" variant="outline" @click="group?.controller.setValue(['mon', 'tue', 'wed', 'thu', 'fri'])" />
      <UButton label="Clear" color="neutral" variant="outline" @click="group?.controller.setValue([])" />
    </div>

    <UCheckboxGroup
      ref="group"
      legend="Days"
      orientation="horizontal"
      :items="[{ label: 'Mon', value: 'mon' }, { label: 'Tue', value: 'tue' }, { label: 'Wed', value: 'wed' }, { label: 'Thu', value: 'thu' }, { label: 'Fri', value: 'fri' }, { label: 'Sat', value: 'sat' }, { label: 'Sun', value: 'sun' }]"
    />
  </div>
</template>
