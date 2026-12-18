<script setup lang="ts">
const props = defineProps<{
  category: string
}>()

const { data: components } = await useAsyncData(`components-${props.category}`, () => {
  return queryCollection('docs')
    .where('path', 'LIKE', '/docs/components/%')
    .where('extension', '=', 'md')
    .where('category', '=', props.category)
    .where('index', 'IS NULL')
    .select('path', 'title', 'description')
    .all()
})
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
    <UPageCard
      v-for="(component, index) in components"
      :key="component.path"
      :title="component.title"
      :description="component.description"
      :to="component.path"
      :ui="{
        root: 'overflow-hidden group ring-default',
        header: 'mb-0',
        container: 'p-0 lg:p-0',
        body: 'p-4',
        title: 'text-[15px] font-medium',
        description: 'line-clamp-2 mt-0.5'
      }"
    >
      <template #header>
        <div class="rounded-md rounded-b-none border border-default dark:border-strong overflow-hidden aspect-video -m-px bg-tint bg-clip-padding">
          <UColorModeImage
            :light="`${component.path.replace('/docs/components/', '/components/light/')}.png`"
            :dark="`${component.path.replace('/docs/components/', '/components/dark/')}.png`"
            class="group-hover:scale-105 transition-transform size-full"
            :loading="index >= 4 ? 'lazy' : 'eager'"
            width="640"
            height="360"
            :alt="`${component.title} preview`"
          />
        </div>
      </template>
    </UPageCard>
  </div>
</template>
