<script setup lang="ts">
defineProps<{
  title?: string
  ui?: { start?: string, end?: string }
}>()

const appConfig = useAppConfig()
const { open } = usePlaygroundSidebar()
</script>

<template>
  <div class="h-(--ui-header-height) shrink-0 flex items-center justify-between border-b border-default px-(--ui-gutter) gap-1.5">
    <div class="flex items-center gap-1.5 min-w-0" :class="ui?.start">
      <UButton
        :icon="open ? appConfig.ui.icons.panelClose : appConfig.ui.icons.panelOpen"
        size="sm"
        color="neutral"
        variant="outline"
        class="ring-default pointer-events-auto"
        aria-label="Toggle sidebar"
        @click="open = !open"
      />

      <slot name="leading" />

      <h1 v-if="title" class="font-semibold text-strong truncate">
        {{ title }}
      </h1>

      <slot name="trailing" />
    </div>

    <div class="flex items-center gap-1.5" :class="ui?.end ?? 'shrink-0'">
      <slot name="end" />
    </div>
  </div>
</template>
