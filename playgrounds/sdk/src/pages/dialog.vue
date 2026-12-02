<script setup lang="ts">
import Example from '../components/Example.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const open = ref(false)
const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const

const overlay = useOverlay()
const confirm = overlay.create(ConfirmDialog)
const answer = ref<boolean>()

async function ask() {
  answer.value = await confirm.open()
}
</script>

<template>
  <Example title="Basic" description="The trigger is the default slot, the content renders in the top layer.">
    <UDialog title="Dialog" description="A title and a description name and describe it.">
      <UButton label="Open" color="neutral" variant="outline" />

      <template #body>
        <div class="h-32 rounded-md border border-dashed border-default" />
      </template>
    </UDialog>
  </Example>

  <Example title="Sizes" description="The size prop sets the width.">
    <UDialog v-for="size in sizes" :key="size" :size="size" :title="`Size ${size}`">
      <UButton :label="size" color="neutral" variant="outline" />
    </UDialog>
  </Example>

  <Example title="Modality" description="modal: false leaves the page usable, trap-focus keeps Tab inside, a non dismissible dialog only closes from its buttons.">
    <UDialog title="Not modal" :modal="false" :backdrop="false">
      <UButton label="modal false" color="neutral" variant="outline" />
    </UDialog>
    <UDialog title="Trap focus" modal="trap-focus">
      <UButton label="trap-focus" color="neutral" variant="outline" />
    </UDialog>
    <UDialog title="Not dismissible" :dismissible="false">
      <UButton label="dismissible false" color="neutral" variant="outline" />
    </UDialog>
  </Example>

  <Example title="Presentation" description="A sheet from the bottom on small touch screens with presentation auto, always with sheet.">
    <UDialog title="Auto" presentation="auto">
      <UButton label="auto" color="neutral" variant="outline" />
    </UDialog>
    <UDialog title="Sheet" presentation="sheet">
      <UButton label="sheet" color="neutral" variant="outline" />
    </UDialog>
    <UDialog title="Fullscreen" fullscreen>
      <UButton label="fullscreen" color="neutral" variant="outline" />
    </UDialog>
  </Example>

  <Example title="Controlled and programmatic" description="v-model:open, and useOverlay, which mounts the dialog itself and resolves with what it closes with.">
    <UButton label="v-model" color="neutral" variant="outline" @click="open = true" />
    <UDialog v-model:open="open" title="Controlled" />

    <UButton label="useOverlay" color="neutral" variant="outline" @click="ask" />
    <span v-if="answer !== undefined" class="text-sm text-muted">Answered {{ answer }}</span>
  </Example>
</template>
