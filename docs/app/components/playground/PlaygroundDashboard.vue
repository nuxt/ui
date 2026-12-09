<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const toast = useToast()
const appConfig = useAppConfig()
const studioIcons = useStudioIcons()

const items = computed<DropdownMenuItem[][]>(() => [
  [
    { label: 'View report', icon: appConfig.ui.icons.eye, onSelect: () => toast.add({ title: 'View report' }) },
    { label: 'Export as CSV', icon: studioIcons.download, onSelect: () => toast.add({ title: 'Exporting…' }) },
    { label: 'Refresh', icon: appConfig.ui.icons.reload, onSelect: () => toast.add({ title: 'Refreshed' }) }
  ],
  [
    { label: 'Delete', icon: studioIcons.trash, color: 'error', onSelect: () => toast.add({ title: 'Deleted', color: 'error' }) }
  ]
])

const progress = ref(75)
</script>

<template>
  <div class="flex flex-col gap-4 p-4">
    <div class="flex items-start justify-between">
      <div>
        <p class="text-sm text-muted">
          Total revenue
        </p>
        <p class="text-2xl font-semibold text-strong">
          $48,200
        </p>
      </div>

      <div class="flex items-center gap-2">
        <UBadge color="success" variant="subtle" size="sm" :icon="studioIcons.trendingUp">
          +12.5%
        </UBadge>

        <UDropdownMenu :items="items" :ui="{ content: 'w-44' }">
          <UButton
            :icon="appConfig.ui.icons.ellipsis"
            color="neutral"
            variant="ghost"
            size="sm"
            square
            aria-label="Actions"
          />
        </UDropdownMenu>
      </div>
    </div>

    <div class="space-y-1.5">
      <div class="flex items-center justify-between text-sm">
        <span class="text-muted">Monthly goal</span>
        <span class="font-medium text-strong">{{ progress }}%</span>
      </div>
      <UProgress :value="progress" aria-label="Progress" />
    </div>

    <USeparator />

    <div class="flex items-center justify-between">
      <UAvatarGroup size="sm">
        <UAvatar src="https://github.com/benjamincanac.png" alt="Benjamin Canac" loading="lazy" />
        <UAvatar src="https://github.com/HugoRCD.png" alt="Hugo Richard" loading="lazy" />
        <UAvatar src="https://github.com/atinux.png" alt="Sébastien Chopin" loading="lazy" />
      </UAvatarGroup>
      <span class="text-[13px] italic text-muted">+8 active now</span>
    </div>
  </div>
</template>
