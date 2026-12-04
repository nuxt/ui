<script setup lang="ts">
import { TabsRoot, TabsList, TabsTab, TabsTabIcon, TabsIndicator, TabsPanel, TabsLabel, TabsTrailingBadge } from '@nuxt/ui/tabs'
import Example from '../components/Example.vue'

const files = [
  { value: 'app', label: 'app.vue', icon: 'i-lucide-file-code', lines: 42 },
  { value: 'config', label: 'nuxt.config.ts', icon: 'i-lucide-settings', lines: 18 },
  { value: 'readme', label: 'README.md', icon: 'i-lucide-file-text', lines: 7 }
]

const value = ref<string | null>('app')
const variant = ref<'pill' | 'link'>('link')
</script>

<template>
  <Example title="Parts" description="The parts of Tabs, imported from @nuxt/ui/tabs and arranged here: the list sits in a header next to a title and an action, the panels in the body. UTabs keeps its list and panels siblings.">
    <TabsRoot v-model:value="value" :variant="variant" size="sm" color="neutral" class="w-full max-w-xl gap-0 rounded-lg ring ring-default overflow-hidden">
      <header class="flex w-full items-center gap-3 border-b border-default bg-soft px-3">
        <h3 class="text-sm font-medium text-strong">
          Files
        </h3>

        <TabsList aria-label="Files" class="w-auto">
          <TabsIndicator />

          <TabsTab v-for="file in files" :key="file.value" :value="file.value">
            <TabsTabIcon>
              <template #render="{ props }">
                <UIcon :name="file.icon" v-bind="props" />
              </template>
            </TabsTabIcon>

            <TabsLabel>{{ file.label }}</TabsLabel>

            <TabsTrailingBadge :label="file.lines" color="neutral" variant="outline" size="xs" />
          </TabsTab>
        </TabsList>

        <UButton
          :label="variant"
          color="neutral"
          variant="ghost"
          size="xs"
          class="ms-auto"
          @click="variant = variant === 'link' ? 'pill' : 'link'"
        />
      </header>

      <TabsPanel v-for="file in files" :key="file.value" :value="file.value" class="p-4 text-sm text-muted">
        {{ file.label }} has {{ file.lines }} lines.
      </TabsPanel>

      <footer class="w-full border-t border-default px-4 py-2 text-xs text-dimmed">
        Selected: {{ value }}
      </footer>
    </TabsRoot>
  </Example>
</template>
