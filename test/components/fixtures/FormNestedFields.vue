<script setup lang="ts">
import { z } from 'zod'
import { reactive, useTemplateRef } from 'vue'

const state = reactive<any>({
  nested: { }
})

const nestedSchema = z.object({
  first: z.string().min(1),
  second: z.string().min(1)
})

const form = useTemplateRef('form')
</script>

<template>
  <UForm ref="form" :state="state">
    <UForm name="nested" :schema="nestedSchema" nested>
      <UField id="firstField" name="first">
        <UInput id="first" v-model="state.nested.first" />
      </UField>
      <UField id="secondField" name="second">
        <UInput id="second" v-model="state.nested.second" />
      </UField>
    </UForm>
  </UForm>
</template>
