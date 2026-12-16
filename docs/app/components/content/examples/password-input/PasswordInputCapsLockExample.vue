<template>
  <UPasswordInput placeholder="Password" aria-label="Password" class="w-64">
    <template #trailing="{ state }">
      <UTooltip v-if="state.capsLock" text="Caps Lock is on">
        <UIcon name="i-lucide-arrow-big-up-dash" class="size-5 text-warning" aria-label="Caps Lock is on" role="img" />
      </UTooltip>
    </template>
  </UPasswordInput>
</template>
