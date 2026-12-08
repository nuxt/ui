<script setup lang="ts">
const route = useRoute()
const toast = useToast()
const { copy } = useClipboard()
const site = useSiteConfig()
const { track } = useAnalytics()
const appConfig = useAppConfig()
const studioIcons = useStudioIcons()

const mdPath = computed(() => `${site.url}/raw${route.path}.md`)
const aiPrompt = computed(() => `I'm looking at this Nuxt UI documentation: ${mdPath.value}\nHelp me understand how to use it. Be ready to explain concepts, give examples, or help debug based on it.`)

const items = computed(() => [
  {
    label: 'Copy Markdown link',
    icon: studioIcons.link,
    onSelect() {
      track('Page Action', { action: 'Copy Markdown Link', page: route.path })
      copy(mdPath.value)
      toast.add({
        title: 'Copied to clipboard',
        icon: appConfig.ui.icons.success
      })
    }
  },
  {
    label: 'Open in ChatGPT',
    icon: 'i-simple-icons:openai',
    target: '_blank',
    to: `https://chatgpt.com/?prompt=${encodeURIComponent(aiPrompt.value)}`,
    onSelect() {
      track('Page Action', { action: 'Open in ChatGPT', page: route.path })
    }
  },
  {
    label: 'Open in Claude',
    icon: 'i-simple-icons:anthropic',
    target: '_blank',
    to: `https://claude.ai/new?q=${encodeURIComponent(aiPrompt.value)}`,
    onSelect() {
      track('Page Action', { action: 'Open in Claude', page: route.path })
    }
  }
])
</script>

<template>
  <UDropdownMenu
    :items="items"
    :content="{
      align: 'end',
      side: 'bottom',
      sideOffset: 8
    }"
    :ui="{
      content: 'w-48'
    }"
  >
    <UButton
      :icon="appConfig.ui.icons.copy"
      :trailing-icon="appConfig.ui.icons.chevronDown"
      size="sm"
      color="neutral"
      variant="outline"
      aria-label="Open copy actions menu"
    />
  </UDropdownMenu>
</template>
