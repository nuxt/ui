<script setup lang="ts">
const code = ref('')
const status = ref<'idle' | 'valid' | 'invalid'>('idle')

function onValueCommit(value: string) {
  status.value = value === '123456' ? 'valid' : 'invalid'
}
</script>

<template>
  <UField
    label="Verification code"
    description="Try 123456."
    :error="status === 'invalid' ? 'This code is not valid.' : undefined"
    :help="status === 'valid' ? 'Code verified.' : undefined"
  >
    <UOtpInput
      v-model="code"
      pattern="digits"
      @value-change="status = 'idle'"
      @value-commit="onValueCommit"
    />
  </UField>
</template>
