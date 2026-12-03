<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'
import theme from '#build/ui/button'
import Example from '../components/Example.vue'

const colors = Object.keys(theme.variants.color) as NonNullable<ButtonProps['color']>[]
const variants = Object.keys(theme.variants.variant) as NonNullable<ButtonProps['variant']>[]
const sizes = Object.keys(theme.variants.size) as NonNullable<ButtonProps['size']>[]

const presses = ref(0)
const source = ref('')

function wait() {
  return new Promise<void>(resolve => setTimeout(resolve, 3000))
}

function onPress() {
  presses.value++

  return wait()
}

const onSource: ButtonProps['onClick'] = (_event, details) => {
  source.value = details.source
}

async function fail() {
  await new Promise<void>(resolve => setTimeout(resolve, 1000))

  throw new Error('Could not save')
}

const submitted = ref('')

function onSubmit(event: Event) {
  submitted.value = String(new FormData(event.currentTarget as HTMLFormElement).get('email'))
}

const state = reactive({ name: 'Ada' })
</script>

<template>
  <Example title="Variants">
    <div class="flex flex-col gap-3">
      <div v-for="variant in variants" :key="variant" class="flex flex-wrap items-center gap-3">
        <UButton
          v-for="color in colors"
          :key="color"
          :label="color"
          :color="color"
          :variant="variant"
          class="capitalize"
        />
      </div>
    </div>
  </Example>

  <Example title="Sizes">
    <UButton v-for="size in sizes" :key="size" :label="size" :size="size" icon="i-lucide-rocket" />
  </Example>

  <Example title="Content">
    <UButton label="Icon" icon="i-lucide-rocket" />
    <UButton label="Trailing icon" trailing-icon="i-lucide-chevron-down" />
    <UButton label="Avatar" :avatar="{ src: 'https://github.com/benjamincanac.png' }" color="neutral" variant="outline" />
    <UButton icon="i-lucide-rocket" aria-label="Square" />
    <UButton :avatar="{ src: 'https://github.com/benjamincanac.png' }" color="neutral" variant="outline" aria-label="Avatar only" />
  </Example>

  <Example title="Link" description="With to or href the part renders an anchor. The active route takes active-color and active-variant.">
    <UButton
      label="This page"
      to="/button"
      color="neutral"
      variant="outline"
      active-color="primary"
      active-variant="subtle"
    />
    <UButton
      label="Select page"
      to="/select"
      color="neutral"
      variant="outline"
      active-color="primary"
      active-variant="subtle"
    />
    <UButton label="External" href="https://ui.nuxt.com" target="_blank" trailing-icon="i-lucide-arrow-up-right" variant="link" />
    <UButton label="Disabled link" to="/select" disabled />
  </Example>

  <Example title="Disabled" description="focusable-when-disabled keeps the button in the tab order with aria-disabled.">
    <UButton label="Disabled" disabled />
    <UButton label="Focusable disabled" disabled focusable-when-disabled />
  </Example>

  <Example title="Loading" description="A loading button stays focusable with aria-disabled. loading-auto shows the icon while the Promise of @click runs.">
    <UButton label="Loading" loading />
    <UButton label="Loading trailing" loading trailing />
    <UButton label="Loading auto" loading-auto @click="wait" />
  </Example>

  <Example title="Pending" description="An async @click goes pending for 3 seconds: data-pending, aria-disabled, and a second press is refused.">
    <UButton label="Save" color="neutral" variant="outline" @click="onPress" />
    <span class="text-sm text-muted">Handler ran {{ presses }} times</span>
  </Example>

  <Example title="Pending content" description="Content is swapped with CSS from data-pending on the button, here with in-data-pending.">
    <UButton color="neutral" variant="outline" @click="wait">
      <UIcon name="i-lucide-arrow-down-to-line" class="size-5 in-data-pending:hidden" />
      <UIcon name="i-lucide-loader-circle" class="hidden size-5 animate-spin in-data-pending:block" />
      Save
    </UButton>
    <UButton color="neutral" variant="outline" @click="wait">
      <span class="in-data-pending:hidden">Save</span>
      <span class="hidden in-data-pending:inline">Saving…</span>
    </UButton>
  </Example>

  <Example title="State" description="The slots receive the part's state: disabled, pending and error. This one always fails after a second.">
    <UButton v-slot="{ state: { pending, error } }" color="neutral" variant="outline" @click="fail">
      {{ pending ? 'Saving…' : error ? 'Try again' : 'Save changes' }}
    </UButton>
  </Example>

  <Example title="Forms" description="type submit and reset in a native form. In a UForm, loading-auto follows the submit.">
    <form class="flex items-center gap-3" @submit.prevent="onSubmit">
      <input name="email" type="email" value="ada@example.com" aria-label="Email" class="rounded-md px-2.5 py-1.5 text-sm border border-default">
      <UButton type="submit" label="Subscribe" />
      <UButton type="reset" label="Reset" color="neutral" variant="outline" />
      <span class="text-sm text-muted">Submitted: {{ submitted || 'nothing yet' }}</span>
    </form>
    <UForm :state="state" class="flex items-center gap-3" @submit="wait">
      <UButton type="submit" label="Submit a UForm" loading-auto />
    </UForm>
  </Example>

  <Example title="Click details" description="@click receives (event, { source }).">
    <UButton label="Press me" color="neutral" variant="outline" @click="onSource" />
    <span class="text-sm text-muted">Source: {{ source || 'none yet' }}</span>
  </Example>

  <Example title="As" description="A non button as renders through the part with role=&quot;button&quot;.">
    <UButton as="div" label="A div" color="neutral" variant="subtle" />
    <UButton as="span" label="A span" color="neutral" variant="subtle" />
  </Example>
</template>
