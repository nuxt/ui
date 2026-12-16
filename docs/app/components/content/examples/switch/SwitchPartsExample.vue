<script setup lang="ts">
import { SwitchField, Switch, SwitchThumb, SwitchIcon, SwitchContainer, SwitchWrapper, SwitchLabel, SwitchDescription } from '@nuxt/ui/switch'
</script>

<template>
  <SwitchField variant="card" class="w-80">
    <SwitchWrapper class="ms-0 me-2 flex-1">
      <SwitchLabel>Wi-Fi</SwitchLabel>
      <SwitchDescription>Join known networks automatically.</SwitchDescription>
    </SwitchWrapper>

    <SwitchContainer>
      <Switch default-checked>
        <SwitchThumb>
          <SwitchIcon name="i-lucide-wifi" checked />
        </SwitchThumb>
      </Switch>
    </SwitchContainer>
  </SwitchField>
</template>
