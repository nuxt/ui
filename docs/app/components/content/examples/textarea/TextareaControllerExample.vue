<script setup lang="ts">
const message = createInputController()
const sent = ref<string>()

function onSubmit(event: Event) {
  sent.value = String(new FormData(event.currentTarget as HTMLFormElement).get('message'))
  message.clear()
}
</script>

<template>
  <form class="flex flex-col gap-4 w-full max-w-sm" @submit.prevent="onSubmit">
    <UField label="Message" name="message">
      <UTextarea :controller="message" required placeholder="Write a reply..." class="w-full" />
    </UField>

    <div class="flex items-center gap-2">
      <UButton type="submit" label="Send" />
      <UButton label="Quick reply" color="neutral" variant="outline" @click="message.setValue('On my way!')" />
    </div>

    <p v-if="sent" class="text-sm text-muted">
      Sent “{{ sent }}”
    </p>
  </form>
</template>
