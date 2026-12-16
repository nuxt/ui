<script setup lang="ts">
const toast = useToast()

function onOpenChange(open: boolean, details: { reason: string, returnValue?: string }) {
  if (!open && details.returnValue) {
    toast.add({ title: `Status set to ${details.returnValue}` })
  }
}
</script>

<template>
  <UPopover title="Set a status" :ui="{ content: 'w-72' }" @open-change="onOpenChange">
    <UButton label="Status" icon="i-lucide-smile" color="neutral" variant="subtle" />

    <template #content>
      <form method="dialog" class="flex flex-col gap-3 p-4">
        <UInput name="status" placeholder="What's happening?" class="w-full" />

        <div class="flex justify-end gap-1.5">
          <UButton type="submit" value="away" label="Away" color="neutral" variant="outline" />
          <UButton type="submit" value="online" label="Online" color="neutral" />
        </div>
      </form>
    </template>
  </UPopover>
</template>
