<script setup lang="ts">
import { reactive, useTemplateRef } from 'vue'
import { UField, UInput, UForm } from '#components'

const state = reactive<any>({})
const form = useTemplateRef('form')
</script>

<template>
  <UForm id="42" ref="form" :state="state">
    <UField id="field" name="value">
      <UInput id="input" v-model="state.value" />
    </UField>
  </UForm>
</template>
