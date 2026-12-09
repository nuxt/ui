<script setup lang="ts">
const config = useRuntimeConfig().public
const { track } = useAnalytics()
const appConfig = useAppConfig()

const items = computed(() => {
  return [
    { type: 'checkbox' as const, value: 'current', label: `v${config.version}`, color: 'primary' as const, checked: true },
    {
      label: 'v4.x',
      to: 'https://ui4.nuxt.com',
      onSelect() {
        track('Version Switched', { version: 'v4.x' })
      }
    },
    {
      label: 'v3.x',
      to: 'https://ui3.nuxt.com',
      onSelect() {
        track('Version Switched', { version: 'v3.x' })
      }
    },
    {
      label: 'v2.x',
      to: 'https://ui2.nuxt.com',
      onSelect() {
        track('Version Switched', { version: 'v2.x' })
      }
    }
  ]
})
</script>

<template>
  <UMenu
    v-slot="{ open }"
    :items="items"
    :ui="{ content: 'min-w-fit' }"
    size="xs"
  >
    <UButton
      :label="`v${config.version}`"
      variant="subtle"
      :trailing-icon="appConfig.ui.icons.chevronDown"
      size="xs"
      class="-mb-1.5 font-semibold rounded-xl truncate"
      :class="[open && 'bg-primary/15']"
      :ui="{
        trailingIcon: ['transition-transform duration-200', open ? 'rotate-180' : undefined].filter(Boolean).join(' ')
      }"
    />
  </UMenu>
</template>
