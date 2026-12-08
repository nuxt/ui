<script setup lang="ts">
import { NumberInput, NumberInputGroup, NumberInputControl, NumberInputLeading, NumberInputScrubArea, NumberInputScrubAreaCursor } from '@nuxt/ui/number-input'

const fields = [
  { label: 'X position', handle: 'X', defaultValue: 120 },
  { label: 'Y position', handle: 'Y', defaultValue: 48 },
  { label: 'Width', handle: 'W', defaultValue: 320, min: 0 },
  { label: 'Height', handle: 'H', defaultValue: 240, min: 0 }
]
</script>

<template>
  <div class="grid grid-cols-2 gap-2 w-64">
    <NumberInput
      v-for="field in fields"
      :key="field.label"
      :default-value="field.defaultValue"
      :min="field.min"
      :increment="false"
      :decrement="false"
      leading
      size="sm"
    >
      <NumberInputGroup>
        <NumberInputLeading>
          <NumberInputScrubArea :pixels-per-step="1" class="cursor-ew-resize text-muted select-none">
            <span aria-hidden="true">{{ field.handle }}</span>

            <NumberInputScrubAreaCursor>
              <UIcon name="i-lucide-move-horizontal" class="size-4 -ms-2 -mt-2" />
            </NumberInputScrubAreaCursor>
          </NumberInputScrubArea>
        </NumberInputLeading>

        <NumberInputControl :aria-label="field.label" />
      </NumberInputGroup>
    </NumberInput>
  </div>
</template>
