<script setup lang="ts">
const nullable = ref<string | null>('')
const optional = ref<string | undefined>('')

function display(value: string | null | undefined) {
  if (value === undefined) return 'undefined'
  if (value === null) return 'null'

  return `'${value}'`
}
</script>

<template>
  <div class="flex flex-col gap-4 w-full">
    <div class="flex flex-col gap-1">
      <UInput v-model.nullable="nullable" placeholder="Type something, then clear me" />

      <span class="text-xs text-muted">
        value: <code>{{ display(nullable) }}</code>
      </span>
    </div>

    <div class="flex flex-col gap-1">
      <UInput v-model.optional="optional" placeholder="Type something, then clear me" />

      <span class="text-xs text-muted">
        value: <code>{{ display(optional) }}</code>
      </span>
    </div>
  </div>
</template>
