<script setup lang="ts">
const page = ref(5)
</script>

<template>
  <Navbar />

  <div class="flex flex-col gap-4">
    <div class="flex flex-col gap-2">
      <p>With buttons (default)</p>
      <UPagination v-model:page="page" :total="100" />
    </div>

    <div class="flex flex-col gap-2">
      <p>With links</p>
      <UPagination v-model:page="page" :total="100" :get-href="page => `?page=${page}`" />
    </div>

    <div class="flex flex-col gap-2">
      <p>Disabled</p>
      <UPagination :total="100" :default-page="5" disabled />
    </div>
  </div>
</template>
