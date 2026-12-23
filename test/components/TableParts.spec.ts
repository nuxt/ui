import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import UTable from '../../src/runtime/components/Table.vue'
import { Table, TableBase, TableCaption, TableThead, TableTbody, TableTr, TableTh, TableTd, TableEmpty } from '../../src/runtime/parts/table'

describe('Table parts', () => {
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) }, empty: Boolean },
    setup: props => () => h(Table, props.root, () => h(TableBase, () => [
      h(TableCaption, () => 'Users'),
      h(TableThead, () => h(TableTr, () => [h(TableTh, () => 'Id'), h(TableTh, () => 'Name')])),
      h(TableTbody, () => props.empty
        ? h(TableTr, () => h(TableEmpty, { colspan: 2 }, () => 'No data'))
        : h(TableTr, () => [h(TableTd, () => '1'), h(TableTd, () => 'Benjamin')]))
    ]))
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="table"] > table[data-slot="table-base"] > thead[data-slot="table-thead"] > tr > th[data-slot="table-th"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a sticky header and loading', { sticky: true, loading: true, loadingColor: 'neutral' }]
  ])('gives each part the classes UTable gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: variants } })
    const table = await mountSuspended(UTable, { props: { caption: 'Users', data: [{ id: '1', name: 'Benjamin' }], ...variants } as any })

    for (const slot of ['table', 'table-base', 'table-caption', 'table-thead', 'table-tbody', 'table-th', 'table-td']) {
      expect(classes(parts, slot), slot).toEqual(classes(table, slot))
    }
  })

  it('gives the empty cell the classes UTable gives it', async () => {
    const parts = await mountSuspended(Composed, { props: { empty: true } })
    const table = await mountSuspended(UTable, { props: { data: [], columns: [{ accessorKey: 'id' }, { accessorKey: 'name' }] } as any })

    expect(classes(parts, 'table-empty')).toEqual(classes(table, 'table-empty'))
  })
})
