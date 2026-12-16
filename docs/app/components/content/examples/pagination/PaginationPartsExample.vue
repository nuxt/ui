<script setup lang="ts">
import { Pagination, PaginationList, PaginationItem, PaginationLink, PaginationEllipsis, PaginationPrevious, PaginationNext } from '@nuxt/ui/pagination'

const page = ref(3)
const pageSize = 20
const total = 195
</script>

<template>
  <div class="flex w-full items-center justify-between gap-4">
    <p class="text-sm text-muted">
      {{ (page - 1) * pageSize + 1 }}-{{ Math.min(page * pageSize, total) }} of {{ total }}
    </p>

    <Pagination v-model:page="page" :total="total" :page-size="pageSize" aria-label="Results">
      <PaginationList v-slot="{ state }">
        <PaginationItem>
          <PaginationPrevious variant="ghost" />
        </PaginationItem>

        <PaginationItem v-for="item in state.items" :key="item">
          <PaginationLink v-if="typeof item === 'number'" :page="item" variant="ghost" active-variant="soft" />
          <PaginationEllipsis v-else class="px-1 text-muted" />
        </PaginationItem>

        <PaginationItem>
          <PaginationNext variant="ghost" />
        </PaginationItem>
      </PaginationList>
    </Pagination>
  </div>
</template>
