<template>
  <UCollapsible class="flex flex-col gap-2 w-48">
    <UButton
      class="group"
      label="Open"
      color="neutral"
      variant="subtle"
      trailing-icon="i-lucide-chevron-down"
      :ui="{
        trailingIcon: 'group-data-open:rotate-180 transition-transform duration-200'
      }"
      block
    />

    <template #panel>
      <Placeholder class="h-48" />
    </template>
  </UCollapsible>
</template>
