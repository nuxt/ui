<script setup lang="ts">
const themes = [
  { name: 'forest', primary: 'emerald', neutral: 'olive' },
  { name: 'paper', primary: 'orange', neutral: 'stone' },
  { name: 'terminal', primary: 'green', neutral: 'slate' }
]

const tabs = [{ label: 'Overview' }, { label: 'Activity' }]

const notifications = ref(themes.map(() => true))
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-3">
    <section
      v-for="(theme, index) in themes"
      :key="theme.name"
      :data-theme="theme.name"
      class="flex flex-col gap-4 rounded-xl border border-default bg-default p-4 text-default"
    >
      <div class="flex items-center justify-between gap-2">
        <h3 class="text-lg font-semibold text-strong capitalize">
          {{ theme.name }}
        </h3>

        <UBadge :label="`${theme.primary} / ${theme.neutral}`" variant="soft" size="sm" />
      </div>

      <p class="text-sm">
        The quick brown fox. <span class="text-muted">Muted text</span> and <span class="text-primary">primary text</span>.
      </p>

      <UTabs :items="tabs" :content="false" size="xs" />

      <div class="flex flex-wrap gap-2">
        <UButton label="Primary" size="sm" />
        <UButton label="Outline" variant="outline" size="sm" />
        <UButton label="Soft" color="neutral" variant="soft" size="sm" />
      </div>

      <UInput placeholder="Search..." icon="i-lucide-search" size="sm" class="w-full" />

      <div class="flex flex-wrap items-center gap-x-6 gap-y-2">
        <USwitch v-model="notifications[index]" label="Notifications" size="sm" />
        <UCheckbox label="Remember me" size="sm" />
      </div>

      <USlider :default-value="60" size="sm" />

      <UAlert title="Themes follow the color mode." icon="i-lucide-info" color="primary" variant="subtle" />
    </section>
  </div>
</template>
