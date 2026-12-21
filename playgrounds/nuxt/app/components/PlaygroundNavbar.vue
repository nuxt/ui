<script setup lang="ts">
const { open } = usePlaygroundSidebar()
</script>

<template>
  <UNavbar v-model:open="open" :toggle="{ size: 'sm', variant: 'outline', class: 'ring-default pointer-events-auto' }">
    <template v-for="(_, name) in $slots" #[name]="slotData">
      <slot :name="name" v-bind="slotData" />
    </template>
  </UNavbar>
</template>
