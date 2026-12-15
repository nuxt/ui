<script setup lang="ts">
import type { ChangeDetails, SwitchCheckedChangeReason } from '@nuxt/ui'

const backups = useTemplateRef('backups')
const saving = ref(false)

function onCheckedChange(checked: boolean, details: ChangeDetails<SwitchCheckedChangeReason>) {
  // The controller commits the saved state
  if (details.reason === 'imperative' && details.source !== 'agent') {
    return
  }

  details.cancel()
  if (saving.value) {
    return
  }

  saving.value = true
  setTimeout(() => {
    backups.value?.controller.setChecked(checked, { reason: 'imperative' })
    saving.value = false
  }, 800)
}
</script>

<template>
  <USwitch
    ref="backups"
    label="Automatic backups"
    :aria-busy="saving"
    :checked-icon="saving ? 'i-lucide-loader-circle' : undefined"
    :unchecked-icon="saving ? 'i-lucide-loader-circle' : undefined"
    :ui="{ icon: saving ? 'animate-spin' : undefined }"
    @checked-change="onCheckedChange"
  />
</template>
