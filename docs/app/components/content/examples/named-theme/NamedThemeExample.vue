<script setup lang="ts">
const themes = [
  { name: 'forest', title: 'Forest', description: 'Rounded, on green and olive.' },
  { name: 'paper', title: 'Paper', description: 'A serif on a cream page.' },
  { name: 'terminal', title: 'Terminal', description: 'Monospace and square.' }
]
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-3">
    <UCard
      v-for="theme in themes"
      :key="theme.name"
      :data-theme="theme.name"
      :title="theme.title"
      :description="theme.description"
    >
      <div class="flex flex-col gap-4">
        <UInput placeholder="you@example.com" icon="i-lucide-mail" />

        <USwitch label="Email me updates" default-value />

        <div class="flex flex-wrap items-center gap-2">
          <UButton label="Join" />
          <UButton label="Later" color="neutral" variant="soft" />
          <UBadge label="New" variant="subtle" />
        </div>

        <div v-if="theme.name === 'paper'" data-theme="terminal" class="p-3 rounded-md bg-tint text-sm">
          $ npm i @nuxt/ui
        </div>
      </div>
    </UCard>
  </div>
</template>
