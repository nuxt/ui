<script setup lang="ts">
import type { SwitchProps } from '@nuxt/ui'
import theme from '#build/ui/switch'
import Example from '../components/Example.vue'

const variants = Object.keys(theme.variants.variant) as NonNullable<SwitchProps['variant']>[]
const sizes = Object.keys(theme.variants.size) as NonNullable<SwitchProps['size']>[]

const wifi = ref(true)
const sw = useTemplateRef('sw')
const log = ref<string[]>([])
const submitted = ref('')

// Save before the change shows: cancel the press, then commit through the controller
const backups = useTemplateRef('backups')
const saving = ref(false)

function onBackupsChange(next: boolean, details: { reason: string, cancel: () => void }) {
  if (details.reason === 'imperative') {
    return
  }
  details.cancel()
  if (saving.value) {
    return
  }
  saving.value = true
  setTimeout(() => {
    backups.value?.controller.setChecked(next, { reason: 'imperative' })
    saving.value = false
  }, 800)
}

function onSubmit(event: Event) {
  const entries = [...new FormData(event.currentTarget as HTMLFormElement)].map(([name, value]) => `${name}=${value}`)
  submitted.value = entries.length ? entries.join('&') : 'nothing'
}
</script>

<template>
  <Example title="Variants" description="list and card, in primary and neutral. A press anywhere on a card toggles it.">
    <template v-for="variant in variants" :key="variant">
      <USwitch
        v-for="color in (['primary', 'neutral'] as const)"
        :key="color"
        :variant="variant"
        :color="color"
        label="Public profile"
        description="Anyone can see your name and photo."
        default-checked
        class="w-72"
      />
    </template>
  </Example>

  <Example title="Sizes" description="The thumb slides the other way in right-to-left text.">
    <USwitch
      v-for="size in sizes"
      :key="size"
      :size="size"
      :label="`Size ${size}`"
      default-checked
      checked-icon="i-lucide-check"
      unchecked-icon="i-lucide-x"
    />
  </Example>

  <Example title="States" description="Disabled and read-only. Read-only stays focusable and submitted.">
    <USwitch label="Disabled" disabled />
    <USwitch label="Disabled on" disabled default-checked />
    <USwitch label="Read-only" read-only default-checked />
    <USwitch label="Required" required />
    <USwitch label="Highlight" highlight />
  </Example>

  <Example title="Controlled" description="v-model, the exposed controller, and @checked-change with its reason.">
    <div class="flex flex-col gap-3">
      <div class="flex items-center gap-2">
        <UButton label="Toggle" color="neutral" variant="outline" @click="sw?.controller.toggle()" />
      </div>
      <USwitch ref="sw" v-model="wifi" label="Wi-Fi" @checked-change="(next, details) => log.unshift(`${next} (${details.reason})`)" />
      <p class="text-sm text-muted">
        modelValue: {{ wifi }}
      </p>
      <ol aria-label="Events" class="text-xs text-muted font-mono h-16 overflow-y-auto">
        <li v-for="(line, index) in log" :key="index">
          {{ line }}
        </li>
      </ol>
    </div>
  </Example>

  <Example title="Saving on toggle" description="The change is canceled while it saves, then set through the controller. This replaces the old loading prop.">
    <USwitch
      ref="backups"
      label="Automatic backups"
      :aria-busy="saving"
      :checked-icon="saving ? 'i-lucide-loader-circle' : undefined"
      :unchecked-icon="saving ? 'i-lucide-loader-circle' : undefined"
      :ui="{ icon: saving ? 'animate-spin' : '' }"
      @checked-change="onBackupsChange"
    />
  </Example>

  <Example title="Form" description="A switch that's on submits `on` or its value. Reset returns to default-checked.">
    <form class="flex flex-col gap-3" @submit.prevent="onSubmit">
      <USwitch name="updates" label="Product updates" />
      <USwitch name="digest" value="weekly" label="Weekly digest" default-checked />
      <USwitch name="encrypt" label="Encrypt backups" read-only default-checked />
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
