<script setup lang="ts">
const pinned = ref(false)
const locked = ref(false)

function onPressedChange(_pressed: boolean, details: { cancel: () => void }) {
  if (locked.value) {
    details.cancel()
  }
}
</script>

<template>
  <div class="flex items-center gap-4">
    <UToggle v-model="pinned" icon="i-lucide-pin" label="Pin" @pressed-change="onPressedChange" />
    <USwitch v-model="locked" label="Locked" />
  </div>
</template>
