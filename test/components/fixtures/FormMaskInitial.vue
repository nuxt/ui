<script setup lang="ts">
import { reactive, useTemplateRef } from 'vue'
import { UFormField, UInput, UForm } from '#components'

const state = reactive<any>({ code: '1234' })
const form = useTemplateRef('form')

// Mimics mask libraries such as maska: format the initial value in a
// microtask after mount and dispatch a synthetic `input` event.
const vMask = {
  mounted(el: HTMLElement) {
    const input = el instanceof HTMLInputElement ? el : el.querySelector('input')
    if (!input) return

    queueMicrotask(() => {
      input.value = input.value.replace(/^(\d{2})(\d{2})$/, '$1 $2')
      input.dispatchEvent(new CustomEvent('input', { detail: input.value }))
    })
  }
}
</script>

<template>
  <UForm ref="form" :state="state">
    <UFormField name="code">
      <UInput v-model="state.code" v-mask />
    </UFormField>
  </UForm>
</template>
