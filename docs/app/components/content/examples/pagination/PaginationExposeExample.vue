<script setup lang="ts">
const pagination = useTemplateRef('pagination')
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Go to page 7" color="neutral" variant="outline" @click="pagination?.controller.setPage(7)" />
      <UButton label="Last page" color="neutral" variant="outline" @click="pagination?.controller.last()" />
    </div>

    <UPagination ref="pagination" :total="100" />
  </div>
</template>
