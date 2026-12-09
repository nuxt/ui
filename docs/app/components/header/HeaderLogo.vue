<script setup lang="ts">
const logoRef = ref()

const toast = useToast()
const appConfig = useAppConfig()
const { copy } = useClipboard()

const studioIcons = useStudioIcons()

const items = computed(() => [{
  label: 'Copy logo as SVG',
  icon: 'i-simple-icons-nuxtdotjs',
  onSelect() {
    if (!logoRef.value) {
      return
    }

    copy(logoRef.value.$el.outerHTML)

    toast.add({
      title: 'Nuxt logo copied as SVG',
      description: 'You can now paste it into your project',
      icon: appConfig.ui.icons.success,
      color: 'success'
    })
  }
}, {
  type: 'separator' as const
}, {
  label: 'Browse design kit',
  icon: studioIcons.shapes,
  to: 'https://nuxt.com/design-kit',
  target: '_blank'
}])
</script>

<template>
  <UMenu :items="items">
    <template #context>
      <NuxtLink to="/" class="flex items-end gap-2 font-bold text-xl text-strong min-w-0 outline-focus focus-visible:outline-3 shrink-0 rounded-md p-1 -ms-1" aria-label="Nuxt UI">
        <Logo ref="logoRef" class="w-auto h-6 shrink-0" />
      </NuxtLink>
    </template>
  </UMenu>
</template>
