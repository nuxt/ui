<script setup lang="ts">
const otp = useTemplateRef('otp')
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <div class="flex items-center gap-2">
      <UButton label="Fill" color="neutral" variant="outline" @click="otp?.controller.setValue('424242')" />
      <UButton label="Clear" color="neutral" variant="outline" @click="otp?.controller.clear()" />
      <UButton label="Focus" color="neutral" variant="outline" @click="otp?.controller.focus()" />
    </div>

    <UOtpInput ref="otp" pattern="digits" aria-label="Verification code" />
  </div>
</template>
