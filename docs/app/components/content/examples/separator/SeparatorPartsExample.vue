<script setup lang="ts">
import { Separator, SeparatorBorder, SeparatorContainer, SeparatorLabel } from '@nuxt/ui/separator'
</script>

<template>
  <Separator class="w-96">
    <SeparatorBorder />
    <SeparatorContainer class="gap-1.5">
      <SeparatorLabel>New messages</SeparatorLabel>
      <UBadge label="3" color="primary" variant="soft" size="sm" />
    </SeparatorContainer>
    <SeparatorBorder />
  </Separator>
</template>
