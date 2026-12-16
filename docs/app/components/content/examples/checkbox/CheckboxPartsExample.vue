<script setup lang="ts">
import { CheckboxField, Checkbox, CheckboxIndicator, CheckboxIcon, CheckboxContainer, CheckboxWrapper, CheckboxLabel, CheckboxDescription } from '@nuxt/ui/checkbox'
</script>

<template>
  <CheckboxField variant="card" class="w-80">
    <CheckboxWrapper>
      <CheckboxLabel>Email notifications</CheckboxLabel>
      <CheckboxDescription>Get an email for each reply.</CheckboxDescription>
    </CheckboxWrapper>

    <CheckboxContainer>
      <Checkbox default-checked>
        <CheckboxIndicator>
          <CheckboxIcon name="i-lucide-check" />
        </CheckboxIndicator>
      </Checkbox>
    </CheckboxContainer>
  </CheckboxField>
</template>
