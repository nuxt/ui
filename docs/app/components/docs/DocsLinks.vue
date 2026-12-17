<script setup lang="ts">
import type { LinkProps } from '@nuxt/ui'

export interface DocsLink extends LinkProps {
  label: string
  icon?: string
}

defineProps<{
  title?: string
  links: DocsLink[]
}>()

const appConfig = useAppConfig()

function linkProps({ label: _label, icon: _icon, ...props }: DocsLink) {
  return props
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <p v-if="title" class="text-sm font-semibold">
      {{ title }}
    </p>

    <ul class="flex flex-col gap-2">
      <li v-for="link in links" :key="link.label">
        <ULink v-bind="linkProps(link)" class="text-sm flex items-center gap-1.5">
          <UIcon v-if="link.icon" :name="link.icon" class="size-4 shrink-0" />
          <span class="truncate">
            {{ link.label }}
            <UIcon v-if="link.target === '_blank'" :name="appConfig.ui.icons.external" class="inline-block size-3 align-top text-faint" />
          </span>
        </ULink>
      </li>
    </ul>
  </div>
</template>
