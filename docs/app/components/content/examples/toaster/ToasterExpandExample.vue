<script setup lang="ts">
const appConfig = useAppConfig()
</script>

<template>
  <div>
    <UFormField
      label="toaster.expand"
      size="sm"
      :ui="{
        wrapper: 'bg-tint rounded-l-sm flex border-r border-strong',
        label: 'text-muted px-2 py-1.5',
        container: 'mt-0'
      }"
      class="inline-flex ring ring-strong rounded-sm"
    >
      <USelect
        :model-value="String(appConfig.toaster.expand)"
        :items="['true', 'false']"
        color="neutral"
        variant="soft"
        class="rounded-sm rounded-l-none min-w-12"
        @update:model-value="appConfig.toaster.expand = $event === 'true'"
      />
    </UFormField>
  </div>
</template>
