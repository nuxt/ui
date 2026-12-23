<script setup lang="ts">
const notifications = ref(true)
const sync = ref(false)
</script>

<template>
  <div class="flex flex-col gap-6">
    <UField label="Notifications" description="Get a ping when someone mentions you.">
      <USwitch v-model="notifications" />
    </UField>

    <UField description="Turn it on to keep your devices in step." :error="sync ? undefined : 'Sync is off on this device.'">
      <USwitch v-model="sync" label="Sync settings" />
    </UField>
  </div>
</template>
