<script setup lang="ts">
import { Alert, AlertIcon, AlertWrapper, AlertTitle, AlertDescription, AlertActions, AlertClose } from '@nuxt/ui/alert'

const open = ref(true)
</script>

<template>
  <Alert v-if="open" title color="neutral" variant="outline" orientation="horizontal">
    <AlertIcon name="i-lucide-cloud-upload" />

    <AlertWrapper>
      <AlertTitle>Deploying to production</AlertTitle>
      <AlertDescription>
        Build 1.4.2 started 2 minutes ago.
        <UProgress :value="64" aria-label="Deployment" size="xs" class="mt-2" />
      </AlertDescription>
    </AlertWrapper>

    <AlertActions orientation="horizontal">
      <UButton label="Logs" color="neutral" variant="outline" size="xs" />
      <AlertClose @click="open = false" />
    </AlertActions>
  </Alert>

  <UButton v-else label="Show again" color="neutral" variant="outline" @click="open = true" />
</template>
