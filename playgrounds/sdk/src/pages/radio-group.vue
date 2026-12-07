<script setup lang="ts">
import type { RadioGroupItem, RadioGroupProps } from '@nuxt/ui'
import theme from '#build/ui/radio-group'
import Example from '../components/Example.vue'

const variants = Object.keys(theme.variants.variant) as NonNullable<RadioGroupProps['variant']>[]

const plans = [
  { label: 'Hobby', value: 'hobby', description: 'For personal projects.' },
  { label: 'Pro', value: 'pro', description: 'For teams that ship.' },
  { label: 'Enterprise', value: 'enterprise', description: 'Talk to sales.', disabled: true }
] satisfies RadioGroupItem[]

const views = [
  { label: 'System', value: 'system', icon: 'i-lucide-monitor' },
  { label: 'Light', value: 'light', icon: 'i-lucide-sun' },
  { label: 'Dark', value: 'dark', icon: 'i-lucide-moon' }
] satisfies RadioGroupItem[]

const priced = [
  { label: 'Monthly', value: 'monthly', price: '$10' },
  { label: 'Yearly', value: 'yearly', price: '$100' }
] satisfies RadioGroupItem<{ price: string }>[]

const value = ref<string | null>('hobby')
const group = useTemplateRef('group')
const locked = ref(false)
const log = ref<string[]>([])
const submitted = ref('')

function onSubmit(event: Event) {
  const entries = [...new FormData(event.currentTarget as HTMLFormElement)].map(([name, value]) => `${name}=${value}`)
  submitted.value = entries.length ? entries.join('&') : 'nothing'
}
</script>

<template>
  <Example title="Variants" description="list, card and table, vertical and horizontal. Arrow keys move and check, and loop at both ends.">
    <template v-for="variant in variants" :key="variant">
      <URadioGroup :variant="variant" :items="plans" default-value="hobby" :legend="variant" />
      <URadioGroup :variant="variant" :items="plans" default-value="hobby" orientation="horizontal" :legend="`${variant} horizontal`" />
    </template>
  </Example>

  <Example title="Icons" description="With the indicator hidden, each icon sits above its label.">
    <URadioGroup
      :items="views"
      variant="table"
      indicator="hidden"
      orientation="horizontal"
      default-value="system"
      legend="Theme"
    />
  </Example>

  <Example title="States" description="Disabled, read-only, no loop, required.">
    <URadioGroup :items="plans" disabled default-value="hobby" legend="Disabled" />
    <URadioGroup :items="plans" read-only default-value="hobby" legend="Read-only" />
    <URadioGroup :items="['Small', 'Medium', 'Large']" :loop="false" legend="Strings, no loop" />
    <URadioGroup :items="['Yes', 'No']" required legend="Required" />
  </Example>

  <Example title="Controlled" description="v-model, the exposed controller, and @value-change with its reason. Lock cancels every change.">
    <div class="flex flex-col gap-3">
      <div class="flex items-center gap-2">
        <UButton label="Pick Pro" color="neutral" variant="outline" @click="group?.controller.setValue('pro')" />
        <UButton label="Focus" color="neutral" variant="outline" @click="group?.controller.focus()" />
        <UButton label="Clear" color="neutral" variant="outline" @click="value = null" />
        <UButton :label="locked ? 'Unlock' : 'Lock'" color="neutral" variant="subtle" @click="locked = !locked" />
      </div>
      <URadioGroup
        ref="group"
        v-model="value"
        :items="plans"
        legend="Plan"
        @value-change="(next, details) => { locked && details.cancel(); log.unshift(`${next} (${details.reason}${locked ? ', canceled' : ''})`) }"
      />
      <p class="text-sm text-muted">
        modelValue: {{ value ?? 'null' }}
      </p>
      <ol aria-label="Events" class="text-xs text-muted font-mono h-16 overflow-y-auto">
        <li v-for="(line, index) in log" :key="index">
          {{ line }}
        </li>
      </ol>
    </div>
  </Example>

  <Example title="Custom fields" description="An item typed with RadioGroupItem<{ price: string }> reaches the label slot typed, with the value.">
    <URadioGroup :items="priced" variant="card" orientation="horizontal" default-value="monthly" legend="Billing">
      <template #label="{ item, modelValue }">
        {{ item.label }} <span class="text-muted">{{ item.price }}{{ modelValue === item.value ? ' ✓' : '' }}</span>
      </template>
    </URadioGroup>
  </Example>

  <Example title="Form" description="The checked radio submits its value under the group's name.">
    <form class="flex flex-col gap-3" @submit.prevent="onSubmit">
      <URadioGroup name="plan" :items="plans" default-value="pro" legend="Plan" />
      <div class="flex gap-2">
        <UButton type="submit" label="Submit" />
        <UButton type="reset" label="Reset" color="neutral" variant="outline" />
      </div>
      <p class="text-sm text-muted">
        Submitted: {{ submitted }}
      </p>
    </form>
  </Example>
</template>
