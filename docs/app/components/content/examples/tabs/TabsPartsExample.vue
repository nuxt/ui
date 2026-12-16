<script setup lang="ts">
import { Tabs, TabsList, TabsTab, TabsTabIcon, TabsIndicator, TabsPanel, TabsLabel } from '@nuxt/ui/tabs'

const files = [
  { value: 'app', label: 'app.vue', icon: 'i-vscode-icons-file-type-vue', lines: 42 },
  { value: 'config', label: 'nuxt.config.ts', icon: 'i-vscode-icons-file-type-nuxt', lines: 18 },
  { value: 'readme', label: 'README.md', icon: 'i-vscode-icons-file-type-markdown', lines: 7 }
]

const value = ref<string | null>('app')
</script>

<template>
  <Tabs v-model:value="value" variant="link" size="sm" color="neutral" class="w-full gap-0 rounded-lg ring ring-default overflow-hidden">
    <header class="flex w-full items-center gap-3 border-b border-default bg-soft px-3">
      <h3 class="text-sm font-medium text-strong">
        Files
      </h3>

      <TabsList aria-label="Files" class="w-auto">
        <TabsIndicator />

        <TabsTab v-for="file in files" :key="file.value" :value="file.value">
          <TabsTabIcon>
            <UIcon :name="file.icon" />
          </TabsTabIcon>
          <TabsLabel>{{ file.label }}</TabsLabel>
        </TabsTab>
      </TabsList>

      <UButton
        icon="i-lucide-plus"
        color="neutral"
        variant="ghost"
        size="xs"
        aria-label="New file"
        class="ms-auto"
      />
    </header>

    <TabsPanel v-for="file in files" :key="file.value" :value="file.value" class="p-4 text-sm text-muted">
      {{ file.label }} has {{ file.lines }} lines.
    </TabsPanel>
  </Tabs>
</template>
