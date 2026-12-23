<script setup lang="ts">
const paths = [
  'app/app.vue',
  'app/pages/index.vue',
  'app/pages/about.vue',
  'public/',
  'nuxt.config.ts',
  'package.json'
]

const files = new Set(paths.filter(path => !path.endsWith('/')))
const toast = useToast()

async function open(value: string) {
  if (!files.has(value)) {
    return
  }

  await new Promise(resolve => setTimeout(resolve, 600))

  toast.add({ title: `Opened ${value}` })
}
</script>

<template>
  <UTree
    :paths="paths"
    :default-expanded="['app', 'app/pages']"
    default-value="app/app.vue"
    activation="automatic"
    aria-label="Project"
    @action="open"
  />
</template>
