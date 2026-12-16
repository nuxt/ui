<script setup lang="ts">
import theme from '#build/ui/password-input'

const colors = Object.keys(theme.variants.color)
const sizes = Object.keys(theme.variants.size)
const variants = Object.keys(theme.variants.variant)

const attrs = reactive({
  color: [theme.defaultVariants.color],
  size: [theme.defaultVariants.size],
  variant: [theme.defaultVariants.variant]
})

const visible = ref(false)
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" multiple />
    <USelect v-model="attrs.size" :items="sizes" multiple />
    <USelect v-model="attrs.variant" :items="variants" multiple />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <UPasswordInput placeholder="Password" autofocus aria-label="Password" v-bind="props" />
    <UPasswordInput placeholder="Password" highlight aria-label="Password" v-bind="props" />
    <UPasswordInput v-model:visible="visible" default-value="hunter2" icon="i-lucide-key-round" aria-label="Password" v-bind="props" />
    <UPasswordInput placeholder="Password" disabled aria-label="Password" v-bind="props" />
    <UPasswordInput placeholder="Password" :toggle="false" aria-label="Password" v-bind="props" />
    <UField label="New password" description="At least 8 characters." v-bind="props">
      <UPasswordInput auto-complete="new-password" class="w-full" />
    </UField>
  </Matrix>
</template>
