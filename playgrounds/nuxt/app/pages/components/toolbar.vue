<script setup lang="ts">
import type { ToolbarItem } from '@nuxt/ui'

const bold = ref(true)
const italic = ref(false)
const log = ref<string[]>([])

function say(message: string) {
  log.value = [message, ...log.value].slice(0, 5)
}

const items = computed<ToolbarItem[]>(() => [{
  icon: 'i-lucide-undo',
  tooltip: { text: 'Undo' },
  onClick: () => say('Undo')
}, {
  'icon': 'i-lucide-redo',
  'aria-label': 'Redo',
  'disabled': true
}, {
  type: 'separator'
}, {
  type: 'group',
  label: 'Formatting',
  items: [{
    'type': 'toggle',
    'icon': 'i-lucide-bold',
    'aria-label': 'Bold',
    'pressed': bold.value,
    'onPressedChange': (pressed: boolean) => {
      bold.value = pressed
      say(`Bold ${pressed ? 'on' : 'off'}`)
    }
  }, {
    type: 'toggle',
    icon: 'i-lucide-italic',
    tooltip: { text: 'Italic', kbds: ['meta', 'i'] },
    pressed: italic.value,
    onPressedChange: (pressed: boolean) => italic.value = pressed
  }, {
    type: 'toggle',
    icon: 'i-lucide-underline',
    tooltip: { text: 'Underline' },
    defaultPressed: true
  }]
}, {
  type: 'separator'
}, {
  label: 'Insert',
  trailingIcon: 'i-lucide-chevron-down',
  items: [{
    label: 'Image',
    icon: 'i-lucide-image',
    onSelect: () => say('Insert image')
  }, {
    label: 'Table',
    icon: 'i-lucide-table',
    onSelect: () => say('Insert table')
  }, {
    type: 'separator'
  }, {
    label: 'Horizontal rule',
    icon: 'i-lucide-minus',
    onSelect: () => say('Insert rule')
  }]
}, {
  label: 'Docs',
  icon: 'i-lucide-book-open',
  to: 'https://ui.nuxt.com',
  target: '_blank'
}])

const toolItems: ToolbarItem[] = [{
  'type': 'toggle',
  'icon': 'i-lucide-mouse-pointer-2',
  'aria-label': 'Select',
  'defaultPressed': true
}, {
  'type': 'toggle',
  'icon': 'i-lucide-pencil',
  'aria-label': 'Draw'
}, {
  'type': 'toggle',
  'icon': 'i-lucide-square',
  'aria-label': 'Shape'
}, {
  type: 'separator'
}, {
  'icon': 'i-lucide-trash-2',
  'aria-label': 'Delete',
  'color': 'error'
}]

const align = ref(['left'])
const alignItems = [
  { 'value': 'left', 'icon': 'i-lucide-align-left', 'aria-label': 'Align left' },
  { 'value': 'center', 'icon': 'i-lucide-align-center', 'aria-label': 'Align center' },
  { 'value': 'right', 'icon': 'i-lucide-align-right', 'aria-label': 'Align right' }
]
</script>

<template>
  <Navbar />

  <div class="flex flex-col items-start gap-8">
    <UToolbar :items="items" aria-label="Formatting" class="rounded-md border border-default p-1">
      <UToggleGroup v-model="align" :items="alignItems" aria-label="Alignment" />
    </UToolbar>

    <div class="flex items-start gap-8">
      <UToolbar :items="toolItems" orientation="vertical" aria-label="Canvas" class="rounded-md border border-default p-1" />

      <UToolbar :items="items" size="sm" disabled aria-label="Disabled" />
    </div>

    <ol class="text-sm text-muted">
      <li v-for="(line, index) in log" :key="index">
        {{ line }}
      </li>
    </ol>
  </div>
</template>
