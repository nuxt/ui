<script setup lang="ts">
const value = ref(1500)
</script>

<template>
  <UNumberInput
    v-model="value"
    :format="{
      style: 'currency',
      currency: 'EUR',
      currencyDisplay: 'code',
      currencySign: 'accounting'
    }"
  />
</template>
