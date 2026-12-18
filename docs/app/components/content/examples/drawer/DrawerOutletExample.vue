<script setup lang="ts">
import { DrawerOutlet } from '@nuxt/ui/drawer'

const messages = [
  { from: 'Inès', text: 'The proofs are back from the printer.' },
  { from: 'Kofi', text: 'Lunch on Thursday?' },
  { from: 'Wren', text: 'Pushed the fix for the release build.' }
]

const compose = createDrawerController()
</script>

<template>
  <DrawerOutlet
    :controller="compose"
    :keyframes="{ scale: [1, 0.94], borderRadius: ['0px', '24px'] }"
    class="w-full max-w-sm bg-default ring ring-default overflow-hidden"
  >
    <div class="flex items-center justify-between gap-2 p-4 border-b border-default">
      <span class="font-semibold text-strong">Inbox</span>

      <UButton label="Compose" size="sm" @click="compose.open()" />
    </div>

    <ul class="divide-y divide-default">
      <li v-for="message in messages" :key="message.from" class="px-4 py-2 text-sm">
        <p class="font-medium text-strong">
          {{ message.from }}
        </p>
        <p class="text-muted">
          {{ message.text }}
        </p>
      </li>
    </ul>
  </DrawerOutlet>

  <UDrawer :controller="compose" title="New message" :ui="{ content: 'max-w-xl mx-auto' }">
    <template #body="{ close }">
      <div class="flex flex-col gap-4">
        <UTextarea placeholder="What's new?" auto-resize class="w-full" />

        <UButton label="Send" class="self-end" @click="close('send')" />
      </div>
    </template>
  </UDrawer>
</template>
