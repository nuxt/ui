<script setup lang="ts">
const items = [
  {
    type: 'group' as const,
    label: 'Actions',
    items: [
      {
        label: 'Add new file',
        description: 'Create a new file in the current directory',
        icon: 'i-lucide-file-plus'
      },
      {
        label: 'Add new folder',
        description: 'Create a new folder in the current directory',
        icon: 'i-lucide-folder-plus'
      },
      {
        label: 'Search files',
        description: 'Search across all files in the project',
        icon: 'i-lucide-search'
      },
      {
        label: 'Settings',
        description: 'Open application settings',
        icon: 'i-lucide-settings'
      }
    ]
  },
  {
    type: 'group' as const,
    label: 'Recent',
    items: [
      {
        label: 'project.vue',
        description: 'components/',
        icon: 'i-vscode-icons-file-type-vue'
      },
      {
        label: 'readme.md',
        description: 'docs/',
        icon: 'i-vscode-icons-file-type-markdown'
      },
      {
        label: 'package.json',
        description: 'root/',
        icon: 'i-vscode-icons-file-type-node'
      }
    ]
  }
]
</script>

<template>
  <UCommand :items="items" class="flex-1 h-80">
    <template #footer>
      <div class="flex items-center justify-between gap-2">
        <UIcon name="i-simple-icons-nuxtdotjs" class="size-5 text-faint ms-1" />
        <div class="flex items-center gap-1">
          <UButton color="neutral" variant="ghost" label="Open Command" class="text-faint" size="xs">
            <template #trailing>
              <UKbd size="sm" value="enter" />
            </template>
          </UButton>
          <USeparator orientation="vertical" class="h-4" />
          <UButton color="neutral" variant="ghost" label="Actions" class="text-faint" size="xs">
            <template #trailing>
              <UKbd size="sm" value="meta" />
              <UKbd size="sm" value="k" />
            </template>
          </UButton>
        </div>
      </div>
    </template>
  </UCommand>
</template>
