<script setup lang="ts">
import { createReusableTemplate } from '@vueuse/core'
import type { CommandItem } from '@nuxt/ui'
import type { User } from '~/types'
import theme from '#build/ui/command'

const [DefineTemplate, ReuseTemplate] = createReusableTemplate()
const toast = useToast()

const open = ref(false)
const query = ref('')
const highlighted = ref<string | null>(null)
const pages = ref<string[]>([])
const virtualize = ref(false)

const sizes = Object.keys(theme.variants.size)
const size = ref(theme.defaultVariants.size)

const { data: users, status } = await useFetch('https://jsonplaceholder.typicode.com/users', {
  transform: (data: User[]) => {
    return data?.map(user => ({ label: user.name, description: user.email, avatar: { src: `https://i.pravatar.cc/120?img=${user.id}` } })) || []
  },
  lazy: true
})

function wait(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

const items = computed<CommandItem[]>(() => [{
  type: 'group',
  label: query.value ? `Users matching “${query.value}”...` : 'Users',
  items: users.value || []
}, {
  type: 'separator'
}, {
  type: 'group',
  label: 'Actions',
  items: [{
    label: 'Add new file',
    description: 'Create a new file in the current directory or workspace.',
    icon: 'i-lucide-file-plus',
    shortcut: 'mod+alt+n',
    onSelect: async () => {
      await wait(2000)
      toast.add({ title: 'New file added!' })
    }
  }, {
    label: 'Add new folder',
    description: 'Create a new folder in the current directory or workspace.',
    icon: 'i-lucide-folder-plus',
    shortcut: 'mod+alt+shift+n'
  }, {
    label: 'Add hashtag',
    description: 'Add a hashtag to the current item.',
    icon: 'i-lucide-hash',
    disabled: true
  }, {
    label: 'Add label',
    description: 'Add a label to the current item.',
    icon: 'i-lucide-tag',
    keywords: ['tag']
  }, {
    label: 'More actions',
    description: 'More actions to perform on the current item.',
    icon: 'i-lucide-ellipsis',
    placeholder: 'Search actions...',
    items: [{
      label: 'Create new file',
      icon: 'i-lucide-file-plus'
    }, {
      label: 'Create new folder',
      icon: 'i-lucide-folder-plus'
    }, {
      label: 'Share',
      placeholder: 'Search share options...',
      icon: 'i-lucide-share',
      items: [{
        label: 'Share with everyone',
        icon: 'i-lucide-share'
      }, {
        label: 'Share with team',
        icon: 'i-lucide-users'
      }]
    }]
  }, {
    label: 'GitHub',
    icon: 'i-simple-icons-github',
    to: 'https://github.com/nuxt/ui',
    target: '_blank'
  }]
}])

const labels = [{
  label: 'bug',
  chip: { color: 'error' as const }
}, {
  label: 'feature',
  chip: { color: 'success' as const }
}, {
  label: 'enhancement',
  chip: { color: 'info' as const }
}]

const labelOpen = ref(false)
const label = ref<string>()

const many = Array.from({ length: 1000 }, (_, index) => ({ label: `item-${index}`, icon: 'i-lucide-file' }))

function onAction(value: string) {
  toast.add({ title: `Ran ${value}` })
  open.value = false
}

function onLabel(value: string) {
  label.value = value
  labelOpen.value = false
}

defineShortcuts({
  'mod+k': () => open.value = !open.value
})
</script>

<template>
  <Navbar>
    <USwitch v-model="virtualize" label="Virtualize" />
    <USelect v-model="size" :items="sizes" />

    <UDialog v-model:open="open">
      <UButton label="Open modal" color="neutral" variant="outline" />

      <template #content>
        <ReuseTemplate :close="true" @update:open="open = $event" />
      </template>
    </UDialog>

    <UDrawer>
      <UButton label="Open drawer" color="neutral" variant="outline" />

      <template #content>
        <ReuseTemplate class="border-t border-default mt-4" />
      </template>
    </UDrawer>

    <UPopover v-model:open="labelOpen" :content="{ side: 'right', align: 'start' }">
      <UButton :label="label || 'Add label (popover)'" color="neutral" variant="outline" />

      <template #content>
        <UCommand
          :size="size"
          :input="{ placeholder: 'Search labels...' }"
          :items="labels"
          @action="onLabel"
        />
      </template>
    </UPopover>
  </Navbar>

  <DefineTemplate>
    <UCommand
      v-model="highlighted"
      v-model:query="query"
      v-model:pages="pages"
      :size="size"
      :loading="status === 'pending'"
      :items="items"
      class="sm:max-h-96"
      @action="onAction"
    >
      <template #footer>
        <div class="flex items-center justify-between gap-2">
          <UIcon name="i-simple-icons-nuxtdotjs" class="size-5 text-faint ms-1" />
          <div class="flex items-center gap-1">
            <UButton color="neutral" variant="ghost" label="Open" size="xs">
              <template #trailing>
                <UKbd size="sm" value="enter" />
              </template>
            </UButton>

            <USeparator orientation="vertical" class="h-4" />

            <UButton color="neutral" variant="ghost" label="Actions" size="xs">
              <template #trailing>
                <UKbd size="sm" value="mod" />
                <UKbd size="sm" value="k" />
              </template>
            </UButton>
          </div>
        </div>
      </template>
    </UCommand>
  </DefineTemplate>

  <UCard :ui="{ body: 'p-0!' }" class="w-xl">
    <UCommand
      v-if="virtualize"
      virtualize
      :size="size"
      :input="{ placeholder: 'Search virtualized items...' }"
      :items="many"
      class="sm:max-h-96"
    />

    <ReuseTemplate v-else />
  </UCard>

  <p class="text-sm text-muted">
    Highlighted: {{ highlighted ?? 'nothing' }} · Pages: {{ pages.join(' > ') || 'none' }}
  </p>
</template>
