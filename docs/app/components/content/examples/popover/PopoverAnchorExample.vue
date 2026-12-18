<script setup lang="ts">
const search = useTemplateRef('search')
</script>

<template>
  <div class="flex items-center gap-2">
    <UInput ref="search" placeholder="Search files..." icon="i-lucide-search" />

    <UPopover title="Filters" :content="{ anchor: search?.inputRef, align: 'start' }" :ui="{ content: 'w-(--anchor-width)' }">
      <UButton icon="i-lucide-sliders-horizontal" aria-label="Filters" color="neutral" variant="subtle" />

      <template #content>
        <div class="flex flex-col gap-2 p-4">
          <UCheckbox label="Documents" default-checked />
          <UCheckbox label="Images" />
          <UCheckbox label="Videos" />
        </div>
      </template>
    </UPopover>
  </div>
</template>
