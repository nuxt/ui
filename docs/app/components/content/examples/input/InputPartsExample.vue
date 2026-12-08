<script setup lang="ts">
import { InputGroup, Input, InputClear, InputLeading, InputTrailing } from '@nuxt/ui/input'
</script>

<template>
  <InputGroup leading trailing class="w-64">
    <Input type="search" placeholder="Search people" aria-label="Search people" />

    <InputLeading>
      <span class="text-muted">@</span>
    </InputLeading>

    <InputTrailing>
      <InputClear />
    </InputTrailing>
  </InputGroup>
</template>
