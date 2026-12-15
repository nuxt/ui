<script setup lang="ts">
const value = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

function upload() {
  value.value = 0
  clearInterval(timer)
  timer = setInterval(() => {
    value.value = Math.min(value.value + 10, 100)
    if (value.value === 100) {
      clearInterval(timer)
    }
  }, 300)
}

onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="flex flex-col items-start gap-4 w-80">
    <UProgress :value="value" :label="value === 100 ? 'Uploaded' : 'Uploading'" status :color="value === 100 ? 'success' : 'primary'" class="w-full" />

    <UButton label="Upload" color="neutral" variant="outline" @click="upload" />
  </div>
</template>
