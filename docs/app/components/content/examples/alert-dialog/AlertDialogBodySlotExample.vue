<script setup lang="ts">
const deployments = ref('keep')
</script>

<template>
  <UAlertDialog
    title="Delete this project?"
    description="The project and its files will be deleted for everyone on your team."
    :confirm="{ label: 'Delete', color: 'error' }"
  >
    <UButton label="Delete project" color="error" variant="subtle" />

    <template #body>
      <URadioGroup
        v-model="deployments"
        legend="Deployments"
        :items="[{ label: 'Keep them', value: 'keep' }, { label: 'Delete them too', value: 'delete' }]"
      />
    </template>
  </UAlertDialog>
</template>
