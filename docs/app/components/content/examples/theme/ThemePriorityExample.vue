<template>
  <UTheme
    :ui="{
      button: {
        root: 'rounded-full'
      }
    }"
  >
    <div class="flex items-center gap-2">
      <UButton label="Themed" />
      <UButton label="Overridden" :ui="{ root: 'rounded-none' }" />
    </div>
  </UTheme>
</template>
