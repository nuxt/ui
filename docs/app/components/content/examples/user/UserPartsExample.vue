<script setup lang="ts">
import { User, UserAvatar, UserWrapper, UserName, UserDescription } from '@nuxt/ui/user'
</script>

<template>
  <User class="w-full max-w-xs">
    <UserAvatar src="https://github.com/benjamincanac.png" alt="Benjamin Canac" />

    <UserWrapper class="flex-1">
      <UserName class="flex items-center gap-1.5">
        Benjamin Canac
        <UBadge label="Pro" size="sm" variant="subtle" />
      </UserName>
      <UserDescription>Software Engineer</UserDescription>
    </UserWrapper>

    <UMenu :items="[{ label: 'Profile' }, { label: 'Sign out' }]">
      <UButton icon="i-lucide-ellipsis-vertical" color="neutral" variant="ghost" size="sm" aria-label="Account" />
    </UMenu>
  </User>
</template>
