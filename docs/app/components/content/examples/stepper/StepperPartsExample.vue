<script setup lang="ts">
import { Stepper, StepperList, StepperItem, StepperContainer, StepperTrigger, StepperIndicator, StepperSeparator, StepperWrapper, StepperTitle, StepperPanel, StepperPrevious, StepperNext } from '@nuxt/ui/stepper'

const steps = [
  { value: 'account', title: 'Account', icon: 'i-lucide-user' },
  { value: 'workspace', title: 'Workspace', icon: 'i-lucide-building' },
  { value: 'invite', title: 'Invite', icon: 'i-lucide-mail' }
]
</script>

<template>
  <Stepper size="sm" aria-label="Onboarding" class="w-full">
    <StepperList>
      <StepperItem v-for="(step, index) in steps" :key="step.value" :value="step.value">
        <StepperContainer>
          <StepperTrigger>
            <StepperIndicator>
              <UIcon :name="step.icon" class="size-4" />
            </StepperIndicator>
          </StepperTrigger>
          <StepperSeparator v-if="index < steps.length - 1" />
        </StepperContainer>
        <StepperWrapper>
          <StepperTitle>{{ step.title }}</StepperTitle>
        </StepperWrapper>
      </StepperItem>
    </StepperList>

    <StepperPanel v-for="step in steps" :key="step.value" :value="step.value">
      <Placeholder class="h-32">
        {{ step.title }}
      </Placeholder>
    </StepperPanel>

    <div class="flex justify-between">
      <StepperPrevious label="Back" leading-icon="i-lucide-arrow-left" />
      <StepperNext label="Next" trailing-icon="i-lucide-arrow-right" />
    </div>
  </Stepper>
</template>
