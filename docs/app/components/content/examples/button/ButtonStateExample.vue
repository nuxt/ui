<script setup lang="ts">
async function onClick() {
  await new Promise<void>(res => setTimeout(res, 1000))

  throw new Error('Could not save')
}
</script>

<template>
  <UButton v-slot="{ state }" color="neutral" variant="outline" @click="onClick">
    {{ state.pending ? 'Saving…' : state.error ? 'Try again' : 'Save changes' }}
  </UButton>
</template>
