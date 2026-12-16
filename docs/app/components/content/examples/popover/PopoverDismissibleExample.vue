<script setup lang="ts">
const open = ref(false)
const note = ref('')
const asking = ref(false)

function close() {
  open.value = false
  note.value = ''
  asking.value = false
}
</script>

<template>
  <UPopover
    :open="open"
    :dismissible="note === ''"
    title="Add a note"
    description="Only your team can see it."
    :ui="{ content: 'w-72' }"
    @update:open="(value: boolean) => value ? open = true : close()"
    @dismiss-attempt="asking = true"
  >
    <UButton label="Add note" color="neutral" variant="subtle" />

    <template #content>
      <div class="flex flex-col gap-3 p-4">
        <UTextarea v-model="note" placeholder="Call the printer about the proofs." auto-resize />

        <div v-if="asking" role="alert" class="flex items-center justify-between gap-2 text-sm">
          Discard your note?

          <div class="flex gap-1.5">
            <UButton label="Keep editing" color="neutral" variant="outline" size="sm" @click="asking = false" />
            <UButton label="Discard" color="neutral" size="sm" @click="close" />
          </div>
        </div>

        <UButton v-else label="Save" class="self-end" @click="close" />
      </div>
    </template>
  </UPopover>
</template>
