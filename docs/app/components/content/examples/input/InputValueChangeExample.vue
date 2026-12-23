<script setup lang="ts">
const code = ref('')
</script>

<template>
  <UInput
    v-model="code"
    inputmode="numeric"
    :maxlength="6"
    placeholder="123456"
    aria-label="Verification code"
    @value-change="(value, details) => { if (!/^\d*$/.test(value)) details.cancel() }"
  />
</template>
