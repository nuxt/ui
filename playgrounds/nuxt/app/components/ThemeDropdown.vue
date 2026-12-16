<script setup lang="ts">
import type { MenuItem } from '@nuxt/ui'
import tailwindColors from 'tailwindcss/colors'

// Switches a palette at runtime by writing the alias's shades on the root element
const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const

// The Vue playground renders this too, so no Nuxt `useState`
const primary = ref('sky')
const neutral = ref('gray')

function setAlias(alias: 'primary' | 'neutral', palette: string) {
  const shade = (tailwindColors as Record<string, Record<number, string>>)[palette]
  if (!shade) return
  for (const stop of shades) {
    const value = shade[stop]
    if (value) document.documentElement.style.setProperty(`--ui-color-${alias}-${stop}`, value)
  }
}

// Tailwind's own `neutral` as its values, the `neutral` alias having taken its
// `--color-neutral-*` names
function chipColor(palette: string, shade: 400 | 500) {
  return palette === 'neutral' ? tailwindColors.neutral[shade] : `var(--color-${palette}-${shade})`
}

const colors = ['red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose']
const neutrals = ['slate', 'gray', 'zinc', 'neutral', 'stone', 'taupe', 'mauve', 'mist', 'olive']

const items = computed<MenuItem<{ chip?: string }>[]>(() => [{
  type: 'submenu',
  label: 'Primary',
  chip: primary.value,
  items: [{
    type: 'radio-group',
    name: 'primary',
    value: primary.value,
    items: colors.map(color => ({ value: color, label: color, chip: color })),
    onValueChange(color) {
      primary.value = color
      setAlias('primary', color)
    }
  }]
}, {
  type: 'submenu',
  label: 'Neutral',
  chip: neutral.value,
  items: [{
    type: 'radio-group',
    name: 'neutral',
    value: neutral.value,
    items: neutrals.map(color => ({ value: color, label: color, chip: color })),
    onValueChange(color) {
      neutral.value = color
      setAlias('neutral', color)
    }
  }]
}])
</script>

<template>
  <UMenu :items="items" :content="{ side: 'right', align: 'start' }">
    <UButton
      icon="i-lucide-swatch-book"
      color="neutral"
      variant="ghost"
      class="data-open:bg-soft"
      aria-label="Switch theme"
    />

    <template #item-leading="{ item }">
      <div class="inline-flex items-center justify-center shrink-0 size-(--ui-control-icon-size)">
        <span
          class="rounded-full ring ring-bg bg-(--chip-light) dark:bg-(--chip-dark) size-2"
          :style="{
            '--chip-light': chipColor(item.chip, 500),
            '--chip-dark': chipColor(item.chip, 400)
          }"
        />
      </div>
    </template>
  </UMenu>
</template>
