<script setup lang="ts">
const page = ref(5)
</script>

<template>
  <UPagination v-model:page="page" :total="100" :get-href="page => `?page=${page}#with-links`" />
</template>
