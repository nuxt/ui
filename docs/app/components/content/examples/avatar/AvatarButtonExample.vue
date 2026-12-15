<script setup lang="ts">
const toast = useToast()
</script>

<template>
  <UAvatar
    as="button"
    type="button"
    src="https://github.com/benjamincanac.png"
    alt=""
    aria-label="Benjamin Canac"
    class="cursor-pointer outline-primary focus-visible:outline-2 focus-visible:outline-offset-2"
    @click="toast.add({ title: 'Open the profile of Benjamin Canac' })"
  />
</template>
