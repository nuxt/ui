<script setup lang="ts">
const open = ref(false)
const post = ref('')
const asking = ref(false)

function discard() {
  post.value = ''
  asking.value = false
  open.value = false
}
</script>

<template>
  <UDialog
    v-model:open="open"
    title="New post"
    description="Share an update with your team."
    :dismissible="!post"
    :ui="{ footer: 'justify-end' }"
    @dismiss-attempt="asking = true"
  >
    <UButton label="Open" color="neutral" variant="subtle" />

    <template #body>
      <UTextarea v-model="post" placeholder="What's new?" class="w-full" />
    </template>

    <template #footer>
      <template v-if="asking">
        <span role="alert" class="me-auto text-sm">Discard your changes?</span>

        <UButton label="Keep editing" color="neutral" variant="outline" @click="asking = false" />
        <UButton label="Discard" color="error" @click="discard" />
      </template>

      <UButton v-else label="Post" color="neutral" @click="discard" />
    </template>
  </UDialog>
</template>
