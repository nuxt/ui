<script setup lang="ts">
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbLinkLabel, BreadcrumbSeparator, BreadcrumbSeparatorIcon } from '@nuxt/ui/breadcrumb'

const hidden = [
  { label: 'Getting started', to: '/docs/getting-started' },
  { label: 'Components', to: '/docs/components' }
]
</script>

<template>
  <Breadcrumb aria-label="Breadcrumb">
    <BreadcrumbList>
      <BreadcrumbItem>
        <BreadcrumbLink to="/" :active="false">
          <BreadcrumbLinkLabel>Home</BreadcrumbLinkLabel>
        </BreadcrumbLink>
      </BreadcrumbItem>

      <BreadcrumbSeparator role="presentation" aria-hidden="true">
        <BreadcrumbSeparatorIcon name="i-lucide-chevron-right" />
      </BreadcrumbSeparator>

      <BreadcrumbItem>
        <UMenu :items="hidden">
          <UButton icon="i-lucide-ellipsis" color="neutral" variant="ghost" size="xs" aria-label="More pages" />
        </UMenu>
      </BreadcrumbItem>

      <BreadcrumbSeparator role="presentation" aria-hidden="true">
        <BreadcrumbSeparatorIcon name="i-lucide-chevron-right" />
      </BreadcrumbSeparator>

      <BreadcrumbItem>
        <BreadcrumbLink active>
          <BreadcrumbLinkLabel>Breadcrumb</BreadcrumbLinkLabel>
        </BreadcrumbLink>
      </BreadcrumbItem>
    </BreadcrumbList>
  </Breadcrumb>
</template>
