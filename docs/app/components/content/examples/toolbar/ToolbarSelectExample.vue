<script setup lang="ts">
import { Toolbar, ToolbarButton } from '@nuxt/ui/toolbar'
import { Select, SelectTrigger, SelectValue, SelectTrailing, SelectTrailingIcon, SelectContent, SelectList, SelectItem, SelectItemWrapper, SelectItemText, SelectItemIndicator } from '@nuxt/ui/select'

const zooms = ['50%', '75%', '100%', '150%', '200%']
const zoom = ref('100%')
const index = computed(() => zooms.indexOf(zoom.value))
</script>

<template>
  <Toolbar aria-label="View">
    <ToolbarButton icon="i-lucide-zoom-out" aria-label="Zoom out" :disabled="index === 0" @click="zoom = zooms[index - 1]!" />

    <Select v-model="zoom" :items="zooms" variant="ghost" trailing>
      <ToolbarButton aria-label="Zoom">
        <template #render="{ props }">
          <SelectTrigger v-bind="props">
            <SelectValue />

            <SelectTrailing>
              <SelectTrailingIcon name="i-lucide-chevrons-up-down" />
            </SelectTrailing>
          </SelectTrigger>
        </template>
      </ToolbarButton>

      <SelectContent>
        <SelectList>
          <SelectItem v-for="item in zooms" :key="item" :value="item" :label="item">
            <SelectItemWrapper>
              <SelectItemText />
            </SelectItemWrapper>

            <SelectItemIndicator />
          </SelectItem>
        </SelectList>
      </SelectContent>
    </Select>

    <ToolbarButton icon="i-lucide-zoom-in" aria-label="Zoom in" :disabled="index === zooms.length - 1" @click="zoom = zooms[index + 1]!" />
  </Toolbar>
</template>
