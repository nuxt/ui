<script setup lang="ts">
const items = [
  { label: 'France', icon: 'i-lucide-map-pin', value: 'FR' },
  { label: 'Germany', icon: 'i-lucide-map-pin', value: 'DE' },
  { label: 'Italy', icon: 'i-lucide-map-pin', value: 'IT' },
  { label: 'Spain', icon: 'i-lucide-map-pin', value: 'ES' },
  { label: 'Netherlands', icon: 'i-lucide-map-pin', value: 'NL' },
  { label: 'Poland', icon: 'i-lucide-map-pin', value: 'PL' },
  { label: 'Belgium', icon: 'i-lucide-map-pin', value: 'BE' },
  { label: 'Portugal', icon: 'i-lucide-map-pin', value: 'PT' }
]

const target = ref<string[]>([])
const sourceSelection = ref<string[]>([])
const targetSelection = ref<string[]>([])

const sourceItems = computed(() => items.filter(item => !target.value.includes(item.value)))
const targetItems = computed(() => items.filter(item => target.value.includes(item.value)))

function transferSelected() {
  target.value = [...target.value, ...sourceSelection.value]
  sourceSelection.value = []
}

function removeSelected() {
  target.value = target.value.filter(value => !targetSelection.value.includes(value))
  targetSelection.value = []
}
</script>

<template>
  <div class="flex items-stretch gap-4 w-full">
    <UField label="Available" class="flex-1">
      <UListbox v-model="sourceSelection" :items="sourceItems" multiple class="w-full h-60" />
    </UField>

    <div class="flex flex-col items-center justify-center gap-1">
      <UButton
        icon="i-lucide-chevron-right"
        color="neutral"
        variant="outline"
        aria-label="Add the selected countries"
        :disabled="!sourceSelection.length"
        @click="transferSelected"
      />
      <UButton
        icon="i-lucide-chevron-left"
        color="neutral"
        variant="outline"
        aria-label="Remove the selected countries"
        :disabled="!targetSelection.length"
        @click="removeSelected"
      />
    </div>

    <UField label="Selected" class="flex-1">
      <UListbox v-model="targetSelection" :items="targetItems" multiple class="w-full h-60" />
    </UField>
  </div>
</template>
