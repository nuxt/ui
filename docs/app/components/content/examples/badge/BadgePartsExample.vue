<script setup lang="ts">
import { Badge, BadgeLeadingIcon, BadgeLabel } from '@nuxt/ui/badge'
</script>

<template>
  <Badge color="neutral" variant="outline" class="ps-1">
    <BadgeLeadingIcon name="i-lucide-git-pull-request" class="text-success" />
    <BadgeLabel>Open</BadgeLabel>
    <span class="rounded-sm bg-tint px-1 text-muted">12</span>
  </Badge>
</template>
