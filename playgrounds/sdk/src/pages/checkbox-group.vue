<script setup lang="ts">
import type { CheckboxGroupItem, CheckboxGroupProps } from '@nuxt/ui'
import theme from '#build/ui/checkbox-group'
import Example from '../components/Example.vue'

const variants = Object.keys(theme.variants.variant) as NonNullable<CheckboxGroupProps['variant']>[]

const toppings = [
  { label: 'Cheese', value: 'cheese', description: 'Mozzarella and parmesan.' },
  { label: 'Mushrooms', value: 'mushrooms', description: 'Button and shiitake.' },
  { label: 'Olives', value: 'olives', description: 'Out of stock.', disabled: true }
] satisfies CheckboxGroupItem[]

const views = [
  { label: 'System', value: 'system', icon: 'i-lucide-monitor' },
  { label: 'Light', value: 'light', icon: 'i-lucide-sun' },
  { label: 'Dark', value: 'dark', icon: 'i-lucide-moon' }
] satisfies CheckboxGroupItem[]

const priced = [
  { label: 'Backups', value: 'backups', price: '$5' },
  { label: 'Analytics', value: 'analytics', price: '$9' }
] satisfies CheckboxGroupItem<{ price: string }>[]

const value = ref(['cheese'])
const group = useTemplateRef('group')
const log = ref<string[]>([])
const submitted = ref('')

function onSubmit(event: Event) {
  const entries = [...new FormData(event.currentTarget as HTMLFormElement)].map(([name, value]) => `${name}=${value}`)
  submitted.value = entries.length ? entries.join('&') : 'nothing'
}
</script>

<template>
  <Example title="Variants" description="list, card and table, vertical and horizontal.">
    <template v-for="variant in variants" :key="variant">
      <UCheckboxGroup :variant="variant" :items="toppings" :default-value="['cheese']" :legend="variant" />
      <UCheckboxGroup :variant="variant" :items="toppings" :default-value="['cheese']" orientation="horizontal" :legend="`${variant} horizontal`" />
    </template>
  </Example>

  <Example title="Icons" description="With the indicator hidden, each icon sits above its label.">
    <UCheckboxGroup
      :items="views"
      variant="table"
      indicator="hidden"
      orientation="horizontal"
      :default-value="['system']"
      legend="Views"
    />
  </Example>

  <Example title="Select all" description="A parent checkbox that checks every enabled item, and shows mixed while some are checked. It submits nothing.">
    <UCheckboxGroup :items="toppings" select-all :default-value="['cheese']" legend="Toppings" />
    <UCheckboxGroup :items="toppings" :select-all="{ label: 'Everything', description: 'Except what is out of stock.' }" variant="card" legend="Toppings" />
  </Example>

  <Example title="States" description="Disabled and read-only.">
    <UCheckboxGroup :items="toppings" disabled :default-value="['cheese']" legend="Disabled" />
    <UCheckboxGroup :items="toppings" read-only :default-value="['cheese']" legend="Read-only" />
    <UCheckboxGroup :items="['Low', 'Medium', 'High']" required legend="Strings, required" />
  </Example>

  <Example title="Controlled" description="v-model, the exposed controller, and @value-change with its reason.">
    <div class="flex flex-col gap-3">
      <div class="flex items-center gap-2">
        <UButton label="Check mushrooms" color="neutral" variant="outline" @click="group?.controller.setValue([...value, 'mushrooms'])" />
        <UButton label="Clear" color="neutral" variant="outline" @click="value = []" />
      </div>
      <UCheckboxGroup
        ref="group"
        v-model="value"
        :items="toppings"
        select-all
        legend="Toppings"
        @value-change="(next, details) => log.unshift(`${next.join(', ') || 'none'} (${details.reason})`)"
      />
      <p class="text-sm text-muted">
        modelValue: {{ value }}
      </p>
      <ol aria-label="Events" class="text-xs text-muted font-mono h-16 overflow-y-auto">
        <li v-for="(line, index) in log" :key="index">
          {{ line }}
        </li>
      </ol>
    </div>
  </Example>

  <Example title="Custom fields" description="An item typed with CheckboxGroupItem<{ price: string }> reaches the label slot typed.">
    <UCheckboxGroup :items="priced" variant="card" legend="Add-ons">
      <template #label="{ item }">
        {{ item.label }} <span class="text-muted">{{ item.price }}</span>
      </template>
    </UCheckboxGroup>
  </Example>

  <Example title="Form" description="Each checked item submits its value under the group's name.">
    <form class="flex flex-col gap-3" @submit.prevent="onSubmit">
      <UCheckboxGroup name="toppings" :items="toppings" :default-value="['cheese']" select-all legend="Toppings" />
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
