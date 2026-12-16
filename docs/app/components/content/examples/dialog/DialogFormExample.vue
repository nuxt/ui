<script setup lang="ts">
const toast = useToast()

function onOpenChange(open: boolean, details: { reason: string, returnValue?: string }) {
  if (!open) {
    toast.add({ title: details.returnValue ? `Saved as ${details.returnValue}` : `Closed (${details.reason})` })
  }
}
</script>

<template>
  <UDialog title="New article" description="Save it as a draft or publish it now." @open-change="onOpenChange">
    <UButton label="Open" color="neutral" variant="subtle" />

    <template #body>
      <form method="dialog" class="flex flex-col gap-4">
        <UField label="Title" name="title">
          <UInput name="title" required default-value="Shipping updates for spring" class="w-full" />
        </UField>

        <div class="flex justify-end gap-1.5">
          <UButton type="submit" value="draft" label="Save draft" color="neutral" variant="outline" />
          <UButton type="submit" value="published" label="Publish" color="neutral" />
        </div>
      </form>
    </template>
  </UDialog>
</template>
