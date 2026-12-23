<script setup lang="ts">
interface Invoice {
  id: string
  customer: string
  amount: string
  status: 'Paid' | 'Due'
}

const invoices: Invoice[] = [
  { id: 'INV-001', customer: 'Acme', amount: '$250.00', status: 'Paid' },
  { id: 'INV-002', customer: 'Globex', amount: '$150.00', status: 'Due' },
  { id: 'INV-003', customer: 'Initech', amount: '$350.00', status: 'Due' }
]

const toast = useToast()
const dialog = useTemplateRef('dialog')

async function remind(invoice: Invoice) {
  const { reason, returnValue } = await dialog.value!.controller.open({ payload: invoice })

  toast.add({ title: returnValue === 'send' ? `Reminder sent to ${invoice.customer}` : `Closed (${reason})` })
}
</script>

<template>
  <ul class="w-full max-w-sm divide-y divide-default">
    <li v-for="invoice in invoices" :key="invoice.id" class="flex items-center gap-3 py-2 text-sm">
      <span class="font-medium text-strong">{{ invoice.customer }}</span>
      <span class="text-muted">{{ invoice.amount }} · {{ invoice.status }}</span>

      <UButton
        label="Remind"
        color="neutral"
        variant="subtle"
        size="sm"
        :disabled="invoice.status === 'Paid'"
        :aria-label="`Remind ${invoice.customer}`"
        class="ms-auto"
        @click="remind(invoice)"
      />
    </li>
  </ul>

  <UDialog ref="dialog" :ui="{ footer: 'justify-end' }">
    <template #title="{ state }">
      Remind {{ (state.payload as Invoice | undefined)?.customer }}
    </template>

    <template #description="{ state }">
      {{ (state.payload as Invoice | undefined)?.id }} for {{ (state.payload as Invoice | undefined)?.amount }} is due. We'll email the billing contact.
    </template>

    <template #footer="{ close }">
      <UButton label="Cancel" color="neutral" variant="outline" @click="close" />
      <UButton label="Send reminder" color="neutral" @click="close('send')" />
    </template>
  </UDialog>
</template>
