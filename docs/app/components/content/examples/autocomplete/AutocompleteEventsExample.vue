<script setup lang="ts">
const items = ref(['Backlog', 'Todo', 'In Progress', 'Done'])
const value = ref('')
const log = ref<string[]>([])

function add(line: string) {
  log.value = [line, ...log.value].slice(0, 5)
}

function onValueChange(next: string, details: { reason: string, cancel: () => void }) {
  // Refuse a character: the text stays as it is
  if (next.includes('!')) {
    details.cancel()
    return add('value: “!” refused')
  }

  add(`value: “${next}” (${details.reason})`)
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <UAutocomplete
      v-model="value"
      clear
      :items="items"
      aria-label="Status"
      class="w-48"
      @value-change="onValueChange"
      @open-change="(open, details) => add(`open: ${open} (${details.reason})`)"
    />

    <ol class="text-sm text-muted font-mono min-h-25">
      <li v-for="(line, index) in log" :key="index">
        {{ line }}
      </li>
    </ol>
  </div>
</template>
