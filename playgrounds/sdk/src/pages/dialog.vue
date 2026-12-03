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

const invoices = [{ id: 'INV-002', customer: 'Globex' }, { id: 'INV-003', customer: 'Initech' }]
const reminder = useTemplateRef('reminder')
const result = ref<string>()

async function remind(invoice: typeof invoices[number]) {
  const { reason, returnValue } = await reminder.value!.controller.open({ payload: invoice })
  result.value = `${invoice.customer}: ${returnValue ?? reason}`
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

  <Example title="Title element" description="The title is an h2 by default, the as prop renders it as another heading.">
    <UDialog title="An h3 title" :as="{ title: 'h3' }">
      <UButton label="as title h3" color="neutral" variant="outline" />
    </UDialog>
  </Example>

  <Example title="Trigger" description="trigger.shortcut opens the dialog from the keyboard, here with mod+j.">
    <UDialog title="Opened with a shortcut" :trigger="{ shortcut: 'mod+j' }">
      <UButton label="shortcut" color="neutral" variant="outline">
        <template #trailing>
          <UKbd value="meta" />
          <UKbd value="J" />
        </template>
      </UButton>
    </UDialog>
  </Example>

  <Example title="Controller and payload" description="The exposed controller opens the dialog with a payload the slots read from state, and resolves with the return value passed to close.">
    <UButton
      v-for="invoice in invoices"
      :key="invoice.id"
      :label="`Remind ${invoice.customer}`"
      color="neutral"
      variant="outline"
      @click="remind(invoice)"
    />
    <span v-if="result" class="text-sm text-muted">{{ result }}</span>

    <UDialog ref="reminder" :ui="{ footer: 'justify-end' }">
      <template #title="{ state }">
        Remind {{ (state.payload as typeof invoices[number] | undefined)?.customer }}
      </template>

      <template #footer="{ close }">
        <UButton label="Cancel" color="neutral" variant="outline" @click="close" />
        <UButton label="Send" color="neutral" @click="close('send')" />
      </template>
    </UDialog>
  </Example>

  <Example title="Inside a frame" description="content.inline keeps the dialog and its backdrop in their positioned parent.">
    <div class="relative grid place-items-center w-full h-56 rounded-md border border-dashed border-default overflow-hidden">
      <UDialog
        title="Inline"
        modal="trap-focus"
        backdrop
        :close-on-outside-press="false"
        :content="{ inline: true }"
        :ui="{ content: 'w-[calc(100%-2rem)]' }"
      >
        <UButton label="inline" color="neutral" variant="outline" />
      </UDialog>
    </div>
  </Example>

  <Example title="Controlled and programmatic" description="v-model:open, and useOverlay, which mounts the dialog itself and resolves with what it closes with.">
    <UButton label="v-model" color="neutral" variant="outline" @click="open = true" />
    <UDialog v-model:open="open" title="Controlled" />

    <UButton label="useOverlay" color="neutral" variant="outline" @click="ask" />
    <span v-if="answer !== undefined" class="text-sm text-muted">Answered {{ answer }}</span>
  </Example>
</template>
