<script setup lang="ts">
import { RadioGroup, RadioGroupFieldset, RadioGroupLegend, RadioGroupItem, RadioGroupContainer, Radio, RadioIndicator, RadioGroupWrapper, RadioGroupLabel, RadioGroupDescription } from '@nuxt/ui/radio-group'

const plans = [
  { value: 'hobby', label: 'Hobby', description: 'For personal projects.', price: '$0' },
  { value: 'pro', label: 'Pro', description: 'For teams shipping every day.', price: '$20' }
]
</script>

<template>
  <RadioGroup default-value="pro" variant="card" aria-labelledby="plan-legend" class="w-80">
    <RadioGroupFieldset>
      <RadioGroupLegend id="plan-legend">
        Plan
      </RadioGroupLegend>

      <RadioGroupItem v-for="plan in plans" :key="plan.value">
        <RadioGroupContainer>
          <Radio :value="plan.value">
            <RadioIndicator />
          </Radio>
        </RadioGroupContainer>

        <RadioGroupWrapper>
          <RadioGroupLabel>{{ plan.label }}</RadioGroupLabel>
          <RadioGroupDescription>{{ plan.description }}</RadioGroupDescription>
        </RadioGroupWrapper>

        <span class="text-sm font-medium text-strong">{{ plan.price }}</span>
      </RadioGroupItem>
    </RadioGroupFieldset>
  </RadioGroup>
</template>
