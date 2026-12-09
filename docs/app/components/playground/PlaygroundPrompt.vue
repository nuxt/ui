<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'

const appConfig = useAppConfig()
const studioIcons = useStudioIcons()

const toast = useToast()

const input = ref('')
const files = ref<File[]>([])
const prompt = useTemplateRef('prompt')
const awsMarketplace = ref(true)
const claudeInChrome = ref(true)
const webSearch = ref(true)

const models = [
  { value: 'opus-5-5', label: 'Opus 5.5', description: 'Deep reasoning and hard problems' },
  { value: 'sonnet-5-5', label: 'Sonnet 5.5', description: 'Balanced speed and intelligence' },
  { value: 'haiku-5-5', label: 'Haiku 5.5', description: 'Fastest for everyday tasks' }
]
const legacyModels = [
  { value: 'opus-5', label: 'Opus 5' },
  { value: 'sonnet-5', label: 'Sonnet 5' }
]
const efforts = ['Low', 'Medium', 'High', 'Max']

const model = ref('opus-5-5')
const effort = ref('High')

const activeModel = computed(() => [...models, ...legacyModels].find(m => m.value === model.value))

const modelItems = computed<MenuItem[]>(() => [{
  type: 'radio-group',
  name: 'model',
  value: model.value,
  items: models,
  onValueChange(value) {
    model.value = value
  }
}, {
  type: 'separator'
}, {
  type: 'submenu',
  label: 'Legacy models',
  icon: studioIcons.clock,
  items: [{
    type: 'radio-group',
    name: 'legacy-model',
    value: model.value,
    items: legacyModels,
    onValueChange(value) {
      model.value = value
    }
  }]
}, {
  type: 'submenu',
  label: 'Effort',
  icon: studioIcons.zap,
  slot: 'effort',
  items: [{
    type: 'radio-group',
    name: 'effort',
    value: effort.value,
    items: efforts.map(e => ({ value: e, label: e })),
    onValueChange(value) {
      effort.value = value
    }
  }]
}])

const items = computed<MenuItem[]>(() => [
  { label: 'Add files or photos', icon: studioIcons.paperclip, shortcut: 'mod+u', onSelect: () => { prompt.value?.open() } },
  {
    type: 'submenu',
    label: 'Add to project',
    icon: appConfig.ui.icons.folder,
    items: [
      { label: 'New project', icon: appConfig.ui.icons.plus },
      { label: 'Nuxt UI', icon: appConfig.ui.icons.folder }
    ]
  },
  { type: 'separator' },
  {
    type: 'submenu',
    label: 'Skills',
    icon: studioIcons.shapes,
    items: [
      { label: 'Canvas design', icon: studioIcons.palette },
      { label: 'Slides', icon: studioIcons.presentation },
      { label: 'PDF', icon: appConfig.ui.icons.file }
    ]
  },
  {
    type: 'submenu',
    label: 'Connectors',
    icon: studioIcons.grid,
    items: [
      { label: 'Add connector', icon: appConfig.ui.icons.plus },
      { label: 'Manage connectors', icon: studioIcons.briefcase },
      { type: 'separator' },
      {
        type: 'checkbox',
        value: 'aws-marketplace',
        label: 'AWS Marketplace',
        icon: 'i-simple-icons-amazon',
        checked: awsMarketplace.value,
        onCheckedChange(checked) {
          awsMarketplace.value = checked
        }
      },
      {
        type: 'checkbox',
        value: 'claude-in-chrome',
        label: 'Claude in Chrome',
        icon: 'i-simple-icons-googlechrome',
        checked: claudeInChrome.value,
        onCheckedChange(checked) {
          claudeInChrome.value = checked
        }
      },
      { type: 'separator' },
      { label: 'Tool access', icon: appConfig.ui.icons.search }
    ]
  },
  { label: 'Add plugins…', icon: studioIcons.plug },
  { type: 'separator' },
  { label: 'Ask Vercel', icon: 'i-simple-icons-vercel', closeOnSelect: false },
  { label: 'Research', icon: studioIcons.activity, closeOnSelect: false },
  {
    type: 'checkbox',
    value: 'web-search',
    label: 'Web search',
    icon: studioIcons.globe,
    checked: webSearch.value,
    onCheckedChange(checked) {
      webSearch.value = checked
    }
  }
])

function onSubmit() {
  toast.add({ title: 'Message sent', description: input.value.trim() || `${files.value.length} file(s)` })
  input.value = ''
  files.value = []
}
</script>

<template>
  <UChatPrompt
    ref="prompt"
    v-model="input"
    v-model:files="files"
    variant="naked"
    :rows="3"
    auto-resize
    :autofocus="false"
    placeholder="Paste a doc, an email, or a question to get started"
    :ui="{ root: 'rounded-none p-2.5 before:backdrop-blur-none', body: 'p-1.5', base: 'p-0' }"
    @submit="onSubmit"
  >
    <template #footer>
      <div class="flex items-center justify-between gap-1.5 w-full">
        <div class="flex items-center gap-1">
          <UMenu :items="items" :item-shortcuts="false" :content="{ side: 'top' }">
            <template #default="{ open }">
              <UButton
                :icon="appConfig.ui.icons.plus"
                color="neutral"
                variant="ghost"
                aria-label="Add content"
                :class="[open && 'bg-soft']"
              />
            </template>
          </UMenu>

          <UMenu :items="modelItems" :content="{ side: 'top' }">
            <template #default="{ open }">
              <UButton
                color="neutral"
                variant="ghost"
                :trailing-icon="appConfig.ui.icons.chevronDown"
                :class="['group', open && 'bg-soft']"
                :ui="{ trailingIcon: 'group-data-open:rotate-180 transition-transform duration-200' }"
              >
                {{ activeModel?.label }} <span class="text-muted">{{ effort }}</span>
              </UButton>
            </template>

            <template #effort-trailing="{ ui }">
              <span class="text-muted">{{ effort }}</span>
              <UIcon :name="appConfig.ui.icons.chevronRight" :class="ui.itemTrailingIcon()" />
            </template>
          </UMenu>
        </div>

        <div class="flex items-center gap-1">
          <UButton :icon="studioIcons.mic" color="neutral" variant="ghost" square aria-label="Dictate" />
          <UChatPromptSubmit v-if="input.trim() || files.length" />
          <UButton
            v-else
            :icon="studioIcons.audioLines"
            color="neutral"
            variant="ghost"
            square
            aria-label="Voice mode"
          />
        </div>
      </div>
    </template>
  </UChatPrompt>
</template>
