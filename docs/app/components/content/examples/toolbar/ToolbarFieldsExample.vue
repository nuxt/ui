<script setup lang="ts">
import { Toolbar, ToolbarInput, ToolbarSeparator } from '@nuxt/ui/toolbar'
import { NumberInput, NumberInputGroup, NumberInputControl } from '@nuxt/ui/number-input'
import { InputGroup, Input, InputLeading } from '@nuxt/ui/input'
</script>

<template>
  <Toolbar aria-label="Text">
    <NumberInput :default-value="14" :min="8" :max="72" size="sm">
      <NumberInputGroup class="w-20">
        <ToolbarInput>
          <template #render="{ props }">
            <NumberInputControl v-bind="props" aria-label="Font size" />
          </template>
        </ToolbarInput>
      </NumberInputGroup>
    </NumberInput>

    <ToolbarSeparator />

    <InputGroup size="sm" leading class="w-40">
      <ToolbarInput>
        <template #render="{ props }">
          <Input v-bind="props" type="search" placeholder="Find..." aria-label="Find" />
        </template>
      </ToolbarInput>

      <InputLeading>
        <UIcon name="i-lucide-search" class="size-4 text-muted" />
      </InputLeading>
    </InputGroup>
  </Toolbar>
</template>
