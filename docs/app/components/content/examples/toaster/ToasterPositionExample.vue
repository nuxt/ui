<script setup lang="ts">
const positions = ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right']
const appConfig = useAppConfig()
</script>

<template>
  <div>
    <UField
      label="toaster.position"
      size="sm"
      :ui="{
        wrapper: 'bg-tint rounded-l-sm flex border-r border-strong',
        label: 'text-muted px-2 py-1.5',
        container: 'mt-0'
      }"
      class="inline-flex ring ring-strong rounded-sm"
    >
      <USelect
        v-model="appConfig.toaster.position"
        :items="positions"
        color="neutral"
        variant="soft"
        class="rounded-sm rounded-l-none min-w-12"
      />
    </UField>
  </div>
</template>
