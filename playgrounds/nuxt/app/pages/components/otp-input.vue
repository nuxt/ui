<script setup lang="ts">
import theme from '#build/ui/otp-input'

const colors = Object.keys(theme.variants.color)
const sizes = Object.keys(theme.variants.size)
const variants = Object.keys(theme.variants.variant)

const attrs = reactive({
  color: [theme.defaultVariants.color],
  size: [theme.defaultVariants.size],
  variant: [theme.defaultVariants.variant]
})

const onValueCommit = (value: string) => {
  console.log(value)
}
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" multiple />
    <USelect v-model="attrs.size" :items="sizes" multiple />
    <USelect v-model="attrs.variant" :items="variants" multiple />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <UOtpInput placeholder="○" autofocus aria-label="Code" v-bind="props" @value-commit="onValueCommit" />
    <UOtpInput placeholder="○" highlight aria-label="Code" v-bind="props" />
    <UOtpInput placeholder="○" disabled aria-label="Code" v-bind="props" />
    <UOtpInput placeholder="○" mask default-value="123" aria-label="Code" v-bind="props" />
    <UOtpInput placeholder="○" pattern="digits" :separator="3" aria-label="Code" v-bind="props" />
  </Matrix>
</template>
