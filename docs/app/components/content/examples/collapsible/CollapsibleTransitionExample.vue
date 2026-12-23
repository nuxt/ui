<script setup lang="ts">
const status = ref('Closed')
</script>

<template>
  <div class="flex flex-col gap-2 w-48">
    <UCollapsible
      class="flex flex-col gap-2"
      :ui="{ panel: 'transition-[height,opacity] duration-500 data-starting-style:opacity-0 data-ending-style:opacity-0' }"
      @open-change="(open) => status = open ? 'Opening' : 'Closing'"
      @open-change-complete="(open) => status = open ? 'Open' : 'Closed'"
    >
      <UButton label="Details" color="neutral" variant="subtle" block />

      <template #panel>
        <Placeholder class="h-32" />
      </template>
    </UCollapsible>

    <p class="text-sm text-muted">
      {{ status }}
    </p>
  </div>
</template>
