<script setup lang="ts">
import { Avatar, AvatarImage, AvatarFallback, AvatarIcon } from '@nuxt/ui/avatar'

const users = [
  { name: 'Benjamin Canac', src: 'https://github.com/benjamincanac.png' },
  { name: 'Romain Hamel', src: 'https://github.com/romhml.png' },
  { name: 'Unknown user' }
]
</script>

<template>
  <div class="flex items-center gap-3">
    <Avatar v-for="user in users" :key="user.name" size="lg">
      <AvatarImage v-if="user.src" :src="user.src" :alt="user.name" />
      <AvatarFallback :delay="300">
        <AvatarIcon name="i-lucide-user" />
      </AvatarFallback>
    </Avatar>
  </div>
</template>
