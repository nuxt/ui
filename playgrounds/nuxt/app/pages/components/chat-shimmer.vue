<script setup lang="ts">
const duration = ref(2)
const spread = ref(2)
</script>

<template>
  <Navbar>
    <UField label="Duration" orientation="horizontal">
      <UNumberInput v-model="duration" class="w-28" />
    </UField>
    <UField label="Spread" orientation="horizontal">
      <UNumberInput v-model="spread" class="w-28" />
    </UField>
  </Navbar>

  <UChatShimmer text="Thinking about it..." :duration="duration" :spread="spread" />
</template>
