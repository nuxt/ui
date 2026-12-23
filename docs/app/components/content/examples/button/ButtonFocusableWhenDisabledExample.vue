<script setup lang="ts">
const title = ref('')
const hint = useId()

const ready = computed(() => title.value.trim() !== '')
</script>

<template>
  <div class="flex flex-col gap-3">
    <UInput v-model="title" placeholder="Title" aria-label="Title" />

    <div class="flex items-center gap-3">
      <UButton :disabled="!ready" focusable-when-disabled :aria-describedby="hint">
        Publish
      </UButton>

      <p :id="hint" class="text-sm text-muted">
        {{ ready ? 'Ready to publish.' : 'Add a title to publish.' }}
      </p>
    </div>
  </div>
</template>
