<script setup lang="ts">
import theme from '#build/ui/alert-dialog'

const sizes = Object.keys(theme.variants.size) as Array<keyof typeof theme.variants.size>
const size = ref<typeof sizes[number]>('md')
const open = ref(false)
const toast = useToast()

function onOpenChange(value: boolean, details: { reason: string, returnValue?: string }) {
  if (!value) {
    toast.add({ title: details.returnValue === 'confirm' ? 'Confirmed' : 'Canceled', description: `Reason: ${details.reason}` })
  }
}

let attempts = 0
async function deleteProject() {
  await new Promise(resolve => setTimeout(resolve, 1200))
  if (attempts++ % 2 === 0) {
    toast.add({ title: 'Couldn\'t delete the project', color: 'error' })
    throw new Error('Couldn\'t delete the project')
  }
}

const confirm = createConfirm<{ name: string }>()
const projects = ref(['Acme', 'Globex', 'Initech'])

async function remove(name: string) {
  if (await confirm({ name })) {
    projects.value = projects.value.filter(project => project !== name)
  }
}
</script>

<template>
  <Navbar>
    <USelect v-model="size" :items="sizes" />
  </Navbar>

  <div class="flex flex-col gap-2 min-h-0">
    <UAlertDialog title="Delete this project?" description="The project and its files will be deleted for everyone." :size="size" :confirm="{ label: 'Delete', color: 'error' }" @open-change="onOpenChange">
      <UButton label="Open" color="neutral" variant="outline" />
    </UAlertDialog>

    <UAlertDialog v-model:open="open" title="Discard unsaved changes?" description="Your edits will be lost if you leave without saving." :cancel="{ label: 'Keep editing' }" :confirm="{ label: 'Discard' }" />

    <UButton label="Open with v-model" color="neutral" variant="subtle" @click="open = true" />

    <UAlertDialog title="Delete this project?" description="The first attempt fails, the second one closes the alert dialog." pending-announcement="Deleting project" :confirm="{ label: 'Delete', color: 'error', onClick: deleteProject }">
      <UButton label="Open with async action" color="neutral" variant="outline" />
    </UAlertDialog>

    <UAlertDialog title="Delete this workspace?" description="All 12 projects and their deployments will be deleted for everyone on your team." :confirm="false">
      <UButton label="Open nested" color="neutral" variant="subtle" />

      <template #footer="{ close }">
        <UButton label="Cancel" color="neutral" variant="outline" @click="close()" />

        <UAlertDialog title="Are you absolutely sure?" description="There's no way to get the workspace back." :cancel="{ label: 'Go back' }" :confirm="{ label: 'Delete workspace', color: 'error' }" @open-change="(value, details) => !value && details.returnValue === 'confirm' && close('confirm')">
          <UButton label="Delete" color="error" />
        </UAlertDialog>
      </template>
    </UAlertDialog>

    <UAlertDialog title="Clear your history?" description="Recent searches and visited pages are removed from this device." :trigger="{ shortcut: 'mod+shift+h' }">
      <UButton label="Open with shortcut" color="neutral" variant="outline">
        <template #trailing>
          <UKbd value="meta" />
          <UKbd value="shift" />
          <UKbd value="h" />
        </template>
      </UButton>
    </UAlertDialog>

    <UAlertDialog title="Delete this project?" description="This alert dialog has a select in its body.">
      <UButton label="Open with a select" color="neutral" variant="subtle" />

      <template #body>
        <USelect :items="['Keep its deployments', 'Delete its deployments']" default-value="Keep its deployments" class="w-full" />
      </template>
    </UAlertDialog>

    <UAlertDialog title="Delete this project?" :transition="false">
      <UButton label="Open without transition" color="neutral" variant="outline" />
    </UAlertDialog>

    <USeparator class="my-2" />

    <ul class="flex flex-col gap-2">
      <li v-for="name in projects" :key="name" class="flex items-center justify-between gap-2">
        {{ name }}
        <UButton :label="`Delete ${name}`" color="error" variant="ghost" size="sm" @click="remove(name)" />
      </li>
      <li v-if="!projects.length">
        <UButton label="Reset projects" color="neutral" variant="outline" @click="projects = ['Acme', 'Globex', 'Initech']" />
      </li>
    </ul>

    <UAlertDialog :controller="confirm.controller" :confirm="{ label: 'Delete', color: 'error' }">
      <template #title="{ state }">
        Delete {{ state.payload?.name }}?
      </template>
      <template #description>
        The project and its files will be deleted for everyone on your team.
      </template>
    </UAlertDialog>
  </div>
</template>
