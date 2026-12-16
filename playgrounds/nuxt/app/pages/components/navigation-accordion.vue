<script setup lang="ts">
import type { NavigationAccordionItem } from '@nuxt/ui'
import theme from '#build/ui/navigation-accordion'

const colors = Object.keys(theme.variants.color)
const variants = Object.keys(theme.variants.variant)

const attrs = reactive({
  color: [theme.defaultVariants.color],
  variant: [theme.defaultVariants.variant]
})

const highlight = ref(true)
const highlightColor = ref()
const multiple = ref(true)

const items = [{
  type: 'group' as const,
  label: 'Guide',
  items: [{
    label: 'Getting Started',
    icon: 'i-lucide-book-open',
    badge: 'New',
    children: [{
      label: 'Introduction',
      to: '/components/navigation-accordion'
    }, {
      label: 'Installation',
      to: '/installation'
    }, {
      label: 'Advanced',
      children: [{
        label: 'Theming',
        to: '/theming'
      }, {
        label: 'Composables',
        to: '/composables'
      }]
    }]
  }, {
    label: 'Components',
    icon: 'i-lucide-box',
    to: '/components/navigation-menu',
    children: [{
      label: 'Link',
      to: '/components/link'
    }, {
      label: 'Dialog',
      to: '/components/dialog'
    }, {
      label: 'NavigationMenu',
      to: '/components/navigation-menu'
    }]
  }]
}, {
  type: 'separator' as const
}, {
  label: 'GitHub',
  icon: 'i-simple-icons-github',
  to: 'https://github.com/nuxt/ui',
  target: '_blank'
}, {
  label: 'Help',
  icon: 'i-lucide-circle-help',
  disabled: true
}] satisfies NavigationAccordionItem[]
</script>

<template>
  <Navbar>
    <USelect v-model="attrs.color" :items="colors" placeholder="Color" multiple />
    <USelect v-model="attrs.variant" :items="variants" placeholder="Variant" multiple />
    <USwitch v-model="highlight" label="Highlight" />
    <USelect v-model="highlightColor" :items="colors" placeholder="Highlight color" />
    <USwitch v-model="multiple" label="Multiple" />
  </Navbar>

  <Matrix v-slot="props" :attrs="attrs">
    <UNavigationAccordion
      :items="items"
      :multiple="multiple"
      :highlight="highlight"
      :highlight-color="highlightColor"
      v-bind="props"
      class="w-56"
    />
  </Matrix>
</template>
