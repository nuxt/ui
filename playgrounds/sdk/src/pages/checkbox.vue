<script setup lang="ts">
import type { CheckboxProps } from '@nuxt/ui'
import theme from '#build/ui/checkbox'
import Example from '../components/Example.vue'

const variants = Object.keys(theme.variants.variant) as NonNullable<CheckboxProps['variant']>[]
const sizes = Object.keys(theme.variants.size) as NonNullable<CheckboxProps['size']>[]
const indicators = Object.keys(theme.variants.indicator) as NonNullable<CheckboxProps['indicator']>[]

const checked = ref<boolean | 'indeterminate'>(true)
const terms = useTemplateRef('terms')
const locked = ref(false)
const log = ref<string[]>([])
const submitted = ref('')

function onSubmit(event: Event) {
  const entries = [...new FormData(event.currentTarget as HTMLFormElement)].map(([name, value]) => `${name}=${value}`)
  submitted.value = entries.length ? entries.join('&') : 'nothing'
}
</script>

<template>
  <Example title="Variants" description="list and card, in primary and neutral. A press anywhere on a card toggles it.">
    <template v-for="variant in variants" :key="variant">
      <UCheckbox
        v-for="color in (['primary', 'neutral'] as const)"
        :key="color"
        :variant="variant"
        :color="color"
        label="Email me updates"
        description="Once a week, never more."
        default-checked
        class="w-60"
      />
    </template>
  </Example>

  <Example title="Sizes">
    <UCheckbox v-for="size in sizes" :key="size" :size="size" :label="`Size ${size}`" default-checked />
  </Example>

  <Example title="Indicator" description="start, end, and hidden with an icon above the label on a card.">
    <UCheckbox
      v-for="indicator in indicators"
      :key="indicator"
      :indicator="indicator"
      :variant="indicator === 'hidden' ? 'card' : 'list'"
      icon="i-lucide-bell"
      :label="indicator"
      default-checked
    />
  </Example>

  <Example title="States" description="Indeterminate, disabled and read-only. Read-only stays focusable and submitted.">
    <UCheckbox label="Indeterminate" default-checked="indeterminate" />
    <UCheckbox label="Disabled" disabled />
    <UCheckbox label="Disabled checked" disabled default-checked />
    <UCheckbox label="Read-only" read-only default-checked />
    <UCheckbox label="Required" required />
    <UCheckbox label="Highlight" highlight />
  </Example>

  <Example title="Controlled" description="v-model, the exposed controller, and @checked-change with its reason. Lock cancels every change.">
    <div class="flex flex-col gap-3">
      <div class="flex items-center gap-2">
        <UButton label="Toggle" color="neutral" variant="outline" @click="terms?.controller.toggle()" />
        <UButton label="Mixed" color="neutral" variant="outline" @click="checked = 'indeterminate'" />
        <UButton label="Focus" color="neutral" variant="outline" @click="terms?.controller.focus()" />
        <UButton :label="locked ? 'Unlock' : 'Lock'" color="neutral" variant="subtle" @click="locked = !locked" />
      </div>
      <UCheckbox
        ref="terms"
        v-model="checked"
        label="I accept the terms"
        @checked-change="(next, details) => { locked && details.cancel(); log.unshift(`${next} (${details.reason}${locked ? ', canceled' : ''})`) }"
      />
      <p class="text-sm text-muted">
        modelValue: {{ checked }}
      </p>
      <ol aria-label="Events" class="text-xs text-muted font-mono h-16 overflow-y-auto">
        <li v-for="(line, index) in log" :key="index">
          {{ line }}
        </li>
      </ol>
    </div>
  </Example>

  <Example title="Form" description="A checked box submits its value under its name, `on` by default. Reset returns to default-checked.">
    <form class="flex flex-col gap-3" @submit.prevent="onSubmit">
      <UCheckbox name="terms" label="Terms" required />
      <UCheckbox name="news" value="weekly" label="Newsletter" default-checked />
      <UCheckbox name="locked" label="Read-only" read-only default-checked />
      <div class="flex gap-2">
        <UButton type="submit" label="Submit" />
        <UButton type="reset" label="Reset" color="neutral" variant="outline" />
      </div>
      <p class="text-sm text-muted">
        Submitted: {{ submitted }}
      </p>
    </form>
  </Example>

  <Example title="As" description="The field renders as a section.">
    <UCheckbox as="section" label="Section" />
  </Example>
</template>
