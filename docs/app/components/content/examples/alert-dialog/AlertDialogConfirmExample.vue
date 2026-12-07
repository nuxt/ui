<script setup lang="ts">
const confirm = createConfirm<{ name: string }>()

const projects = ref(['Acme', 'Globex', 'Initech'])

async function remove(name: string) {
  if (await confirm({ name })) {
    projects.value = projects.value.filter(project => project !== name)
  }
}
</script>

<template>
  <ul class="w-full max-w-sm divide-y divide-default">
    <li v-for="name in projects" :key="name" class="flex items-center gap-3 py-2 text-sm">
      <span class="font-medium text-strong">{{ name }}</span>

      <UButton
        label="Delete"
        color="error"
        variant="subtle"
        size="sm"
        :aria-label="`Delete ${name}`"
        class="ms-auto"
        @click="remove(name)"
      />
    </li>

    <li v-if="!projects.length" class="py-2">
      <UButton label="Reset projects" color="neutral" variant="outline" size="sm" @click="projects = ['Acme', 'Globex', 'Initech']" />
    </li>
  </ul>

  <UAlertDialog :controller="confirm.controller" :confirm="{ label: 'Delete', color: 'error' }">
    <template #title="{ state }">
      Delete {{ state.payload?.name }}?
    </template>

    <template #description>
      The project and its files will be deleted for everyone on your team.
    </template>
  </UAlertDialog>
</template>
