<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

type File = { name: string, size: string }

const files: File[] = [
  { name: 'Roadmap.pdf', size: '2.4 MB' },
  { name: 'Budget.xlsx', size: '860 KB' },
  { name: 'Team photo.jpg', size: '5.1 MB' }
]

const items: MenuItem[] = ['Open', 'Rename', 'Duplicate', { type: 'separator' }, { label: 'Delete', destructive: true }]

const menu = createMenuController<File>()
const toast = useToast()

// The Promise resolves once the menu closes, with the reason
async function open(file: File, event: MouseEvent) {
  const result = await menu.open({ payload: file, anchor: event.currentTarget as HTMLElement })

  console.log(`Closed with ${result.reason}`)
}

function onAction(value: string) {
  toast.add({ title: `${value} ${menu.getPayload()?.name}` })
}
</script>

<template>
  <ul class="w-full max-w-sm divide-y divide-default text-sm">
    <li v-for="file in files" :key="file.name" class="flex items-center gap-2 py-1.5">
      {{ file.name }}

      <span class="text-muted">{{ file.size }}</span>

      <UButton
        icon="i-lucide-ellipsis"
        color="neutral"
        variant="ghost"
        size="sm"
        class="ms-auto"
        :aria-label="`Actions for ${file.name}`"
        @click="open(file, $event)"
      />
    </li>
  </ul>

  <UMenu :controller="menu" :items="items" :content="{ align: 'end' }" :ui="{ content: 'w-48' }" @action="onAction">
    <template #content-top="{ payload }">
      <p class="px-2.5 pt-2 text-xs font-semibold text-strong truncate">
        {{ payload?.name }}
      </p>
    </template>
  </UMenu>
</template>
