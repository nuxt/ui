<script setup lang="ts">
import { Empty, EmptyHeader, EmptyAvatar, EmptyTitle, EmptyDescription, EmptyBody, EmptyActions } from '@nuxt/ui/empty'
</script>

<template>
  <Empty variant="naked" class="w-full">
    <EmptyHeader>
      <div class="flex -space-x-2">
        <EmptyAvatar src="https://github.com/benjamincanac.png" alt="Benjamin Canac" size="lg" />
        <EmptyAvatar src="https://github.com/atinux.png" alt="Sébastien Chopin" size="lg" />
        <EmptyAvatar icon="i-lucide-plus" size="lg" />
      </div>

      <EmptyTitle as="h3">
        No teammates yet
      </EmptyTitle>
      <EmptyDescription>
        Invite people to review and ship together.
      </EmptyDescription>
    </EmptyHeader>

    <EmptyBody>
      <EmptyActions>
        <UInput placeholder="email@example.com" aria-label="Email" />
        <UButton label="Invite" />
      </EmptyActions>
    </EmptyBody>
  </Empty>
</template>
