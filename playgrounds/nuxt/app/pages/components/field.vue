<script setup lang="ts">
import theme from '#build/ui/field'

const sizes = Object.keys(theme.variants.size)
const orientations = Object.keys(theme.variants.orientation)

const attrs = reactive({
  size: [theme.defaultVariants.size],
  orientation: ['vertical' as const]
})

// `required` goes on the control, the field marks its label from it
const feedbacks: { required?: boolean, [key: string]: any }[] = [
  {},
  { required: true },
  { description: 'This is a description' },
  { error: 'This is an error' },
  { hint: 'This is a hint' },
  { help: 'Help! I need somebody!' },
  { disabled: true, description: 'This is a description', hint: 'This is a hint', help: 'Help! I need somebody!' },
  { disabled: true, error: 'This is an error' }
]
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.size" :items="sizes" placeholder="Size" multiple />
    <USelect v-model="attrs.orientation" :items="orientations" placeholder="Orientation" multiple />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <template v-for="(feedback, index) in feedbacks" :key="index">
      <UField label="Email" name="email" v-bind="{ ...feedback, required: undefined, ...props }" class="data-[orientation=horizontal]:w-full">
        <UInput placeholder="john@lennon.com" :required="feedback.required" />
      </UField>
    </template>
  </Matrix>
</template>
