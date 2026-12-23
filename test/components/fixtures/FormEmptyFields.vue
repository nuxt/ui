<script setup lang="ts">
import { reactive, useTemplateRef } from 'vue'

const state = reactive<any>({})
const form = useTemplateRef('form')
</script>

<template>
  <UForm ref="form" :state>
    <UField name="field1">
      <UInput />
    </UField>
    <UField name="field2" />
    <UField />
  </UForm>
</template>
