<script setup lang="ts">
import type { ChangeDetails, PaginationPageChangeReason } from '@nuxt/ui'

const page = ref(1)
const saved = ref(false)
const toast = useToast()

function onPageChange(page: number, details: ChangeDetails<PaginationPageChangeReason>) {
  if (!saved.value) {
    details.cancel()

    toast.add({ title: 'Save your changes first', description: `Page ${page} came from \`${details.reason}\`.` })
  }
}
</script>

<template>
  <div class="flex flex-col items-start gap-4">
    <UCheckbox v-model="saved" label="Changes saved" />

    <UPagination v-model:page="page" :total="100" @page-change="onPageChange" />
  </div>
</template>
