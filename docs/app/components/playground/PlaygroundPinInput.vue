<script setup lang="ts">
const studioIcons = useStudioIcons()

const value = ref('432')
</script>

<template>
  <div class="flex flex-col items-center gap-3 p-6 text-center">
    <UIcon :name="studioIcons.shieldCheck" class="size-7 text-primary" />

    <div>
      <p class="font-heading font-(--ui-font-weight-heading,--theme(--font-weight-semibold)) text-strong">
        Verify your account
      </p>
      <p class="text-sm text-muted">
        Enter the 6-digit code we sent you.
      </p>
    </div>

    <UOtpInput v-model="value" pattern="digits" auto-complete="one-time-code" :separator="3" aria-label="Verification code" />

    <p class="text-sm text-muted">
      Didn't get a code? <UButton variant="link" class="p-0" label="Resend" />
    </p>
  </div>
</template>
