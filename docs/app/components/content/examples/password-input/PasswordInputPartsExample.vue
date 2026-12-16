<script setup lang="ts">
import { PasswordInput, PasswordInputControl, PasswordInputToggle, PasswordInputTrailing } from '@nuxt/ui/password-input'
</script>

<template>
  <PasswordInput v-slot="{ state }" trailing class="w-64">
    <PasswordInputControl placeholder="Password" aria-label="Password" />

    <PasswordInputTrailing>
      <PasswordInputToggle :label="state.visible ? 'Hide' : 'Show'" variant="link" color="neutral" />
    </PasswordInputTrailing>
  </PasswordInput>
</template>
