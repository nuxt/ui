<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'

const source = ref('')

const onClick: ButtonProps['onClick'] = (event, details) => {
  source.value = details.source
}
</script>

<template>
  <div class="flex items-center gap-3">
    <UButton color="neutral" variant="outline" @click="onClick">
      Press me
    </UButton>

    <span class="text-sm text-muted">Source: {{ source || 'none yet' }}</span>
  </div>
</template>
