import { h, ref, computed, defineComponent, readonly, createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { aggregationFn_sum, cellSelectionFeature, filterFn_includesString, sortFn_text, cellSpanningFeature, columnGroupingFeature, columnOrderingFeature, createGroupedRowModel, rowAggregationFeature, stockFeatures } from '@tanstack/vue-table'
import { upperFirst } from 'scule'
import { renderEach } from '../component-render'
import { UCheckbox, UButton, UBadge, UMenu } from '#components'
import Table from '../../src/runtime/components/Table.vue'
import type { TableColumn, TableRow } from '../../src/runtime/components/Table.vue'

async function triggerKeydown(element: Element, init: KeyboardEventInit) {
  const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, ...init })
  element.dispatchEvent(event)
  await flushPromises()
  return event
}

// jsdom has no layout: the table's root is `height` pixels tall, and each row as tall as `rowHeight` gives it
function stubLayout(height: number, rowHeight: (el: HTMLElement) => number = () => 40) {
  const clientHeight = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockImplementation(function (this: HTMLElement) {
    return this.dataset.slot === 'table' ? height : 0
  })
  const rect = vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    const size = this.tagName === 'TR' ? rowHeight(this as HTMLElement) : 0
    return { x: 0, y: 0, top: 0, left: 0, right: 1000, bottom: size, width: 1000, height: size, toJSON: () => ({}) } as DOMRect
  })
  return () => {
    clientHeight.mockRestore()
    rect.mockRestore()
  }
}

describe('Table', () => {
  const data = [{
    id: 'm5gr84i9',
    amount: 316,
    status: 'success',
    email: 'ken99@yahoo.com'
  }, {
    id: '3u1reuv4',
    amount: 242,
    status: 'success',
    email: 'Abe45@gmail.com'
  }, {
    id: 'derv1ws0',
    amount: 837,
    status: 'processing',
    email: 'Monserrat44@gmail.com'
  }, {
    id: '5kma53ae',
    amount: 874,
    status: 'success',
    email: 'Silas22@gmail.com'
  }, {
    id: 'bhqecj4p',
    amount: 721,
    status: 'failed',
    email: 'carmella@hotmail.com'
  }]

  const columns: TableColumn<typeof data[number]>[] = [{
    id: 'select',
    header: ({ table }) => h(UCheckbox, {
      'modelValue': table.getIsAllPageRowsSelected() ? true : table.getIsSomePageRowsSelected() ? 'indeterminate' : false,
      'onUpdate:modelValue': (value: boolean | 'indeterminate') => table.toggleAllPageRowsSelected(!!value),
      'label': 'Select all'
    }),
    cell: ({ row }) => h(UCheckbox, {
      'modelValue': row.getIsSelected(),
      'onUpdate:modelValue': (value: boolean | 'indeterminate') => row.toggleSelected(!!value),
      'aria-label': 'Select row'
    }),
    enableSorting: false,
    enableHiding: false
  }, {
    accessorKey: 'id',
    header: '#',
    cell: ({ row }) => `#${row.getValue('id')}`
  }, {
    accessorKey: 'date',
    header: 'Date',
    cell: ({ row }) => {
      return new Date(row.getValue('date')).toLocaleString('en-US', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      })
    }
  }, {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const color = ({
        paid: 'success',
        failed: 'error',
        refunded: 'neutral'
      } as const)[row.getValue('status') as string]

      return h(UBadge, { class: 'capitalize', variant: 'subtle', color }, () => row.getValue('status'))
    }
  }, {
    accessorKey: 'email',
    header: ({ column }) => {
      const isSorted = column.getIsSorted()

      return h(UButton, {
        color: 'neutral',
        variant: 'ghost',
        label: 'Email',
        icon: isSorted ? (isSorted === 'asc' ? 'i-lucide-arrow-up-narrow-wide' : 'i-lucide-arrow-down-wide-narrow') : 'i-lucide-arrow-up-down',
        class: '-mx-2.5',
        onClick: () => column.toggleSorting(column.getIsSorted() === 'asc')
      })
    },
    meta: {
      class: {
        td: 'lowercase'
      }
    }
  }, {
    accessorKey: 'amount',
    header: 'Amount',
    meta: {
      class: {
        th: 'text-right',
        td: 'text-right font-medium'
      }
    },
    footer: ({ table }) => {
      const total = table.getFilteredRowModel().rows.reduce((acc: number, row: TableRow<typeof data[number]>) => acc + Number.parseFloat(row.getValue('amount')), 0)
      const formatted = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'EUR'
      }).format(total)
      return `Total: ${formatted}`
    },
    cell: ({ row }) => {
      const amount = Number.parseFloat(row.getValue('amount'))
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'EUR'
      }).format(amount)
    }
  }, {
    id: 'actions',
    enableHiding: false,
    meta: {
      class: {
        td: 'text-right'
      }
    },
    cell: ({ row }) => {
      const items = [{
        type: 'group',
        label: 'Actions',
        items: [{
          label: 'Copy payment ID'
        }, {
          label: row.getIsExpanded() ? 'Collapse' : 'Expand'
        }]
      }, {
        type: 'separator'
      }, {
        label: 'View customer'
      }, {
        label: 'View payment details'
      }]

      return h<any>(UMenu, {
        content: {
          align: 'end'
        },
        items
      }, () => h(UButton, {
        'icon': 'i-lucide-ellipsis-vertical',
        'color': 'neutral',
        'variant': 'ghost',
        'aria-label': 'Actions'
      }))
    }
  }]

  const props = { data }

  renderEach(Table, [
    // Props
    ['with data', { props }],
    ['without data', {}],
    ['with empty', { props: { empty: 'There is no data' } }],
    ['with caption', { props: { ...props, caption: 'Table caption' } }],
    ['with columns', { props: { ...props, columns } }],
    ['with sticky', { props: { ...props, sticky: true } }],
    ['with loading', { props: { ...props, loading: true } }],
    ['with loading without data', { props: { columns, loading: true } }],
    ['with meta prop', { props: { ...props, meta: { class: { tr: 'custom-row-class' }, style: { tr: { backgroundColor: 'lightgray' } } } } }],
    ['with meta field on columns', { props: { ...props, columns: columns.map(c => ({ ...c, meta: { class: { th: 'custom-heading-class', td: 'custom-cell-class' }, style: { th: { backgroundColor: 'black' }, td: { backgroundColor: 'lightgray' } } } })) } }],
    ['with virtualize', { props: { ...props, virtualize: true } }],
    ['with virtualize and sticky', { props: { ...props, columns, virtualize: true, sticky: true } }],
    ['with virtualize external scroll element', { props: { ...props, virtualize: { getScrollElement: () => document.body, scrollMargin: 20 } } }],
    ['with row pinning', { props: { ...props, rowPinning: { top: ['2'], bottom: ['3'] } } }],
    ['with row pinning and virtualization', { props: { ...props, virtualize: true, rowPinning: { top: ['2'], bottom: ['3'] } } }],
    ['with column pinning and footer', { props: { ...props, columns, columnPinning: { start: ['id'], end: ['actions'] } } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'absolute' } }],
    ['with ui', { props: { ...props, ui: { base: 'table-auto' } } }],
    // Slots
    ['with header slot', { props, slots: { 'id-header': () => 'ID Header slot' } }],
    ['with cell slot', { props, slots: { 'id-cell': () => 'ID Cell slot' } }],
    ['with expanded slot', { props, slots: { expanded: () => 'Expanded slot' } }],
    ['with empty slot', { props: { columns }, slots: { empty: () => 'Empty slot' } }],
    ['with loading slot', { props: { columns, loading: true }, slots: { loading: () => 'Loading slot' } }],
    ['with caption slot', { props, slots: { caption: () => 'Caption slot' } }],
    ['with body-top slot', { props, slots: { 'body-top': () => 'Body top slot' } }],
    ['with body-bottom slot', { props, slots: { 'body-bottom': () => 'Body bottom slot' } }]
  ] as any[])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        ...props,
        columns: columns as any,
        caption: 'Table caption'
      }
    })
    expect(await axe(wrapper.element, {
      rules: {
        // This is just incorrect test setup, and generally something
        // that is in the control of the developer using the component.
        'empty-table-header': { enabled: false }
      }
    })).toHaveNoViolations()
  })

  it('passes accessibility tests with select event', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        ...props,
        columns: columns as any,
        caption: 'Table caption',
        onSelect: () => {}
      }
    })
    expect(await axe(wrapper.element, {
      rules: {
        'empty-table-header': { enabled: false }
      }
    })).toHaveNoViolations()
  })

  it('calls select on Enter and Space', async () => {
    const onSelect = vi.fn()
    const wrapper = await mountSuspended(Table, {
      props: { ...props, onSelect }
    })

    const row = wrapper.find('tbody tr')
    expect(row.attributes('tabindex')).toBe('0')
    expect(row.attributes('role')).toBeUndefined()

    const enterEvent = await triggerKeydown(row.element, { key: 'Enter' })
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(enterEvent.defaultPrevented).toBe(true)

    const spaceEvent = await triggerKeydown(row.element, { key: ' ' })
    expect(onSelect).toHaveBeenCalledTimes(2)
    expect(spaceEvent.defaultPrevented).toBe(true)
  })

  it('does not call select when a modifier key is held', async () => {
    const onSelect = vi.fn()
    const wrapper = await mountSuspended(Table, {
      props: { ...props, onSelect }
    })

    const row = wrapper.find('tbody tr')
    const metaEvent = await triggerKeydown(row.element, { key: 'Enter', metaKey: true })
    expect(metaEvent.defaultPrevented).toBe(false)

    const shiftEvent = await triggerKeydown(row.element, { key: ' ', shiftKey: true })
    expect(shiftEvent.defaultPrevented).toBe(false)

    expect(onSelect).not.toHaveBeenCalled()

    await triggerKeydown(row.element, { key: 'Enter' })
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it('does not call select on repeated keydown', async () => {
    const onSelect = vi.fn()
    const wrapper = await mountSuspended(Table, {
      props: { ...props, onSelect }
    })

    const row = wrapper.find('tbody tr')
    await row.trigger('keydown', { key: 'Enter', repeat: true })
    const spaceEvent = await triggerKeydown(row.element, { key: ' ', repeat: true })
    expect(spaceEvent.defaultPrevented).toBe(true)
    expect(onSelect).not.toHaveBeenCalled()

    await row.trigger('keydown', { key: 'Enter' })
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it('does not call select from nested controls', async () => {
    const onSelect = vi.fn()
    const wrapper = await mountSuspended(Table, {
      props: {
        ...props,
        columns: [{
          id: 'controls',
          header: 'Controls',
          cell: () => [
            h('input', { 'type': 'checkbox', 'aria-label': 'Select row' }),
            h('button', { type: 'button' }, 'Edit'),
            h('a', { href: '#' }, 'Details'),
            h('label', {}, [h('input', { type: 'checkbox' }), 'Toggle']),
            h('div', { role: 'switch button', tabindex: 0 }, 'Custom')
          ]
        }] as any,
        onSelect
      }
    })

    const checkbox = wrapper.find<HTMLInputElement>('tbody tr input')
    const checkboxEvent = await triggerKeydown(checkbox.element, { key: ' ' })
    expect(checkboxEvent.defaultPrevented).toBe(false)

    const buttonEvent = await triggerKeydown(wrapper.find('tbody tr button').element, { key: ' ' })
    expect(buttonEvent.defaultPrevented).toBe(false)

    const linkEvent = await triggerKeydown(wrapper.find('tbody tr a').element, { key: 'Enter' })
    expect(linkEvent.defaultPrevented).toBe(false)

    await checkbox.trigger('click')
    expect(checkbox.element.checked).toBe(true)

    await wrapper.find('tbody tr button').trigger('click')
    await wrapper.find('tbody tr a').trigger('click')
    await wrapper.find('tbody tr label').trigger('click')
    await wrapper.find('tbody tr [role="switch button"]').trigger('click')
    expect(wrapper.find<HTMLInputElement>('tbody tr label input').element.checked).toBe(true)

    expect(onSelect).not.toHaveBeenCalled()

    await wrapper.find('tbody tr').trigger('keydown', { key: 'Enter' })
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it('does not call select from a nested contenteditable', async () => {
    const onSelect = vi.fn()
    const wrapper = await mountSuspended(Table, {
      props: {
        ...props,
        columns: [{
          id: 'notes',
          header: 'Notes',
          cell: () => h('div', { contenteditable: 'true' }, 'Notes')
        }] as any,
        onSelect
      }
    })

    const editable = wrapper.find('tbody tr [contenteditable]')
    const enterEvent = await triggerKeydown(editable.element, { key: 'Enter' })
    expect(enterEvent.defaultPrevented).toBe(false)

    const spaceEvent = await triggerKeydown(editable.element, { key: ' ' })
    expect(spaceEvent.defaultPrevented).toBe(false)

    expect(onSelect).not.toHaveBeenCalled()
  })

  it('does not call select from a control whose content re-renders on click', async () => {
    const onSelect = vi.fn()
    const wrapper = await mountSuspended(Table, {
      props: {
        ...props,
        columns: [{
          id: 'toggle',
          header: 'Toggle',
          // Like a checkbox's indicator, the clicked element leaves the DOM before the click reaches the row.
          cell: () => h('button', { type: 'button', onClick: (e: MouseEvent) => (e.currentTarget as Element).replaceChildren() }, [h('span', 'Icon')])
        }] as any,
        onSelect
      }
    })

    // Browsers fix the path when the event fires, happy-dom builds it when it is read.
    const span = wrapper.find('tbody tr button span').element
    const path: EventTarget[] = []
    for (let node: Node | null = span; node; node = node.parentNode) {
      path.push(node)
    }
    const event = new MouseEvent('click', { bubbles: true, cancelable: true })
    Object.defineProperty(event, 'composedPath', { value: () => path })
    span.dispatchEvent(event)
    await flushPromises()

    expect(span.isConnected).toBe(false)
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('does not call select or contextmenu from a popup in the row', async () => {
    const onSelect = vi.fn()
    const onContextmenu = vi.fn()
    const wrapper = await mountSuspended(Table, {
      props: {
        ...props,
        columns: [{
          id: 'actions',
          header: 'Actions',
          cell: () => h('div', { popover: 'manual' }, [h('div', { role: 'menuitem' }, 'Edit')])
        }] as any,
        onSelect,
        onContextmenu
      }
    })

    const item = wrapper.find('tbody tr [role="menuitem"]')
    await item.trigger('click')
    await item.trigger('contextmenu')
    expect(onSelect).not.toHaveBeenCalled()
    expect(onContextmenu).not.toHaveBeenCalled()

    await wrapper.find('tbody tr td').trigger('click')
    await wrapper.find('tbody tr td').trigger('contextmenu')
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onContextmenu).toHaveBeenCalledTimes(1)
  })

  it('calls select on the rows of a table inside a popup', async () => {
    const onSelect = vi.fn()
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h('div', { popover: 'manual' }, [h(Table as any, { ...props, onSelect })])
    }))

    await wrapper.find('tbody tr td').trigger('click')
    expect(onSelect).toHaveBeenCalledTimes(1)
  })

  it('sets aria-sort on sortable th elements', async () => {
    const sortableColumns: TableColumn<typeof data[number]>[] = [
      { accessorKey: 'id', header: 'Id', enableSorting: true },
      { accessorKey: 'email', header: 'Email', enableSorting: false },
      { accessorKey: 'amount', header: 'Amount' }
    ]

    const wrapper = await mountSuspended(Table, {
      props: { data, columns: sortableColumns as any }
    })

    const [idTh, emailTh, amountTh] = wrapper.findAll('th')
    expect(idTh!.attributes('aria-sort')).toBe('none')
    expect(emailTh!.attributes('aria-sort')).toBeUndefined()
    // No `enableSorting` means no sort UI, so the column must not claim to be sortable.
    expect(amountTh!.attributes('aria-sort')).toBeUndefined()

    await wrapper.setProps({ sorting: [{ id: 'id', desc: false }] })
    expect(wrapper.findAll('th')[0]!.attributes('aria-sort')).toBe('ascending')

    await wrapper.setProps({ sorting: [{ id: 'id', desc: true }] })
    expect(wrapper.findAll('th')[0]!.attributes('aria-sort')).toBe('descending')
  })

  it('only sets a directional aria-sort on the primary sort column', async () => {
    const sortableColumns: TableColumn<typeof data[number]>[] = [
      { accessorKey: 'id', header: 'Id', enableSorting: true },
      { accessorKey: 'email', header: 'Email', enableSorting: true }
    ]

    const wrapper = await mountSuspended(Table, {
      props: {
        data,
        columns: sortableColumns as any,
        sorting: [{ id: 'email', desc: false }, { id: 'id', desc: true }]
      }
    })

    const [idTh, emailTh] = wrapper.findAll('th')
    expect(emailTh!.attributes('aria-sort')).toBe('ascending')
    expect(idTh!.attributes('aria-sort')).toBe('none')
  })

  it('skips sort keys with no th on screen when picking the primary sort column', async () => {
    const sortableColumns: TableColumn<typeof data[number]>[] = [
      { accessorKey: 'id', header: 'Id', enableSorting: true },
      { accessorKey: 'email', header: 'Email', enableSorting: true }
    ]

    const unknownIdWrapper = await mountSuspended(Table, {
      props: {
        data,
        columns: sortableColumns as any,
        sorting: [{ id: 'unknown', desc: false }, { id: 'id', desc: true }]
      }
    })

    expect(unknownIdWrapper.findAll('th')[0]!.attributes('aria-sort')).toBe('descending')

    const hiddenColumnWrapper = await mountSuspended(Table, {
      props: {
        data,
        columns: sortableColumns as any,
        columnVisibility: { email: false },
        sorting: [{ id: 'email', desc: false }, { id: 'id', desc: true }]
      }
    })

    const visibleThs = hiddenColumnWrapper.findAll('thead th')
    expect(visibleThs.length).toBe(1)
    expect(visibleThs[0]!.attributes('aria-sort')).toBe('descending')
  })

  it('spans a header over the placeholders above it', async () => {
    const groupedColumns: TableColumn<typeof data[number]>[] = [
      { header: 'Group', columns: [{ accessorKey: 'id', header: 'Id', footer: 'Id total', enableSorting: true }] },
      { accessorKey: 'email', header: 'Email', enableSorting: true }
    ]

    const wrapper = await mountSuspended(Table, {
      props: { data, columns: groupedColumns as any, sorting: [{ id: 'email', desc: false }] },
      slots: { 'email-header': () => 'Email slot' }
    })

    const [firstRow, secondRow] = wrapper.findAll('thead tr')
    const [groupTh, emailTh] = firstRow!.findAll('th')
    expect(groupTh!.attributes('aria-sort')).toBeUndefined()
    expect(emailTh!.attributes('rowspan')).toBe('2')
    expect(emailTh!.attributes('aria-sort')).toBe('ascending')
    expect(emailTh!.text()).toBe('Email slot')
    expect(secondRow!.findAll('th').map(th => th.text())).toEqual(['Id'])

    const footerThs = wrapper.findAll('tfoot th')
    expect(footerThs.every(th => th.attributes('aria-sort') === undefined)).toBe(true)
    expect(footerThs.find(th => th.text() === 'Id total')).toBeDefined()
    expect(footerThs.filter(th => th.attributes('rowspan') === '2')).toHaveLength(1)
  })

  describe('grouped headers with different depths', () => {
    const groupedHeaderColumns: TableColumn<typeof data[number]>[] = [
      { accessorKey: 'id', header: 'ID' },
      {
        header: 'Payment',
        columns: [
          { accessorKey: 'email', header: 'Email' },
          {
            header: 'Details',
            columns: [
              { accessorKey: 'status', header: 'Status' },
              { accessorKey: 'amount', header: 'Amount' }
            ]
          }
        ]
      }
    ]

    it('merges each chain of placeholders into the real header', async () => {
      const wrapper = await mountSuspended(Table, {
        props: { data, columns: groupedHeaderColumns as any },
        slots: { 'id-header': () => 'Custom ID' }
      })

      const rows = wrapper.findAll('thead tr[data-slot="table-tr"]')
      expect(rows.map(row => row.findAll('th').map(th => th.text()))).toEqual([
        ['Custom ID', 'Payment'],
        ['Email', 'Details'],
        ['Status', 'Amount']
      ])
      expect(rows[0]!.findAll('th')[0]!.attributes('rowspan')).toBe('3')
      expect(rows[0]!.findAll('th')[1]!.attributes('colspan')).toBe('3')
      expect(rows[1]!.findAll('th')[0]!.attributes('rowspan')).toBe('2')
      expect(rows[1]!.findAll('th')[1]!.attributes('colspan')).toBe('2')
      expect(await axe(wrapper.element)).toHaveNoViolations()
    })

    it('updates the merged headers when columns are hidden', async () => {
      const wrapper = await mountSuspended(Table, {
        props: { data, columns: groupedHeaderColumns as any }
      })

      await wrapper.setProps({ columnVisibility: { status: false, amount: false } })

      const rows = wrapper.findAll('thead tr[data-slot="table-tr"]')
      expect(rows.map(row => row.findAll('th').map(th => th.text()))).toEqual([
        ['ID', 'Payment'],
        ['Email']
      ])
      expect(rows[0]!.find('th').attributes('rowspan')).toBe('2')
      expect(rows[0]!.findAll('th')[1]!.attributes('colspan')).toBeUndefined()

      await wrapper.setProps({ columnVisibility: { email: false, status: false, amount: false } })

      expect(wrapper.findAll('thead th').map(th => th.text())).toEqual(['ID'])
      expect(wrapper.find('thead th').attributes('rowspan')).toBeUndefined()

      await wrapper.setProps({ columnVisibility: {} })

      expect(wrapper.find('thead th').attributes('rowspan')).toBe('3')
      expect(wrapper.findAll('thead th')).toHaveLength(6)
    })

    it('keeps the merged headers aligned when columns are reordered and pinned', async () => {
      const wrapper = await mountSuspended(Table, {
        props: {
          data,
          columns: groupedHeaderColumns as any,
          columnOrder: ['id', 'amount', 'email', 'status'],
          columnPinning: { start: [], end: ['id'] },
          features: { columnOrderingFeature }
        }
      })

      const rows = wrapper.findAll('thead tr[data-slot="table-tr"]')
      expect(rows.map(row => row.findAll('th').map(th => th.text()))).toEqual([
        ['Payment', 'ID'],
        ['Details', 'Email', 'Details'],
        ['Amount', 'Status']
      ])
      const idTh = rows[0]!.findAll('th')[1]!
      expect(idTh.attributes('rowspan')).toBe('3')
      expect(idTh.attributes('data-pinned')).toBe('end')
      expect(rows[1]!.findAll('th')[1]!.attributes('rowspan')).toBe('2')
      expect(wrapper.find('tbody tr').findAll('td').map(td => td.text())).toEqual([
        '316', 'ken99@yahoo.com', 'success', 'm5gr84i9'
      ])
    })
  })

  it('does not set aria-sort on th elements the table cannot sort', async () => {
    const sortableColumns: TableColumn<typeof data[number]>[] = [
      { accessorKey: 'id', header: 'Id', enableSorting: true },
      { accessorKey: 'email', header: 'Email', enableSorting: true }
    ]

    const disabledWrapper = await mountSuspended(Table, {
      props: { data, columns: sortableColumns as any, options: { enableSorting: false } }
    })

    expect(disabledWrapper.findAll('th').every(th => th.attributes('aria-sort') === undefined)).toBe(true)

    const displayColumns: TableColumn<typeof data[number]>[] = [
      { id: 'actions', header: 'Actions' },
      { accessorKey: 'id', header: 'Id' }
    ]

    const defaultColumnWrapper = await mountSuspended(Table, {
      props: { data, columns: displayColumns as any, defaultColumn: { enableSorting: true } }
    })

    const [actionsTh, idTh] = defaultColumnWrapper.findAll('th')
    expect(actionsTh!.attributes('aria-sort')).toBeUndefined()
    expect(idTh!.attributes('aria-sort')).toBe('none')
  })

  it.each([
    ['globalFilter', '', 'carmella'],
    ['columnFilters', [], [{ id: 'email', value: 'carmella' }]],
    ['columnOrder', [], ['email', 'id']],
    ['columnVisibility', {}, { email: false }],
    ['columnPinning', { start: [], end: [] }, { start: ['id'], end: [] }],
    ['columnSizing', {}, { id: 200 }],
    ['columnResizing', {}, { columnSizingStart: [], deltaOffset: null, deltaPercentage: null, isResizingColumn: 'id', startOffset: null, startSize: null }],
    ['rowSelection', {}, { 0: true }],
    ['rowPinning', { top: [], bottom: [] }, { top: ['0'], bottom: [] }],
    ['sorting', [], [{ id: 'id', desc: true }]],
    ['grouping', [], ['status']],
    ['expanded', {}, { 0: true }],
    ['pagination', { pageIndex: 0, pageSize: 10 }, { pageIndex: 1, pageSize: 2 }],
    ['cellSelection', [], [{ anchorRowId: '0', anchorColumnId: 'id', focusRowId: '0', focusColumnId: 'id' }]]
  ])('updates a bound %s model through TanStack', async (key, initial, value) => {
    const onUpdate = vi.fn()
    const wrapper = await mountSuspended(Table, {
      props: { data, features: stockFeatures, [key]: initial, [`onUpdate:${key}`]: onUpdate }
    })
    const { tableApi } = wrapper.vm as any
    tableApi[`set${upperFirst(key)}`](value)

    expect(onUpdate).toHaveBeenLastCalledWith(value)
  })

  it('updates a model bound after setup', async () => {
    const onUpdate = vi.fn()
    const wrapper = await mountSuspended(Table, { props: { data, 'onUpdate:sorting': onUpdate } })
    await wrapper.setProps({ sorting: [] })
    const { tableApi } = wrapper.vm as any
    tableApi.setSorting([{ id: 'id', desc: true }])

    expect(onUpdate).toHaveBeenLastCalledWith([{ id: 'id', desc: true }])
  })

  it('reads a bound model change synchronously, in its update event included', async () => {
    const seen: string[][] = []
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        const rowSelection = ref({})
        const table = ref()
        return () => h(Table as any, {
          'ref': table,
          data,
          'rowSelection': rowSelection.value,
          'onUpdate:rowSelection': (value: any) => {
            rowSelection.value = value
            seen.push((table.value as any).tableApi.getSelectedRowModel().rows.map((row: any) => row.id))
          }
        })
      }
    }))
    const tableApi = (wrapper.findComponent(Table).vm as any).tableApi
    tableApi.getRowModel().rows[0].toggleSelected(true)

    expect(seen).toEqual([['0']])
    expect(tableApi.getSelectedRowModel().rows.map((row: any) => row.id)).toEqual(['0'])
  })

  it('emits a change with only a listener bound', async () => {
    const onUpdate = vi.fn()
    const wrapper = await mountSuspended(Table, { props: { data, 'onUpdate:sorting': onUpdate } })
    const { tableApi } = wrapper.vm as any
    tableApi.setSorting([{ id: 'id', desc: true }])

    expect(onUpdate).toHaveBeenLastCalledWith([{ id: 'id', desc: true }])
  })

  it('keeps expanding off with enableExpanding false', async () => {
    const wrapper = await mountSuspended(Table, { props: { data: data.slice(0, 1), options: { enableExpanding: false } }, slots: { expanded: () => 'Details' } })

    expect((wrapper.vm as any).tableApi.getRowModel().rows[0].getCanExpand()).toBe(false)
  })

  it('expands a row without sub-rows when the expanded slot is used', async () => {
    const wrapper = await mountSuspended(Table, { props: { data: data.slice(0, 2) }, slots: { expanded: () => 'Details' } })
    const { tableApi } = wrapper.vm as any
    tableApi.getRowModel().rows[0].toggleExpanded()
    await flushPromises()

    expect(wrapper.findAll('tbody tr')[1]!.text()).toBe('Details')
  })

  it('keeps an inline getRowId from rebuilding the rows in a loop', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        const table = ref()
        return () => h('div', [
          h('span', (table.value as any)?.tableApi?.getSelectedRowModel().rows.length ?? 0),
          h(Table as any, { ref: table, data, getRowId: (row: any) => row.id })
        ])
      }
    }))
    const tableApi = (wrapper.findComponent(Table).vm as any).tableApi
    tableApi.getRowModel().rows[0].toggleSelected(true)
    await flushPromises()

    expect(wrapper.find('span').text()).toBe('1')
  })

  it('keeps an unbound slice in TanStack state', async () => {
    const wrapper = await mountSuspended(Table, { props: { data } })
    const { tableApi } = wrapper.vm as any
    tableApi.setColumnVisibility({ email: false })
    await flushPromises()

    expect(wrapper.findAll('th').map(th => th.text())).not.toContain('Email')
  })

  it('renders aggregated cells with aggregatedCell and leaves placeholder cells empty', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        data,
        columns: [
          { accessorKey: 'status', header: 'Status' },
          { accessorKey: 'amount', header: 'Amount', aggregationFn: 'sum', aggregatedCell: ({ getValue }: any) => `Total ${getValue()}` }
        ] as any,
        grouping: ['status'],
        expanded: true,
        features: { columnGroupingFeature, rowAggregationFeature, groupedRowModel: createGroupedRowModel(), aggregationFns: { sum: aggregationFn_sum } }
      }
    })

    const rows = wrapper.findAll('tbody tr')
    const successTotal = data.filter(row => row.status === 'success').reduce((acc, row) => acc + row.amount, 0)
    expect(rows[0]!.findAll('td').map(td => td.text())).toEqual(['success', `Total ${successTotal}`])
    expect(rows[1]!.findAll('td')).toHaveLength(2)
    expect(rows[1]!.findAll('td')[0]!.text()).toBe('')
  })

  it('renders pinned rows around a virtualized table', async () => {
    const restore = stubLayout(500)
    const wrapper = await mountSuspended(Table, {
      props: {
        data,
        getRowId: (row: any) => row.id,
        rowPinning: { top: [data[2]!.id], bottom: [data[0]!.id] },
        virtualize: true
      },
      attachTo: document.body
    })
    await flushPromises()
    const rows = wrapper.findAll('tbody tr[data-slot="table-tr"]')

    expect(rows[0]!.attributes('data-pinned')).toBe('top')
    expect(rows[0]!.attributes('data-index')).toBeUndefined()
    expect(rows.at(-1)!.attributes('data-pinned')).toBe('bottom')
    expect(rows.filter(row => row.attributes('data-index') !== undefined)).toHaveLength(data.length - 2)
    wrapper.unmount()
    restore()
  })

  it('keeps pinned rows when no other row matches', async () => {
    const wrapper = await mountSuspended(Table, { props: { data, rowPinning: { top: [data[0]!.id], bottom: [] }, getRowId: (row: any) => row.id, globalFilter: 'no match' } })

    expect(wrapper.findAll('tbody tr')).toHaveLength(1)
    expect(wrapper.find('tbody tr').attributes('data-pinned')).toBe('top')
  })

  it('renders the fallback value in default cells', async () => {
    const wrapper = await mountSuspended(Table, { props: { data: [{ id: null }], columns: [{ accessorKey: 'id' }] as any, renderFallbackValue: '-' } })

    expect(wrapper.find('tbody td').text()).toBe('-')
  })

  it('only pins a group header when all its columns are pinned', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        data,
        columns: [{ id: 'info', header: 'Info', columns: [{ accessorKey: 'id' }, { accessorKey: 'email' }] }, { accessorKey: 'status' }] as any,
        columnPinning: { start: ['id'], end: [] }
      }
    })
    const info = wrapper.findAll('thead th').find(th => th.text() === 'Info')!

    expect(info.attributes('data-pinned')).toBe('false')
    expect(info.attributes('style') ?? '').not.toContain('inset-inline-start')
  })

  it('spans footer cells across the rows of their group placeholders', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        data,
        columns: [
          { id: 'info', header: 'Info', footer: 'Info footer', columns: [{ accessorKey: 'id', footer: 'Id footer' }, { accessorKey: 'email', footer: 'Email footer' }] },
          { accessorKey: 'status', footer: 'Status footer' }
        ] as any
      }
    })
    const footerRows = wrapper.findAll('tfoot tr[data-slot="table-tr"]')

    expect(footerRows.map(tr => tr.findAll('th').map(th => th.text()))).toEqual([['Id footer', 'Email footer', 'Status footer'], ['Info footer']])
    expect(footerRows[0]!.findAll('th')[2]!.attributes('rowspan')).toBe('2')
  })

  it('selects every cell with Ctrl+A and collapses to the active cell with Escape', async () => {
    const wrapper = await mountSuspended(Table, {
      props: { data: data.slice(0, 2), columns: [{ accessorKey: 'id' }, { accessorKey: 'email' }] as any, features: { cellSelectionFeature } },
      attachTo: document.body
    })
    const cells = () => wrapper.findAll('tbody td')

    expect(wrapper.find('table').attributes('role')).toBe('grid')
    await cells()[0]!.trigger('mousedown', { button: 0 })
    await cells()[0]!.trigger('keydown', { key: 'a', ctrlKey: true })
    expect(cells().map(td => td.attributes('aria-selected'))).toEqual(['true', 'true', 'true', 'true'])

    await cells()[0]!.trigger('keydown', { key: 'Escape' })
    expect(cells().map(td => td.attributes('aria-selected'))).toEqual(['true', 'false', 'false', 'false'])

    await cells()[0]!.trigger('keydown', { key: 'ArrowDown', altKey: true })
    expect(cells()[0]!.attributes('aria-selected')).toBe('true')

    wrapper.unmount()
  })

  it('moves the resize handle with the pointer until release in onEnd mode', async () => {
    const wrapper = await mountSuspended(Table, {
      props: { data, columns: [{ accessorKey: 'id', enableResizing: true, size: 120 }] as any, options: { columnResizeMode: 'onEnd' } },
      attachTo: document.body
    })
    const resizer = wrapper.find('[data-slot="table-resizer"]')
    await resizer.trigger('mousedown', { clientX: 100 })
    document.dispatchEvent(new MouseEvent('mousemove', { clientX: 140 }))
    await flushPromises()

    expect(resizer.attributes('style')).toContain('translateX(40px)')
    expect(wrapper.find('thead th').attributes('style')).toContain('width: 120px')

    document.dispatchEvent(new MouseEvent('mouseup', { clientX: 140 }))
    await flushPromises()
    expect(resizer.attributes('style') ?? '').not.toContain('translateX')
    expect(wrapper.find('thead th').attributes('style')).toContain('width: 160px')

    wrapper.unmount()
  })

  it('resizes a column with the keyboard', async () => {
    const wrapper = await mountSuspended(Table, { props: { data, columns: [{ accessorKey: 'id', header: 'Id', enableResizing: true, size: 120 }] as any } })
    const resizer = wrapper.find('[data-slot="table-resizer"]')

    expect(resizer.attributes('role')).toBe('separator')
    expect(resizer.attributes('aria-labelledby')).toBe(wrapper.find('thead th').attributes('id'))

    const custom = await mountSuspended(Table, { props: { data, columns: [{ accessorKey: 'id', footer: 'Total', enableResizing: true, meta: { attrs: { th: { 'id': 'id-header', 'data-th': 'id' } } } }] as any } })
    expect(custom.find('[data-slot="table-resizer"]').attributes('aria-labelledby')).toBe('id-header')
    expect(custom.findAll('#id-header')).toHaveLength(1)
    expect(custom.find('tfoot th').attributes('data-th')).toBe('id')

    const spaced = await mountSuspended(Table, { props: { data: [{ 'foo bar': 1, 'foo-bar': 2 }], columns: [{ accessorKey: 'foo bar', enableResizing: true }, { accessorKey: 'foo-bar', enableResizing: true }] as any } })
    const labels = spaced.findAll('[data-slot="table-resizer"]').map(resizer => resizer.attributes('aria-labelledby')!)
    expect(labels.every(label => !/\s/.test(label))).toBe(true)
    expect(new Set(labels).size).toBe(2)
    expect(spaced.findAll('thead th').map(th => th.attributes('id'))).toEqual(labels)
    expect(resizer.attributes('aria-valuemax')).toBeUndefined()
    await resizer.trigger('keydown', { key: 'ArrowRight' })
    expect(resizer.attributes('aria-valuenow')).toBe('130')
    await resizer.trigger('keydown', { key: 'Enter' })
    expect(resizer.attributes('aria-valuenow')).toBe('120')
  })

  it('falls back to the initial state for an undefined slice of the state prop', async () => {
    const wrapper = await mountSuspended(Table, { props: { data, state: { sorting: undefined } } })

    expect((wrapper.vm as any).tableApi.atoms.sorting.get()).toEqual([])
  })

  it('keeps a slice of the state prop controlled', async () => {
    const wrapper = await mountSuspended(Table, { props: { data, state: { sorting: [{ id: 'id', desc: true }] } } })
    const tableApi = (wrapper.vm as any).tableApi
    tableApi.setSorting([{ id: 'email', desc: false }])
    await wrapper.setProps({ state: { sorting: [{ id: 'email', desc: true }] } })

    expect(tableApi.atoms.sorting.get()).toEqual([{ id: 'email', desc: true }])
  })

  it('leaves cells out of the tab order when cell selection is disabled', async () => {
    const wrapper = await mountSuspended(Table, { props: { data: data.slice(0, 1), columns: [{ accessorKey: 'id' }] as any, features: { cellSelectionFeature }, options: { enableCellSelection: false } } })

    expect(wrapper.find('tbody td').attributes('tabindex')).toBeUndefined()
    expect(wrapper.find('table').attributes('role')).toBeUndefined()
  })

  it('clears the cell selection when the data is replaced', async () => {
    const wrapper = await mountSuspended(Table, { props: { data: data.slice(0, 2), columns: [{ accessorKey: 'id' }] as any, features: { cellSelectionFeature } } })
    const tableApi = (wrapper.vm as any).tableApi
    tableApi.setFocusedCell('0', 'id')
    expect(tableApi.getSelectedCellCount()).toBe(1)

    await wrapper.setProps({ data: data.slice(0, 2).map(row => ({ ...row })) })
    expect(tableApi.getSelectedCellCount()).toBe(0)
  })

  it('keeps a cell removed with a ctrl-click out of the selection', async () => {
    const wrapper = await mountSuspended(Table, {
      props: { data: data.slice(0, 2), columns: [{ accessorKey: 'id' }, { accessorKey: 'email' }] as any, features: { cellSelectionFeature } },
      attachTo: document.body
    })
    const tableApi = (wrapper.vm as any).tableApi
    tableApi.selectAllCells()
    await flushPromises()
    await wrapper.findAll('tbody td')[3]!.trigger('mousedown', { button: 0, ctrlKey: true })

    expect(tableApi.getSelectedCellCount()).toBe(3)
    wrapper.unmount()
  })

  it('leaves the cell selection alone from a popup in a cell', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        data: data.slice(0, 2),
        columns: [{ accessorKey: 'id' }, {
          id: 'actions',
          cell: () => h('div', { popover: 'manual' }, [h('div', { role: 'menuitem', tabindex: -1 }, 'Edit')])
        }] as any,
        features: { cellSelectionFeature }
      },
      attachTo: document.body
    })
    const tableApi = (wrapper.vm as any).tableApi
    const item = wrapper.find('tbody tr [role="menuitem"]')
    ;(item.element as HTMLElement).focus()

    await item.trigger('mousedown', { button: 0 })
    await item.trigger('keydown', { key: 'ArrowDown' })
    await item.trigger('keydown', { key: 'a', ctrlKey: true })
    expect(tableApi.getSelectedCellCount()).toBe(0)
    expect(document.activeElement).toBe(item.element)

    // A drag that started on a cell doesn't extend into a popup either
    const cells = () => wrapper.findAll('tbody td')
    await cells()[0]!.trigger('mousedown', { button: 0 })
    const extend = new MouseEvent('mouseenter', { button: 0, buttons: 1 })
    Object.defineProperty(extend, 'composedPath', { value: () => [item.element, item.element.parentElement, cells()[1]!.element] })
    cells()[1]!.element.dispatchEvent(extend)
    await flushPromises()
    expect(tableApi.getSelectedCellCount()).toBe(1)

    wrapper.unmount()
  })

  it('makes a cell focused from code the active cell', async () => {
    const wrapper = await mountSuspended(Table, {
      props: { data: data.slice(0, 2), columns: [{ accessorKey: 'id' }, { accessorKey: 'email' }] as any, features: { cellSelectionFeature } },
      attachTo: document.body
    })
    const tableApi = (wrapper.vm as any).tableApi
    tableApi.selectAllCells()
    await flushPromises()
    const cell = wrapper.findAll('tbody td')[3]!.element as HTMLElement
    cell.focus()
    await flushPromises()

    expect(document.activeElement).toBe(cell)
    expect(tableApi.getFocusedCell().id).toBe('1_email')
    expect(tableApi.getSelectedCellCount()).toBe(1)
    wrapper.unmount()
  })

  it('moves the tab stop to the entry cell when the active cell is hidden', async () => {
    const wrapper = await mountSuspended(Table, { props: { data: data.slice(0, 1), columns: [{ accessorKey: 'id' }, { accessorKey: 'email' }] as any, features: { cellSelectionFeature } } })
    const tableApi = (wrapper.vm as any).tableApi
    tableApi.setFocusedCell('0', 'email')
    tableApi.setColumnVisibility({ email: false })
    await flushPromises()

    expect(wrapper.find('tbody td').attributes('tabindex')).toBe('0')
  })

  it('makes the first cell reachable with the keyboard before any selection', async () => {
    const wrapper = await mountSuspended(Table, { props: { data: data.slice(0, 2), columns: [{ accessorKey: 'id' }, { accessorKey: 'email' }] as any, features: { cellSelectionFeature } } })
    const cells = () => wrapper.findAll('tbody td')

    expect(cells().map(td => td.attributes('tabindex'))).toEqual(['0', '-1', '-1', '-1'])

    const skipped = await mountSuspended(Table, { props: { data: data.slice(0, 1), columns: [{ accessorKey: 'id', enableCellSelection: false }, { accessorKey: 'email' }] as any, features: { cellSelectionFeature } } })
    expect(skipped.findAll('tbody td').map(td => td.attributes('tabindex'))).toEqual(['-1', '0'])

    const firstRowSkipped = await mountSuspended(Table, { props: { data: data.slice(0, 2), columns: [{ accessorKey: 'id' }] as any, features: { cellSelectionFeature }, options: { enableCellSelection: (cell: any) => cell.row.index > 0 } } })
    expect(firstRowSkipped.findAll('tbody td').map(td => td.attributes('tabindex'))).toEqual(['-1', '0'])
    await cells()[0]!.trigger('focus')
    expect(cells()[0]!.attributes('data-selected')).toBe('true')
  })

  it('spans cells with the cell spanning feature', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        data: [{ category: 'A', name: 'One', note: 'x' }, { category: 'A', name: 'Two', note: 'y' }, { category: 'B', name: 'Three', note: 'z' }],
        columns: [
          { accessorKey: 'category', header: 'Category', spanRows: true },
          { accessorKey: 'name', header: 'Name', spanColumns: ({ row }: any) => row.original.category === 'B' ? 2 : 1 },
          { accessorKey: 'note', header: 'Note' }
        ] as any,
        features: { cellSpanningFeature }
      }
    })

    const rows = wrapper.findAll('tbody tr')
    expect(rows[0]!.findAll('td')[0]!.attributes('rowspan')).toBe('2')
    expect(rows[1]!.findAll('td').map(td => td.text())).toEqual(['Two', 'y'])
    expect(rows[2]!.findAll('td').map(td => td.text())).toEqual(['B', 'Three'])
    expect(rows[2]!.findAll('td')[1]!.attributes('colspan')).toBe('2')
  })

  it('only spans columns in a virtualized table', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        data: [{ category: 'A', name: 'One', note: 'x' }, { category: 'A', name: 'Two', note: 'y' }],
        columns: [{ accessorKey: 'category', spanRows: true }, { accessorKey: 'name', spanColumns: 2 }, { accessorKey: 'note' }] as any,
        features: { cellSpanningFeature },
        virtualize: true
      }
    })

    expect(wrapper.findAll('tbody td[rowspan]')).toHaveLength(0)
    const cells = wrapper.findAll('tbody td').filter(td => td.text())
    expect(cells.map(td => td.text())).toEqual(['A', 'One', 'A', 'Two'])
    expect(cells[1]!.attributes('colspan')).toBe('2')
  })

  it('applies an explicit column size as the header width', async () => {
    const wrapper = await mountSuspended(Table, {
      props: { data: data.slice(0, 1), columns: [{ accessorKey: 'id', size: 120 }, { accessorKey: 'email' }] as any }
    })

    const headers = wrapper.findAll('thead th')
    expect(headers[0]!.attributes('style')).toContain('width: 120px')
    expect(headers[1]!.attributes('style') ?? '').not.toContain('width')
  })

  it('adds custom sorting and filtering functions to the built-in ones', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        data: data.slice(0, 3),
        columns: [{ accessorKey: 'id', sortFn: 'byLength' }, { accessorKey: 'email', filterFn: 'includesString' }] as any,
        features: { sortFns: { byLength: (a: any, b: any, id: string) => String(a.getValue(id)).length - String(b.getValue(id)).length } }
      }
    })
    const tableApi = (wrapper.vm as any).tableApi

    expect(tableApi.getColumn('id').getSortFn()).toBeTypeOf('function')
    expect(tableApi.getColumn('email').getFilterFn()).toBeTypeOf('function')
    expect(tableApi.getColumn('id').getAutoSortFn()).toBeTypeOf('function')
  })

  it('registers the built-in functions auto resolves to', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        data: data.slice(0, 3),
        columns: [{ accessorKey: 'status' }, { accessorKey: 'amount', aggregationFn: 'auto' }] as any,
        grouping: ['status'],
        features: { columnGroupingFeature, rowAggregationFeature, groupedRowModel: createGroupedRowModel() }
      }
    })

    const tableApi = (wrapper.vm as any).tableApi
    expect(tableApi.getRowModel().rows[0].getValue('amount')).toBeTypeOf('number')
    expect(tableApi.getColumn('status').getAutoSortFn()).toBe(sortFn_text)
    expect(tableApi.getColumn('status').getAutoFilterFn()).toBe(filterFn_includesString)
  })

  it('selects cells with the pointer and the keyboard', async () => {
    const wrapper = await mountSuspended(Table, {
      props: { data: data.slice(0, 3), columns: [{ accessorKey: 'id' }, { accessorKey: 'email' }] as any, features: { cellSelectionFeature } },
      attachTo: document.body
    })

    const firstCell = () => wrapper.findAll('tbody tr')[0]!.findAll('td')[0]!
    await firstCell().trigger('mousedown', { button: 0 })
    expect(firstCell().attributes('data-selected')).toBe('true')
    expect(firstCell().attributes('tabindex')).toBe('0')

    await firstCell().trigger('keydown', { key: 'ArrowDown', shiftKey: true })
    expect(wrapper.findAll('tbody tr')[1]!.findAll('td')[0]!.attributes('data-selected')).toBe('true')
    expect(firstCell().attributes('data-selected')).toBe('true')

    await firstCell().trigger('keydown', { key: 'ArrowRight' })
    expect(firstCell().attributes('data-selected')).toBe('false')
    expect(wrapper.findAll('tbody tr')[0]!.findAll('td')[1]!.attributes('tabindex')).toBe('0')

    wrapper.unmount()
  })

  it('renders a resize handle on columns that enable resizing', async () => {
    const wrapper = await mountSuspended(Table, {
      props: { data, columns: [{ accessorKey: 'id', header: 'Id', enableResizing: true, size: 120 }, { accessorKey: 'email', header: 'Email' }] as any }
    })

    const [idTh, emailTh] = wrapper.findAll('thead th')
    expect(idTh!.find('[data-slot="table-resizer"]').exists()).toBe(true)
    expect(idTh!.attributes('style')).toContain('width: 120px')
    expect(emailTh!.find('[data-slot="table-resizer"]').exists()).toBe(false)
  })

  it('binds meta attrs on rows and cells', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        data: data.slice(0, 1),
        columns: [{ accessorKey: 'id', header: 'Id', meta: { attrs: { th: { 'data-th': 'id' }, td: (cell: any) => ({ 'data-td': cell.getValue() }) } } }] as any,
        meta: { attrs: { tr: (row: any) => ({ 'data-id': row.original.id, 'tabindex': -1 }) } },
        onSelect: () => {}
      }
    })

    const tr = wrapper.find('tbody tr')
    expect(tr.attributes('data-id')).toBe(data[0]!.id)
    expect(tr.attributes('tabindex')).toBe('-1')
    expect(tr.find('td').attributes('data-td')).toBe(data[0]!.id)
    expect(wrapper.find('thead th').attributes('data-th')).toBe('id')
  })

  it('makes the rows an enableRowSelection predicate rejects inert', async () => {
    const onSelect = vi.fn()
    const wrapper = await mountSuspended(Table, {
      props: {
        data: data.slice(0, 2),
        columns: [{ accessorKey: 'id' }] as any,
        options: { enableRowSelection: (row: any) => row.index === 0 },
        onSelect
      }
    })

    const rows = wrapper.findAll('tbody tr')
    expect(rows.map(tr => tr.attributes('data-selectable'))).toEqual(['true', 'false'])
    expect(rows.map(tr => tr.attributes('tabindex'))).toEqual(['0', undefined])

    await rows[1]!.trigger('click')
    expect(onSelect).not.toHaveBeenCalled()
    await rows[0]!.trigger('click')
    expect(onSelect).toHaveBeenCalledOnce()
  })

  it('keeps options in sync after mount', async () => {
    const wrapper = await mountSuspended(Table, {
      props: {
        data: data.slice(0, 2),
        columns: [{ accessorKey: 'id' }] as any,
        options: { enableRowSelection: false },
        onSelect: () => {}
      }
    })
    const tableApi = (wrapper.vm as any).tableApi

    expect(wrapper.findAll('tbody tr').map(tr => tr.attributes('tabindex'))).toEqual([undefined, undefined])

    await wrapper.setProps({ options: { enableRowSelection: true, rowCount: 42 } })

    expect(wrapper.findAll('tbody tr').map(tr => tr.attributes('tabindex'))).toEqual(['0', '0'])
    expect(tableApi.options.rowCount).toBe(42)
  })

  it('makes every row inert when enableRowSelection is false', async () => {
    const onSelect = vi.fn()
    const wrapper = await mountSuspended(Table, {
      props: {
        data: data.slice(0, 2),
        columns: [{ accessorKey: 'id' }] as any,
        options: { enableRowSelection: false },
        onSelect
      }
    })

    const rows = wrapper.findAll('tbody tr')
    expect(rows.map(tr => tr.attributes('data-selectable'))).toEqual(['false', 'false'])
    expect(rows.map(tr => tr.attributes('tabindex'))).toEqual([undefined, undefined])

    await rows[0]!.trigger('click')
    expect(onSelect).not.toHaveBeenCalled()
  })

  describe('defaultColumn', () => {
    const defaultColumn = {
      header: ({ column }: any) => `H:${column.id}`,
      cell: ({ getValue }: any) => `C:${getValue()}`
    }

    it('applies cell and header with explicit columns', async () => {
      const wrapper = await mountSuspended(Table, {
        props: { data: [{ id: 1 }], columns: [{ accessorKey: 'id' }], defaultColumn }
      })

      expect(wrapper.find('th').text()).toBe('H:id')
      expect(wrapper.find('td').text()).toBe('C:1')
    })

    it('applies header with auto-generated columns', async () => {
      const wrapper = await mountSuspended(Table, {
        props: { data: [{ id: 1 }], defaultColumn: { header: defaultColumn.header } }
      })

      expect(wrapper.find('th').text()).toBe('H:id')
    })

    it('applies cell with auto-generated columns', async () => {
      const wrapper = await mountSuspended(Table, {
        props: { data: [{ id: 1 }], defaultColumn: { cell: defaultColumn.cell } }
      })

      expect(wrapper.find('td').text()).toBe('C:1')
    })

    it('lets a column\'s own cell win over defaultColumn', async () => {
      const wrapper = await mountSuspended(Table, {
        props: { data: [{ id: 1 }], columns: [{ accessorKey: 'id', cell: () => 'own' }], defaultColumn }
      })

      expect(wrapper.find('td').text()).toBe('own')
    })
  })

  it('reactive columns', async () => {
    const wrapper = await mountSuspended({
      components: { Table },
      setup() {
        const filter = ref<1 | 2>(1)

        const columns = computed<TableColumn<typeof data[number]>[]>(() => [
          {
            accessorKey: 'id'
          },
          ...(filter.value === 2
            ? [
              {
                accessorKey: 'amount',
                header: () => h('div', { ['data-test-th']: 'amount' }, 'Amount')
              } satisfies TableColumn<typeof data[number]>
              ]
            : [])
        ])

        function onClick() {
          filter.value = 2
        }

        return { data, columns, onClick }
      },
      template: `
            <div>
              <button @click="onClick">Change filter</button>
              <Table :data :columns />
            </div>
          `
    })

    expect(wrapper.find('[data-test-th="amount"]').exists()).toBeFalsy()

    wrapper.find('button').trigger('click')
    await flushPromises()

    expect(wrapper.find('[data-test-th="amount"]').exists()).toBeTruthy()
  })

  it('excludes hidden columns from colspan', async () => {
    const columnVisibility = { email: false }
    const visibleColumns = String(columns.length - 1)

    const empty = await mountSuspended(Table, {
      props: { columns: columns as any, columnVisibility }
    })

    expect(empty.find('[data-slot="table-empty"]').attributes('colspan')).toBe(visibleColumns)

    const expanded = await mountSuspended(Table, {
      props: { ...props, columns: columns as any, columnVisibility, expanded: { 0: true } },
      slots: { expanded: () => 'Expanded slot' }
    })

    expect(expanded.findAll('td').find(td => td.text() === 'Expanded slot')?.attributes('colspan')).toBe(visibleColumns)
  })

  it('accepts readonly data', async () => {
    const wrapper = await mountSuspended(Table, {
      props: { data: readonly(data) }
    })

    expect(wrapper.findAll('tbody tr')).toHaveLength(data.length)
  })

  it('shows the loading row instead of the empty one while loading without data', async () => {
    const wrapper = await mountSuspended(Table, {
      props: { columns: columns as any, loading: true, empty: 'There is no data' }
    })

    expect(wrapper.find('[data-slot="table-loading"]').text()).toBe('')
    expect(wrapper.find('[data-slot="table-empty"]').exists()).toBe(false)

    await wrapper.setProps({ loading: false })

    expect(wrapper.find('[data-slot="table-loading"]').exists()).toBe(false)
    expect(wrapper.find('[data-slot="table-empty"]').text()).toBe('There is no data')
  })

  it('measures virtualized rows', async () => {
    const restore = stubLayout(500)
    const wrapper = await mountSuspended(Table, { props: { data, virtualize: true }, attachTo: document.body })
    await flushPromises()

    const rows = wrapper.findAll('tbody tr[data-index]')

    expect(rows.map(row => row.attributes('data-index'))).toEqual(data.map((_, index) => String(index)))
    expect(rows.every(row => !row.attributes('style')?.includes('height'))).toBe(true)
    expect(Element.prototype.getBoundingClientRect).toHaveBeenCalled()

    wrapper.unmount()
    restore()
  })

  it('renders the rows in view and spacers for the rest, from the measured heights', async () => {
    // 100px of table, rows of 40px past an estimate of 65px: three rows show
    const restore = stubLayout(100)
    const wrapper = await mountSuspended(Table, { props: { data, virtualize: { overscan: 0 } }, attachTo: document.body })
    await flushPromises()

    expect(wrapper.findAll('tbody tr[data-index]').map(row => row.attributes('data-index'))).toEqual(['0', '1', '2'])
    const spacers = wrapper.findAll('tbody tr[aria-hidden="true"]')
    expect(spacers.map(spacer => spacer.attributes('style'))).toEqual([`height: ${(data.length - 3) * 65}px;`])

    wrapper.unmount()
    restore()
  })

  it('keeps measured heights with their rows when sorting virtualized rows', async () => {
    // Each row has its own height, read from the id it renders
    const heights = Object.fromEntries(data.map((row, index) => [row.id, 40 + index * 10]))
    const restore = stubLayout(1000, el => heights[data.find(row => el.textContent?.includes(row.id))?.id ?? ''] ?? 0)
    const wrapper = await mountSuspended(Table, { props: { data, virtualize: { overscan: 0 } }, attachTo: document.body })
    await flushPromises()
    const root = wrapper.find('[data-slot="table"]').element as HTMLElement
    const sorted = [...data].sort((a, b) => b.amount - a.amount)

    await wrapper.setProps({ sorting: [{ id: 'amount', desc: true }] })
    await flushPromises()
    // The table shrinks to the first row: the rows after it fit in the spacer, at the height each one measured
    vi.spyOn(root, 'clientHeight', 'get').mockReturnValue(1)
    root.dispatchEvent(new Event('scroll'))
    await flushPromises()

    const spacer = wrapper.findAll('tbody tr[aria-hidden="true"]').at(-1)!
    expect(spacer.attributes('style')).toBe(`height: ${sorted.slice(1).reduce((total, row) => total + heights[row.id]!, 0)}px;`)

    wrapper.unmount()
    restore()
  })

  it('renders the expanded row as a row of its own in a virtualized table', async () => {
    const restore = stubLayout(1000)
    const wrapper = await mountSuspended(Table, {
      props: { data, expanded: { 0: true }, virtualize: true },
      slots: { expanded: () => 'Expanded slot' },
      attachTo: document.body
    })
    await flushPromises()
    const indexes = () => wrapper.findAll('tbody tr[data-index]').map(row => Number(row.attributes('data-index')))

    expect(indexes()).toEqual([0, 2, 3, 4, 5])
    expect(wrapper.findAll('tbody tr')[1]!.text()).toBe('Expanded slot')

    await wrapper.setProps({ expanded: { 2: true } })
    await flushPromises()
    expect(indexes()).toEqual([0, 1, 2, 4, 5])

    await wrapper.setProps({ expanded: {} })
    await flushPromises()
    expect(indexes()).toEqual([0, 1, 2, 3, 4])

    wrapper.unmount()
    restore()
  })

  it('does not re-render virtualized rows when the visible range is unchanged', async () => {
    const restore = stubLayout(500)
    const renderCell = vi.fn(() => 'cell')

    const wrapper = await mountSuspended(Table, {
      props: { data, virtualize: true },
      slots: { 'id-cell': renderCell },
      attachTo: document.body
    })
    await flushPromises()
    const root = wrapper.find('[data-slot="table"]').element as HTMLElement
    const range = wrapper.findAll('tbody tr[data-index]').map(row => row.attributes('data-index'))
    renderCell.mockClear()

    root.scrollTop = 5
    root.dispatchEvent(new Event('scroll'))
    await flushPromises()

    expect(wrapper.findAll('tbody tr[data-index]').map(row => row.attributes('data-index'))).toEqual(range)
    expect(renderCell).not.toHaveBeenCalled()

    wrapper.unmount()
    restore()
  })

  it.each([
    ['header', { id: 'a', header: '' }],
    ['footer', { id: 'a', header: 'A', footer: '' }]
  ])('hydrates a column with an empty %s without mismatch', async (_, column) => {
    const render = () => h(Table as any, { columns: [column] })
    const container = document.createElement('div')
    container.innerHTML = await renderToString(createSSRApp({ render }))

    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const app = createSSRApp({ render })
    app.mount(container)

    const messages = [...warn.mock.calls, ...error.mock.calls].flat().join(' ')
    app.unmount()
    warn.mockRestore()
    error.mockRestore()

    // Vue only logs a hydration mismatch once per process, run these in isolation when debugging.
    expect(messages).not.toMatch(/hydration/i)
  })
})
