<script setup lang="ts">
type PhotoAction = 'share' | 'duplicate' | 'delete'

const toast = useToast()
const photo = createDrawerController<undefined, PhotoAction>()

async function choose() {
  const { returnValue } = await photo.open()

  toast.add({ title: returnValue ? `Chose ${returnValue}` : 'Canceled' })
}
</script>

<template>
  <UButton label="Photo options" color="neutral" variant="subtle" @click="choose" />

  <UDrawer :controller="photo" title="Beach.jpg" description="Taken today at 9:41." :ui="{ content: 'max-w-sm mx-auto' }">
    <template #body="{ close }">
      <div class="flex flex-col gap-2">
        <UButton
          label="Share"
          icon="i-lucide-share"
          color="neutral"
          variant="outline"
          block
          @click="close('share')"
        />
        <UButton
          label="Duplicate"
          icon="i-lucide-copy"
          color="neutral"
          variant="outline"
          block
          @click="close('duplicate')"
        />
        <UButton
          label="Delete"
          icon="i-lucide-trash"
          color="error"
          variant="soft"
          block
          @click="close('delete')"
        />
        <UButton label="Cancel" color="neutral" variant="ghost" block @click="close()" />
      </div>
    </template>
  </UDrawer>
</template>
