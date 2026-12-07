<script setup lang="ts">
import { TreeRoot, TreeItem, TreeItemLabel, TreeItemIndicator, TreeGroup, TreeItemIcon, TreeItemText, TreeItemTrailing } from '@nuxt/ui/tree'

const folders = [
  { value: 'inbox', label: 'Inbox', icon: 'i-lucide-inbox', unread: 4, children: [{ value: 'updates', label: 'Updates', unread: 3 }, { value: 'forums', label: 'Forums', unread: 1 }] },
  { value: 'drafts', label: 'Drafts', icon: 'i-lucide-file', unread: 0 },
  { value: 'sent', label: 'Sent', icon: 'i-lucide-send', unread: 0 }
]

const value = ref<string | null>('updates')
</script>

<template>
  <TreeRoot v-model:value="value" :items="folders" :default-expanded="['inbox']" aria-label="Mail" class="w-60">
    <TreeItem v-for="folder in folders" :key="folder.value" :value="folder.value" :label="folder.label">
      <TreeItemLabel>
        <TreeItemIcon :name="folder.icon" />
        <TreeItemText>{{ folder.label }}</TreeItemText>
        <TreeItemTrailing>
          <UBadge v-if="folder.unread" :label="folder.unread" size="sm" variant="soft" />
          <TreeItemIndicator v-if="folder.children">
            <UIcon name="i-lucide-chevron-down" />
          </TreeItemIndicator>
        </TreeItemTrailing>
      </TreeItemLabel>

      <TreeGroup v-if="folder.children">
        <TreeItem v-for="child in folder.children" :key="child.value" :value="child.value" :label="child.label">
          <TreeItemLabel>
            <TreeItemText>{{ child.label }}</TreeItemText>
            <TreeItemTrailing>
              <UBadge :label="child.unread" size="sm" variant="soft" color="neutral" />
            </TreeItemTrailing>
          </TreeItemLabel>
        </TreeItem>
      </TreeGroup>
    </TreeItem>
  </TreeRoot>
</template>
