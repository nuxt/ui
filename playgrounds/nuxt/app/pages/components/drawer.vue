<script setup lang="ts">
import type { DrawerProps } from '@nuxt/ui'
import { defineAsyncComponent } from 'vue'
import theme from '#build/ui/drawer'

const LazyDrawerExample = defineAsyncComponent(() => import('../../components/DrawerExample.vue'))

const sides = ['top', 'right', 'bottom', 'left', 'start', 'end'] as const
const sizes = Object.keys(theme.variants.size) as Array<keyof typeof theme.variants.size>

const open = ref(false)
const inset = ref(true)
const handle = ref(true)
const side = ref<typeof sides[number]>('bottom')
const size = ref<typeof sizes[number]>('md')

const snapPoints = [0.4, 0.75, 1]
const snapPoint = ref<DrawerProps['snapPoint']>(0.4)

const fruit = ref('Apple')
const clicks = ref(0)

const count = ref(0)
const overlay = useOverlay()
const toast = useToast()

const drawer = overlay.create(LazyDrawerExample, {
  props: {
    count: count.value
  }
})

function openDrawer() {
  count.value++

  drawer.open({ count: count.value })
}

function showAttempt({ reason }: { reason: string }) {
  toast.add({ title: 'Dismissal refused', description: `Reason: ${reason}` })
}
</script>

<template>
  <Navbar>
    <USwitch v-model="inset" label="Inset" />
    <USwitch v-model="handle" label="Handle" />
    <USelect v-model="side" :items="[...sides]" class="w-28" />
    <USelect v-model="size" :items="sizes" class="w-20" />
  </Navbar>

  <div class="flex flex-col gap-2 min-h-0">
    <UDrawer
      v-model:open="open"
      title="Drawer with v-model"
      :side="side"
      :size="size"
      :inset="inset"
      :handle="handle"
    >
      <UButton color="neutral" variant="outline" label="Open with v-model" />

      <template #body>
        <Placeholder class="min-h-48 size-full" />
      </template>

      <template #footer>
        <UButton label="Cancel" color="neutral" variant="outline" @click="open = false" />
        <UButton label="Submit" color="neutral" />
      </template>
    </UDrawer>

    <UDrawer
      title="Drawer"
      description="Open another one from the same side."
      :side="side"
      :size="size"
      :inset="inset"
      :handle="handle"
    >
      <UButton color="neutral" variant="outline" label="Open nested" />

      <template #body>
        <Placeholder class="min-h-48 size-full" />
      </template>

      <template #footer>
        <UDrawer
          title="Nested drawer"
          description="The parent stays mounted behind this one."
          :side="side"
          :size="size"
          :inset="inset"
          :handle="handle"
        >
          <UButton color="neutral" variant="outline" label="Open second" />

          <template #body>
            <Placeholder class="min-h-48 size-full" />
          </template>

          <template #footer>
            <UDrawer
              title="Third drawer"
              description="Two drawers are stacked behind this one."
              :side="side"
              :size="size"
              :inset="inset"
              :handle="handle"
            >
              <UButton color="neutral" variant="outline" label="Open third" />

              <template #body>
                <Placeholder class="min-h-48 size-full" />
              </template>
            </UDrawer>
          </template>
        </UDrawer>
      </template>
    </UDrawer>

    <UDrawer
      v-model:snap-point="snapPoint"
      title="Drawer with snap points"
      :description="`Snapped at ${snapPoint}.`"
      :snap-points="snapPoints"
      :inset="inset"
      :handle="handle"
    >
      <UButton color="neutral" variant="outline" label="Open with snap points" />

      <template #body>
        <Placeholder class="size-full" />
      </template>
    </UDrawer>

    <UDrawer
      title="Drawer with a form"
      description="A select, and a click inside a clickable parent."
      :side="side"
      :size="size"
      :inset="inset"
      :handle="handle"
    >
      <UButton color="neutral" variant="outline" label="Open with a form" />

      <template #body>
        <div class="flex flex-col gap-4">
          <USelect v-model="fruit" :items="['Apple', 'Banana', 'Cherry']" class="w-48" />

          <div class="p-4 rounded-md bg-soft" @click="clicks++">
            <UButton label="Click inside" color="neutral" variant="subtle" />
            <span class="ms-2 text-sm text-muted">{{ clicks }} clicks</span>
          </div>
        </div>
      </template>
    </UDrawer>

    <UDrawer
      title="Drawer prevent close"
      description="This drawer has `dismissible: false` so clicking outside, pressing escape and swiping are all blocked."
      :dismissible="false"
      :side="side"
      :size="size"
      :inset="inset"
      :handle="handle"
      @dismiss-attempt="showAttempt"
    >
      <UButton label="Open unclosable" color="neutral" variant="outline" />

      <template #body>
        <Placeholder class="min-h-48 size-full" />
      </template>
    </UDrawer>

    <UDrawer
      title="Drawer without modal"
      description="This drawer has `modal: false` to interact with outside content."
      :modal="false"
      :side="side"
      :size="size"
      :inset="inset"
      :handle="handle"
    >
      <UButton label="Open without modal" color="neutral" variant="outline" />

      <template #body>
        <Placeholder class="min-h-48 size-full" />
      </template>
    </UDrawer>

    <UDrawer
      title="Drawer without close button"
      description="This drawer has `close: false` prop."
      :close="false"
      :side="side"
      :size="size"
      :inset="inset"
      :handle="handle"
    >
      <UButton label="Open without close button" color="neutral" variant="outline" />

      <template #body>
        <Placeholder class="min-h-48 size-full" />
      </template>
    </UDrawer>

    <UDrawer
      title="Drawer with custom close button"
      description="The `close` prop inherits from the Button props."
      :close="{ color: 'primary', variant: 'solid' }"
      :ui="{ close: 'rounded-full' }"
      :side="side"
      :size="size"
      :inset="inset"
      :handle="handle"
    >
      <UButton label="Open with custom close button" color="neutral" variant="outline" />

      <template #body>
        <Placeholder class="min-h-48 size-full" />
      </template>
    </UDrawer>

    <UButton label="Open programmatically" color="neutral" variant="outline" @click="openDrawer" />

    <UDrawer title="Drawer with scoped slot close" :side="side" :size="size" :inset="inset" :handle="handle">
      <UButton color="neutral" variant="outline" label="Open with scoped slot close" />

      <template #body="{ close }">
        <UButton label="Close with scoped slot close" @click="close()" />
      </template>
    </UDrawer>
  </div>
</template>
