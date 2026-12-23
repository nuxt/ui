<script setup lang="ts">
import { CheckboxGroup, CheckboxGroupFieldset, CheckboxGroupLegend } from '@nuxt/ui/checkbox-group'
import { CheckboxField, Checkbox, CheckboxIndicator, CheckboxIcon, CheckboxContainer, CheckboxWrapper, CheckboxLabel } from '@nuxt/ui/checkbox'

const channels = [
  { value: 'email', label: 'Email', icon: 'i-lucide-mail' },
  { value: 'sms', label: 'SMS', icon: 'i-lucide-message-square' },
  { value: 'push', label: 'Push', icon: 'i-lucide-bell' }
]
</script>

<template>
  <CheckboxGroup :default-value="['email']" orientation="horizontal" aria-labelledby="channels-legend">
    <CheckboxGroupFieldset>
      <CheckboxGroupLegend id="channels-legend">
        Notify me by
      </CheckboxGroupLegend>

      <CheckboxField v-for="channel in channels" :key="channel.value" variant="card" indicator="hidden">
        <CheckboxContainer>
          <Checkbox :value="channel.value">
            <CheckboxIndicator />
          </Checkbox>
        </CheckboxContainer>

        <CheckboxWrapper>
          <CheckboxIcon :name="channel.icon" class="size-5" />
          <CheckboxLabel>{{ channel.label }}</CheckboxLabel>
        </CheckboxWrapper>
      </CheckboxField>
    </CheckboxGroupFieldset>
  </CheckboxGroup>
</template>
