<script setup lang="ts">
const collapsible = useTemplateRef('collapsible')
const log = ref<string[]>([])
</script>

<template>
  <div class="flex flex-col gap-2 w-48">
    <UButton label="Done" color="neutral" variant="outline" block @click="collapsible?.controller.close(); collapsible?.controller.focus()" />

    <UCollapsible
      ref="collapsible"
      class="flex flex-col gap-2"
      @open-change="(open, details) => log.unshift(`${open ? 'Opened' : 'Closed'} (${details.reason})`)"
    >
      <UButton label="Recovery codes" color="neutral" variant="subtle" trailing-icon="i-lucide-chevron-down" block />

      <template #panel>
        <Placeholder class="h-24" />
      </template>
    </UCollapsible>

    <p v-for="(line, index) in log.slice(0, 3)" :key="index" class="text-sm text-muted">
      {{ line }}
    </p>
  </div>
</template>
