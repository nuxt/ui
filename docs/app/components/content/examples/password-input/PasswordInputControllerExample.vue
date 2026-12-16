<script setup lang="ts">
const password = useTemplateRef('password')

function generate() {
  const characters = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const values = crypto.getRandomValues(new Uint32Array(16))

  password.value?.controller.setValue(Array.from(values, value => characters[value % characters.length]).join(''))
  password.value?.controller.setVisible(true)
}
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Generate" color="neutral" variant="outline" @click="generate" />
      <UButton label="Clear" color="neutral" variant="outline" @click="password?.controller.clear()" />
      <UButton label="Focus" color="neutral" variant="outline" @click="password?.controller.focus()" />
    </div>

    <UPasswordInput ref="password" auto-complete="new-password" aria-label="New password" class="w-64" />
  </div>
</template>
