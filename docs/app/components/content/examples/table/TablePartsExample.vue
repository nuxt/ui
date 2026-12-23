<script setup lang="ts">
import { Table, TableBase, TableCaption, TableThead, TableTbody, TableTfoot, TableTr, TableTh, TableTd } from '@nuxt/ui/table'

const invoices = [
  { id: 'INV-001', status: 'Paid', method: 'Card', amount: 250 },
  { id: 'INV-002', status: 'Pending', method: 'Transfer', amount: 150 },
  { id: 'INV-003', status: 'Paid', method: 'Card', amount: 350 }
]

const total = invoices.reduce((sum, invoice) => sum + invoice.amount, 0)
</script>

<template>
  <Table class="w-full">
    <TableBase>
      <TableCaption>Recent invoices</TableCaption>

      <TableThead>
        <TableTr>
          <TableTh>Invoice</TableTh>
          <TableTh>Status</TableTh>
          <TableTh>Method</TableTh>
          <TableTh class="text-end">
            Amount
          </TableTh>
        </TableTr>
      </TableThead>

      <TableTbody>
        <TableTr v-for="invoice in invoices" :key="invoice.id">
          <TableTd class="font-medium text-strong">
            {{ invoice.id }}
          </TableTd>
          <TableTd>
            <UBadge :label="invoice.status" :color="invoice.status === 'Paid' ? 'success' : 'neutral'" variant="subtle" size="sm" />
          </TableTd>
          <TableTd>{{ invoice.method }}</TableTd>
          <TableTd class="text-end">
            ${{ invoice.amount }}
          </TableTd>
        </TableTr>
      </TableTbody>

      <TableTfoot>
        <TableTr>
          <TableTh colspan="3">
            Total
          </TableTh>
          <TableTh class="text-end">
            ${{ total }}
          </TableTh>
        </TableTr>
      </TableTfoot>
    </TableBase>
  </Table>
</template>
