<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'

const items: TabsItem[] = [{
  label: 'All',
  value: 'all'
}, {
  label: 'Unread',
  value: 'unread'
}]
</script>

<template>
  <UNavbar title="Inbox">
    <template #trailing>
      <UBadge label="4" variant="subtle" />
    </template>

    <template #end>
      <UTabs
        :items="items"
        default-value="all"
        class="w-40"
        :content="false"
      />
    </template>
  </UNavbar>
</template>
