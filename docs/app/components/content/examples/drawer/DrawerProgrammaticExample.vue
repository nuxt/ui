<script setup lang="ts">
import { LazyDrawerProgrammaticComponentExample } from '#components'

const count = ref(0)

const toast = useToast()
const overlay = useOverlay()

const drawer = overlay.create(LazyDrawerProgrammaticComponentExample)

async function open() {
  const instance = drawer.open({
    count: count.value
  })

  const shouldIncrement = await instance.result

  if (shouldIncrement) {
    count.value++

    toast.add({
      title: `Success: ${shouldIncrement}`,
      color: 'success',
      id: 'drawer-success'
    })

    // Update the count
    drawer.patch({
      count: count.value
    })
    return
  }

  toast.add({
    title: `Dismissed: ${shouldIncrement}`,
    color: 'error',
    id: 'drawer-dismiss'
  })
}
</script>

<template>
  <UButton label="Open" color="neutral" variant="subtle" @click="open" />
</template>
