<script setup lang="ts">
import { reactive, useTemplateRef } from 'vue'
import { UField, UInput, UForm } from '#components'

const state = reactive<any>({})
const form = useTemplateRef('form')
</script>

<template>
  <UForm id="42" ref="form" :state="state">
    <UField id="emailField" name="email">
      <UInput id="email" v-model="state.email" />
    </UField>
    <UField id="passwordField" name="password">
      <UInput id="password" v-model="state.password" />
    </UField>
  </UForm>
</template>
