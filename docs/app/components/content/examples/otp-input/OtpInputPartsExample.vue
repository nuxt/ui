<script setup lang="ts">
import { OTPInput, OTPInputGroup, OTPInputSlot, OTPInputSeparator } from '@nuxt/ui/otp-input'
</script>

<template>
  <OTPInput :max-length="6" pattern="alphanumeric" aria-label="Recovery code" class="uppercase">
    <OTPInputGroup>
      <OTPInputSlot v-for="index in 3" :key="index" :index="index - 1" />
    </OTPInputGroup>

    <OTPInputSeparator>
      <UIcon name="i-lucide-dot" class="size-5" />
    </OTPInputSeparator>

    <OTPInputGroup>
      <OTPInputSlot v-for="index in 3" :key="index" :index="index + 2" />
    </OTPInputGroup>
  </OTPInput>
</template>
