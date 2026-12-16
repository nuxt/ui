<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { AriaAttributes, Ref, WatchOptions, ComponentPublicInstance, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type {
  AggregationFnDef,
  Cell,
  CellContext,
  CellData,
  CellSelectionDirection,
  CellSelectionState,
  Column,
  ColumnDef,
  ColumnFiltersState,
  ColumnOrderState,
  ColumnPinningState,
  ColumnSizingState,
  ColumnVisibilityState,
  ExpandedState,
  FilterFn,
  GroupingState,
  Header,
  HeaderContext,
  PaginationState,
  Row,
  RowData,
  RowPinningState,
  RowSelectionState,
  SortFn,
  SortingState,
  StockFeatures,
  TableFeatures as TanStackTableFeatures,
  TableMeta,
  TableOptions as TanStackTableOptions,
  TableOptions_Table,
  TableState,
  Updater,
  VueTable,
  columnResizingState
} from '@tanstack/vue-table'
import type { Virtualizer, VirtualizerOptions } from '@tanstack/vue-virtual'
import theme from '../theme/table'
import type { TableHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

declare module '@tanstack/table-core' {

  interface ColumnMeta<TFeatures extends TanStackTableFeatures, TData extends RowData, TValue extends CellData> {
    class?: {
      th?: string | ((cell: Header<TFeatures, TData, TValue>) => string)
      td?: string | ((cell: Cell<TFeatures, TData, TValue>) => string)
    }
    style?: {
      th?: string | Record<string, string> | ((cell: Header<TFeatures, TData, TValue>) => string | Record<string, string>)
      td?: string | Record<string, string> | ((cell: Cell<TFeatures, TData, TValue>) => string | Record<string, string>)
    }
    attrs?: {
      th?: Record<string, unknown> | ((cell: Header<TFeatures, TData, TValue>) => Record<string, unknown>)
      td?: Record<string, unknown> | ((cell: Cell<TFeatures, TData, TValue>) => Record<string, unknown>)
    }

  }

  interface TableMeta<TFeatures extends TanStackTableFeatures, TData extends RowData> {
    class?: {
      tr?: string | ((row: Row<TFeatures, TData>) => string)
    }
    style?: {
      tr?: string | Record<string, string> | ((row: Row<TFeatures, TData>) => string | Record<string, string>)
    }
    attrs?: {
      tr?: Record<string, unknown> | ((row: Row<TFeatures, TData>) => Record<string, unknown>)
    }
  }

  // The table registers the built-in functions `auto` resolves to, so their names stay valid on column definitions.
  interface SortFns extends Record<'alphanumeric' | 'text' | 'datetime', SortFn<any, any>> {}
  interface FilterFns extends Record<'includesString' | 'inNumberRange' | 'inDateRange' | 'arrIncludes' | 'equals' | 'weakEquals', FilterFn<any, any>> {}
  interface AggregationFns extends Record<'sum' | 'extent', AggregationFnDef<any, any>> {}

}

type Table = ComponentConfig<typeof theme, AppConfig, 'table'>

/**
 * The feature set the table types are written against. Every stock feature is included, so column
 * definitions and `tableApi` expose the APIs of the features an app registers through the `features` prop.
 */
export type TableFeatures = StockFeatures
export type TableRow<T extends TableData> = Row<TableFeatures, T>
export type TableData = RowData
export type TableColumn<T extends TableData, D = unknown> = ColumnDef<TableFeatures, T, D>

export interface TableOptions<T extends TableData = TableData> {
  autoResetAll?: TableOptions_Table<TableFeatures, T>['autoResetAll']
  initialState?: TableOptions_Table<TableFeatures, T>['initialState']
  mergeOptions?: TableOptions_Table<TableFeatures, T>['mergeOptions']
  state?: TableOptions_Table<TableFeatures, T>['state']
  defaultColumn?: Partial<TableColumn<T>>
  getRowId?: (originalRow: T, index: number, parent?: TableRow<T>) => string
  getSubRows?: (originalRow: T, index: number) => undefined | ReadonlyArray<T>
  renderFallbackValue?: any
  debugAll?: boolean
  debugCells?: boolean
  debugColumns?: boolean
  debugHeaders?: boolean
  debugRows?: boolean
  debugTable?: boolean
}

export interface TableProps<T extends TableData = TableData> extends TableOptions<T>, /** @vue-ignore */ TableHTMLAttributes {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  data?: readonly T[]
  columns?: TableColumn<T>[]
  caption?: string
  meta?: TableMeta<TableFeatures, T>
  /**
   * Enable virtualization for large datasets.
   * @see https://tanstack.com/virtual/v3/docs/api/virtualizer#options
   * @defaultValue false
   */
  virtualize?: boolean | (Partial<Omit<VirtualizerOptions<Element, Element>, 'count' | 'estimateSize' | 'overscan'>> & {
    /**
     * Virtualize against an external scroll element instead of the table's own root.
     * Pair with `scrollMargin` set to the table's offset from the scroll element's start.
     * @defaultValue undefined
     */
    getScrollElement?: () => Element | null
    /**
     * Number of items rendered outside the visible area
     * @defaultValue 12
     */
    overscan?: number
    /**
     * Estimated size (in px) of each item, or a function that returns the size for a given index
     * @defaultValue 65
     */
    estimateSize?: number | ((index: number) => number)
  })
  /**
   * The text to display when the table is empty.
   * @defaultValue t('table.noData')
   */
  empty?: string
  /**
   * Whether the table should have a sticky header or footer. True for both, 'header' for header only, 'footer' for footer only.
   * @defaultValue false
   */
  sticky?: boolean | 'header' | 'footer'
  /** Whether the table should be in loading state. */
  loading?: boolean
  /**
   * @defaultValue 'primary'
   */
  loadingColor?: Table['variants']['loadingColor']
  /**
   * @defaultValue 'carousel'
   */
  loadingAnimation?: Table['variants']['loadingAnimation']
  /**
   * Use the `watchOptions` prop to customize reactivity (for ex: disable deep watching for changes in your data or limiting the max traversal depth). This can improve performance by reducing unnecessary re-renders, but it should be used with caution as it may lead to unexpected behavior if not managed properly.
   * @see [API](https://vuejs.org/api/options-state.html#watch)
   * @see [Guide](https://vuejs.org/guide/essentials/watchers.html)
   * @defaultValue { deep: true }
   */
  watchOptions?: WatchOptions
  /**
   * Table features registered on top of the default ones (sorting, column and global filtering, expanding, row selection, column visibility, pinning and sizing, row pinning).
   * Register pagination, grouping, faceting, column ordering, cell selection or cell spanning here with their row models, e.g. `{ rowPaginationFeature, paginatedRowModel: createPaginatedRowModel() }`.
   * Read once when the table is created.
   * @see [Guide](https://tanstack.com/table/v9/docs/guide/features)
   */
  features?: TanStackTableFeatures
  /**
   * Options of the registered features, e.g. `enableRowSelection`, `enableMultiSort` or `manualPagination`.
   * @see [API](https://tanstack.com/table/v9/docs/reference/index/type-aliases/TableOptions)
   */
  options?: Partial<Omit<TanStackTableOptions<TableFeatures, T>, keyof TableOptions<T> | 'data' | 'columns' | 'features' | 'meta' | `on${Capitalize<keyof TableState<TableFeatures>>}Change`>>
  onSelect?: (e: Event, row: TableRow<T>) => void
  onHover?: (e: Event, row: TableRow<T> | null) => void
  onContextmenu?: ((e: Event, row: TableRow<T>) => void) | Array<((e: Event, row: TableRow<T>) => void)>
  class?: any
  ui?: Table['slots']
}

type DynamicHeaderFooterSlots<T extends TableData, K = keyof T> = Record<`${K extends string ? K : never}-header` | `${K extends string ? K : never}-footer` | (string & {}), (props: HeaderContext<TableFeatures, T, unknown>) => VNode[]>
type DynamicCellSlots<T extends TableData, K = keyof T> = Record<`${K extends string ? K : never}-cell` | (string & {}), (props: CellContext<TableFeatures, T, unknown>) => VNode[]>

export type TableSlots<T extends TableData = TableData> = {
  'expanded'?: (props: { row: TableRow<T> }) => VNode[]
  'empty'?: (props?: {}) => VNode[]
  'loading'?: (props?: {}) => VNode[]
  'caption'?: (props?: {}) => VNode[]
  'body-top'?: (props?: {}) => VNode[]
  'body-bottom'?: (props?: {}) => VNode[]
} & DynamicHeaderFooterSlots<T> & DynamicCellSlots<T>

</script>

<script setup lang="ts" generic="T extends TableData">
import { computed, useTemplateRef, watch, toRef, onBeforeUnmount, h, isVNode, nextTick, useId } from 'vue'
import { Primitive } from '../utils/primitive'
import { upperFirst } from 'scule'
import { defu } from 'defu'
import {
  useTable,
  tableFeatures,
  columnFilteringFeature,
  columnPinningFeature,
  columnResizingFeature,
  columnSizingFeature,
  columnVisibilityFeature,
  globalFilteringFeature,
  rowExpandingFeature,
  rowPinningFeature,
  rowSelectionFeature,
  rowSortingFeature,
  createExpandedRowModel,
  createFilteredRowModel,
  createSortedRowModel,
  aggregationFn_extent,
  aggregationFn_sum,
  filterFn_arrIncludes,
  filterFn_equals,
  filterFn_inDateRange,
  filterFn_includesString,
  filterFn_inNumberRange,
  filterFn_weakEquals,
  functionalUpdate,
  getInitialTableState,
  sortFn_alphanumeric,
  sortFn_datetime,
  sortFn_text
} from '@tanstack/vue-table'
import { useVirtualizer } from '@tanstack/vue-virtual'
import { createReusableTemplate, createRef } from '@vueuse/core'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useLocale } from '../composables/useLocale'
import { tv } from '../utils/tv'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<TableProps<T>>(), {
  watchOptions: () => ({
    deep: true
  }),
  virtualize: false
})
const slots = defineSlots<TableSlots<T>>()

const props = useComponentProps<TableProps<T>>('table', _props, theme)

const { t, dir } = useLocale()
const overrides = useComponentOverrides((ui: Table['AppConfig']['ui']) => ui.table)

// eslint-disable-next-line vue/no-dupe-keys
const data = createRef(props.data ? [...props.data] : [], props.watchOptions?.deep !== false)
// eslint-disable-next-line vue/no-dupe-keys
const meta = computed(() => props.meta ?? {})
// TanStack resolves each column as `{ ...defaultColumn, ...columnDef }`, so any key set here shadows `defaultColumn`.
// The fallback `header` and `cell` are only injected when `defaultColumn` doesn't provide its own.
// eslint-disable-next-line vue/no-dupe-keys
const columns = computed<TableColumn<T>[]>(() => processColumns(props.columns ?? Object.keys(data.value[0] ?? {}).map((accessorKey: string) => ({
  accessorKey,
  ...(props.defaultColumn?.header === undefined && { header: upperFirst(accessorKey) })
}))))

// TanStack fills in a default `size` on every column, so the columns that set one are marked. The spread in `constructColumn` keeps symbol keys.
const hasSize = Symbol('hasSize')

function processColumns(columns: TableColumn<T>[]): TableColumn<T>[] {
  return columns.map((column) => {
    const col = { ...column } as TableColumn<T>

    if (col.size !== undefined || props.defaultColumn?.size !== undefined) {
      Object.assign(col, { [hasSize]: true })
    }

    if ('columns' in col && col.columns) {
      col.columns = processColumns(col.columns as TableColumn<T>[])
    }

    if (!col.cell && !props.defaultColumn?.cell) {
      col.cell = ({ renderValue }) => {
        const value = renderValue()
        if (value === '' || value === null || value === undefined) {
          return '\u00A0'
        }
        return String(value)
      }
    }

    return col
  })
}

// When an external scroll element is provided, it owns the scroll (the root grows inline).
const isExternalScroll = computed(() => typeof props.virtualize === 'object' && !!props.virtualize.getScrollElement)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  sticky: props.sticky,
  loading: props.loading,
  loadingColor: props.loadingColor,
  loadingAnimation: props.loadingAnimation,
  externalScroll: isExternalScroll.value
}))

const [DefineTableTemplate, ReuseTableTemplate] = createReusableTemplate()
const [DefineRowTemplate, ReuseRowTemplate] = createReusableTemplate<{ row: TableRow<T>, index?: number }>({
  props: {
    row: {
      type: Object,
      required: true
    },
    index: {
      type: Number,
      required: false
    }
  }
})

const hasFooter = computed(() => {
  function hasFooterRecursive(columns: TableColumn<T>[]): boolean {
    for (const column of columns) {
      if ('footer' in column) {
        return true
      }
      if ('columns' in column && hasFooterRecursive(column.columns as TableColumn<T>[])) {
        return true
      }
    }
    return false
  }

  return hasFooterRecursive(columns.value)
})

const globalFilterState = defineModel<string>('globalFilter')
const columnFiltersState = defineModel<ColumnFiltersState>('columnFilters')
const columnOrderState = defineModel<ColumnOrderState>('columnOrder')
const columnVisibilityState = defineModel<ColumnVisibilityState>('columnVisibility')
const columnPinningState = defineModel<ColumnPinningState>('columnPinning')
const columnSizingState = defineModel<ColumnSizingState>('columnSizing')
const columnResizingState = defineModel<columnResizingState>('columnResizing')
const rowSelectionState = defineModel<RowSelectionState>('rowSelection')
const rowPinningState = defineModel<RowPinningState>('rowPinning')
const sortingState = defineModel<SortingState>('sorting')
const groupingState = defineModel<GroupingState>('grouping')
const expandedState = defineModel<ExpandedState>('expanded')
const paginationState = defineModel<PaginationState>('pagination')
const cellSelectionState = defineModel<CellSelectionState>('cellSelection')

const rootRef = useTemplateRef<ComponentPublicInstance>('rootRef')
const tableRef = useTemplateRef<HTMLTableElement>('tableRef')

const tableProps = useForwardProps(props, ['autoResetAll', 'debugAll', 'debugCells', 'debugColumns', 'debugHeaders', 'debugRows', 'debugTable', 'defaultColumn', 'initialState', 'mergeOptions', 'renderFallbackValue'])

// What the table renders itself. The other features are registered through the `features` prop.
const defaultFeatures = {
  columnFilteringFeature,
  columnPinningFeature,
  columnResizingFeature,
  columnSizingFeature,
  columnVisibilityFeature,
  globalFilteringFeature,
  rowExpandingFeature,
  rowPinningFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  expandedRowModel: createExpandedRowModel()
}

// TanStack Table only resolves the function names that are registered, `auto` included, so the ones `auto` picks are registered here.
const aggregationFns = { sum: aggregationFn_sum, extent: aggregationFn_extent }
const filterFns = {
  includesString: filterFn_includesString,
  inNumberRange: filterFn_inNumberRange,
  inDateRange: filterFn_inDateRange,
  arrIncludes: filterFn_arrIncludes,
  equals: filterFn_equals,
  weakEquals: filterFn_weakEquals
}
const sortFns = { alphanumeric: sortFn_alphanumeric, text: sortFn_text, datetime: sortFn_datetime }

// Custom sorting, filtering and aggregation functions are added to these instead of replacing them.
const registeredFeatures = tableFeatures({
  ...defaultFeatures,
  ...props.features,
  aggregationFns: { ...aggregationFns, ...props.features?.aggregationFns },
  filterFns: { ...filterFns, ...props.features?.filterFns },
  sortFns: { ...sortFns, ...props.features?.sortFns }
}) as TableFeatures

const id = useId()

// The cell APIs of these features only exist once they are registered.
const hasCellSelection = 'cellSelectionFeature' in registeredFeatures
const isCellSelectionEnabled = computed(() => hasCellSelection && tableApi.options.enableCellSelection !== false)
const hasCellSpanning = 'cellSpanningFeature' in registeredFeatures
// `spanRows` can't reach a row the virtualizer doesn't render, so virtualized tables only apply `spanColumns`.
const hasRowSpanning = hasCellSpanning && !props.virtualize

// Each model is a state slice, so supporting a new slice only takes a `defineModel` and an entry here.
const models: { [K in keyof TableState<TableFeatures>]-?: Ref<TableState<TableFeatures>[K] | undefined> } = {
  globalFilter: globalFilterState,
  columnFilters: columnFiltersState,
  columnOrder: columnOrderState,
  columnVisibility: columnVisibilityState,
  columnPinning: columnPinningState,
  columnSizing: columnSizingState,
  columnResizing: columnResizingState,
  rowSelection: rowSelectionState,
  rowPinning: rowPinningState,
  sorting: sortingState,
  grouping: groupingState,
  expanded: expandedState,
  pagination: paginationState,
  cellSelection: cellSelectionState
}

// Each model backs the external atom of its slice. TanStack writes a change to the atom before emitting it,
// so the table API reads the new state right away, in the `update:*` handler included. An unbound model keeps its own value.
const initialState = getInitialTableState(registeredFeatures, props.initialState) as unknown as Record<string, unknown>
const atoms = Object.fromEntries(Object.keys(initialState).filter(key => key in models).map((key) => {
  const model = models[key as keyof typeof models] as Ref<unknown>
  // A slice in the `state` prop stays controlled by it, like TanStack's `state` option.
  const get = () => (props.state && key in props.state ? props.state[key as keyof typeof props.state] : model.value) ?? initialState[key]
  return [key, {
    get,
    set: (updater: Updater<unknown>) => {
      model.value = functionalUpdate(updater, get())
    },
    subscribe: (observer: ((value: unknown) => void) | { next?: (value: unknown) => void }) => ({
      unsubscribe: watch(get, typeof observer === 'function' ? observer : value => observer.next?.(value), { flush: 'sync' })
    })
  }]
}))

// TanStack rebuilds every row when `getRowId` or `getSubRows` changes, so an inline function would rebuild them on each render
// of a parent that reads table state, in a loop. Stable wrappers call the latest one instead, TanStack falls back to the row index when it returns nothing.
const getRowId = (...args: Parameters<NonNullable<TableOptions<T>['getRowId']>>) => props.getRowId?.(...args) as string
const getSubRows = (...args: Parameters<NonNullable<TableOptions<T>['getSubRows']>>) => props.getSubRows?.(...args)

const tableOptions = computed(() => ({
  // Columns resize while dragging, in the text direction.
  columnResizeMode: 'onChange' as const,
  columnResizeDirection: dir.value,
  // `data` is copied on every deep change, which would clear the cell selection after each inline edit.
  autoResetCellSelection: false,
  // TanStack only expands rows with sub-rows, a row with an `expanded` slot can expand too unless `enableExpanding` is `false`.
  getRowCanExpand: slots.expanded ? () => tableApi.options.enableExpanding !== false : undefined,
  ...props.options,
  ...tableProps.value,
  getRowId,
  getSubRows,
  features: registeredFeatures,
  atoms: { ...atoms, ...props.options?.atoms },
  data,
  columns,
  meta: meta.value
}))

// The adapter watches the keys of the object it gets, so this proxy keeps `options` and the forwarded props in sync after setup, keys added later included.
const tableApi: VueTable<TableFeatures, T> = useTable<TableFeatures, T>(new Proxy({} as typeof tableOptions.value, {
  get: (_, key) => Reflect.get(tableOptions.value, key),
  has: (_, key) => Reflect.has(tableOptions.value, key),
  ownKeys: () => Reflect.ownKeys(tableOptions.value),
  getOwnPropertyDescriptor: (_, key) => Reflect.has(tableOptions.value, key) ? { configurable: true, enumerable: true, value: Reflect.get(tableOptions.value, key) } : undefined
}))

// TanStack gives a placeholder heading a chain of its column's headers the `rowSpan` of the chain, and the headers below it a `rowSpan` of 0.
// The leaf at the end of the chain is rendered in the placeholder's cell, so slots, sorting and `aria-sort` get the real header.
const headerGroups = computed(() => tableApi.getHeaderGroups().map(headerGroup => ({
  id: headerGroup.id,
  headers: headerGroup.headers.filter(header => header.rowSpan !== 0).map((header) => {
    const rowSpan = header.rowSpan
    while (rowSpan > 1 && header.isPlaceholder && header.subHeaders[0]?.column === header.column) {
      header = header.subHeaders[0]
    }
    return { header, rowSpan }
  })
})))

// TanStack's footer groups are the header groups reversed, so each spanning header is moved to the footer row its span starts on.
const footerGroups = computed(() => {
  const groups = headerGroups.value
  const leafIds = tableApi.getHeaderGroups().at(-1)?.headers.map(header => header.column.id) ?? []
  const position = (header: Header<TableFeatures, T, unknown>) => leafIds.indexOf(header.getLeafHeaders()[0]?.column.id ?? header.column.id)
  const footer = groups.map((_, index) => ({ id: `footer-${index}`, headers: [] as typeof groups[number]['headers'] }))
  groups.forEach((group, depth) => {
    for (const entry of group.headers) {
      footer[groups.length - depth - entry.rowSpan]?.headers.push(entry)
    }
  })
  return footer.map(group => ({ ...group, headers: group.headers.sort((a, b) => position(a.header) - position(b.header)) }))
})

const rows = computed(() => tableApi.getRowModel().rows)
// Pinned rows render around the rows, the virtualizer only handles the center ones.
const topRows = computed(() => tableApi.getTopRows())
const bottomRows = computed(() => tableApi.getBottomRows())
const centerRows = computed(() => topRows.value.length || bottomRows.value.length ? tableApi.getCenterRows() : rows.value)

const virtualizerProps = toRef(() => defu(typeof props.virtualize === 'boolean' ? {} : props.virtualize, {
  estimateSize: 65,
  overscan: 12
}))

// Rows must carry the attribute the virtualizer reads their index from when measuring them.
const indexAttribute = computed(() => virtualizerProps.value.indexAttribute ?? 'data-index')

const getScrollElement = () => (isExternalScroll.value ? virtualizerProps.value.getScrollElement?.() : rootRef.value?.$el) ?? null
// Offset applied to the spacer rows: `scrollMargin` is the table's offset within the scroll element (0 unless set).
const scrollMargin = computed(() => virtualizerProps.value.scrollMargin ?? 0)

// Key measurements by row id so cached heights follow their rows through sorting and filtering.
// The virtualizer memoizes measurements on the `getItemKey` reference, so a new function (wrapping a custom one too) is created for each set of rows.
const getItemKey = computed(() => {
  const rows = centerRows.value
  const getKey = virtualizerProps.value.getItemKey
  return getKey ? (index: number) => getKey(index) : (index: number) => rows[index]?.id ?? index
})

const virtualizer = !!props.virtualize && useVirtualizer({
  ...virtualizerProps.value,
  get count() {
    return centerRows.value.length
  },
  get scrollMargin() {
    return scrollMargin.value
  },
  get getItemKey() {
    return getItemKey.value
  },
  measureElement: measureRowElement,
  getScrollElement,
  estimateSize: (index: number) => {
    const estimate = virtualizerProps.value.estimateSize
    return typeof estimate === 'function' ? estimate(index) : estimate
  }
})

const virtualItems = computed(() => virtualizer ? virtualizer.value.getVirtualItems() : [])

// `start`/`end` include `scrollMargin`; exclude it from the spacers so the rows sit inline below preceding content.
const virtualPaddingTop = computed(() => (virtualItems.value[0]?.start ?? 0) - scrollMargin.value)

const virtualPaddingBottom = computed(() => {
  if (!virtualizer || !virtualItems.value.length) return 0
  return virtualizer.value.getTotalSize() - (virtualItems.value[virtualItems.value.length - 1]?.end ?? 0) + scrollMargin.value
})

// The instance never changes: reading it once keeps the row template from subscribing to every virtualizer update (e.g. on scroll).
const virtualizerInstance = virtualizer ? virtualizer.value : undefined

// Register each rendered row with the virtualizer so its actual height is measured (and re-measured on resize).
function measureRow(el: Element | ComponentPublicInstance | null) {
  // Pinned rows have no index, they sit outside the virtualized range.
  if (el instanceof Element && el.hasAttribute(indexAttribute.value)) {
    virtualizerInstance?.measureElement(el)
  }
}

const measureRowRef = virtualizerInstance ? measureRow : undefined

// An expanded `<tr>` belongs to its row's virtual item, so its height is added to the row's (measured by a custom `measureElement` if given). Maps it to its row's `<tr>`.
const expandedRows = new WeakMap<Element, Element>()
let expandedRowsObserver: ResizeObserver | undefined

function measureRowElement(el: Element, entry: ResizeObserverEntry | undefined, instance: Virtualizer<Element, Element>) {
  const measure = virtualizerProps.value.measureElement
  const height = measure ? measure(el, entry, instance) : entry?.borderBoxSize?.[0]?.blockSize ?? (el as HTMLElement).offsetHeight
  const expanded = el.nextElementSibling
  return Math.round(height + (expanded && expandedRows.get(expanded) === el ? (expanded as HTMLElement).offsetHeight : 0))
}

function remeasureRow(el: Element | null | undefined) {
  if (!el?.isConnected || !virtualizer || !el.hasAttribute(indexAttribute.value)) return
  const instance = virtualizer.value
  instance.resizeItem(instance.indexFromElement(el), instance.options.measureElement(el, undefined, instance))
}

function onExpandedRowMounted({ el }: VNode) {
  if (!virtualizer || !(el instanceof Element) || !el.previousElementSibling) return
  expandedRows.set(el, el.previousElementSibling)
  remeasureRow(el.previousElementSibling)
  if (typeof ResizeObserver === 'undefined') return
  // Keep the row's size in sync when the expanded content resizes (e.g. async content).
  expandedRowsObserver ??= new ResizeObserver(entries => entries.forEach(entry => remeasureRow(expandedRows.get(entry.target))))
  expandedRowsObserver.observe(el)
}

function onExpandedRowUnmounted({ el }: VNode) {
  if (!(el instanceof Element)) return
  const row = expandedRows.get(el)
  expandedRows.delete(el)
  expandedRowsObserver?.unobserve(el)
  // Collapsed while its row stays rendered: shrink it back to the row's own height.
  remeasureRow(row)
}

onBeforeUnmount(() => expandedRowsObserver?.disconnect())

// TanStack's `FlexRender` passes an array returned by a column template to `h()` as if it were a component, so arrays are returned as they are.
// A `cell` renders like TanStack's `<FlexRender :cell>`: `aggregatedCell` on aggregated cells, nothing on placeholder ones.
function FlexRender({ render, props, cell }: { render?: unknown, props?: unknown, cell?: Cell<TableFeatures, T, unknown> }) {
  if (cell) {
    if (cell.getIsPlaceholder?.()) {
      return null
    }
    render = cell.getIsAggregated?.() ? (cell.column.columnDef.aggregatedCell ?? cell.column.columnDef.cell) : cell.column.columnDef.cell
    props = cell.getContext()
  }
  const rendered = typeof render === 'function' ? render(props) : render
  // An empty string would render an empty text node, which hydrates as a mismatch.
  if (rendered === '') {
    return null
  }
  if (rendered === null || (typeof rendered !== 'object' && typeof rendered !== 'function') || Array.isArray(rendered) || isVNode(rendered)) {
    return rendered
  }
  return h(rendered as any, props as any)
}

function onRowSelect(e: Event, row: TableRow<T>) {
  if (!props.onSelect || !row.getCanSelect()) {
    return
  }
  if (isInteractive(e) || isInPopup(e)) {
    return
  }

  e.preventDefault()
  e.stopPropagation()

  if ((e as KeyboardEvent).repeat) {
    return
  }

  props.onSelect(e, row)
}

function onRowHover(e: Event, row: TableRow<T> | null) {
  if (!props.onHover) {
    return
  }

  props.onHover(e, row)
}

function onRowContextmenu(e: Event, row: TableRow<T>) {
  if (!props.onContextmenu || isInPopup(e)) {
    return
  }

  if (Array.isArray(props.onContextmenu)) {
    props.onContextmenu.forEach(fn => fn(e, row))
  } else {
    props.onContextmenu(e, row)
  }
}

// A per-row `enableRowSelection` predicate turns the rows it rejects inert: no selectable styles, no `tabindex` and no `select` event.
function isRowSelectable(row: TableRow<T>) {
  return (!!props.onSelect || !!props.onHover || !!props.onContextmenu) && row.getCanSelect()
}

function isCellCovered(cell: Cell<TableFeatures, T, unknown>) {
  return hasRowSpanning ? cell.getIsCovered() : hasCellSpanning && cell.getColSpan() === 0
}

function getCellSpan(span: number) {
  return span > 1 ? span : undefined
}

// The path is read up to the row or cell that listens, so a table rendered in a popover still selects its rows.
// It is fixed when the event fires, so a control that re-renders on press, like a checkbox's indicator, still counts.
function isWithin(e: Event, selector: string) {
  const path = e.composedPath()
  const end = path.indexOf(e.currentTarget!)
  return path.slice(0, end === -1 ? undefined : end).some(el => el instanceof Element && el.matches(selector))
}

function isInteractive(e: Event) {
  return isWithin(e, 'a, button, input, label, select, textarea, [contenteditable]:not([contenteditable="false"]), [role~="button"], [role~="checkbox"], [role~="radio"], [role~="switch"], [role~="slider"]')
}

// Popups render in place, so a click inside a menu or popover opened from a cell bubbles to its row.
function isInPopup(e: Event) {
  return isWithin(e, '[popover], dialog')
}

let isPointerFocus = false

function onCellMousedown(e: MouseEvent, cell: Cell<TableFeatures, T, unknown>) {
  if (e.button !== 0 || isInteractive(e)) {
    return
  }
  // Keep the drag from selecting text, then focus the cell ourselves. The pointer already set the selection,
  // so `onCellFocus` must not collapse it, a ctrl-click that removes this cell from a range included.
  e.preventDefault()
  cell.getSelectionStartHandler()(e)
  const target = e.currentTarget as HTMLElement
  isPointerFocus = true
  target.focus()
  isPointerFocus = false
}

const cellSelectionKeys: Record<string, CellSelectionDirection> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right'
}

function onCellKeydown(e: KeyboardEvent) {
  if (isInteractive(e)) {
    return
  }
  // Focus stays where it is, so a virtualized table doesn't scroll to the first row.
  if (e.key.toLowerCase() === 'a' && (e.metaKey || e.ctrlKey)) {
    e.preventDefault()
    tableApi.selectAllCells()
    return
  }
  // Escape collapses the selection to the active cell, so the keyboard keeps its place.
  const focused = tableApi.getFocusedCell()
  if (e.key === 'Escape' && focused && tableApi.getSelectedCellCount() > 1) {
    e.preventDefault()
    tableApi.setFocusedCell(focused.row.id, focused.column.id)
    return
  }
  let direction = cellSelectionKeys[e.key]
  // Alt with an arrow is the browser's history navigation.
  if (!direction || e.altKey) {
    return
  }
  // TanStack steps through the column order, which runs from the right in RTL.
  if (dir.value === 'rtl' && (direction === 'left' || direction === 'right')) {
    direction = direction === 'left' ? 'right' : 'left'
  }
  e.preventDefault()
  if (e.shiftKey) {
    tableApi.extendCellSelection(direction)
  } else {
    tableApi.moveCellSelection(direction)
  }
  focusSelectedCell()
}

// Moves the focus to the active cell, scrolling a virtualized table to its row first.
function focusSelectedCell() {
  const focus = () => tableRef.value?.querySelector<HTMLElement>(':scope > tbody > tr > td[tabindex="0"]')?.focus()
  const rowId = tableApi.getFocusedCell()?.row.id
  const index = virtualizerInstance && rowId !== undefined ? centerRows.value.findIndex(row => row.id === rowId) : -1
  if (index >= 0) {
    // `auto` only scrolls when the row is out of view, the row renders on the next frame.
    virtualizerInstance!.scrollToIndex(index, { align: 'auto' })
    requestAnimationFrame(() => nextTick(focus))
    return
  }
  nextTick(focus)
}

function getCellSelectionListeners(cell: Cell<TableFeatures, T, unknown>) {
  if (!isCellSelectionEnabled.value || !cell.getCanSelect()) {
    return {}
  }
  return {
    mousedown: (e: MouseEvent) => onCellMousedown(e, cell),
    mouseenter: cell.getSelectionExtendHandler(),
    keydown: onCellKeydown,
    focus: () => onCellFocus(cell)
  }
}

const renderedRows = computed(() => {
  const center = virtualizer ? virtualItems.value.map(item => centerRows.value[item.index]) : centerRows.value
  return [...topRows.value, ...center, ...bottomRows.value].filter(row => !!row)
})

// Until a cell is selected, the first selectable cell takes the roving `tabindex` so the keyboard can reach the grid.
const entryCell = computed(() => {
  for (const row of renderedRows.value) {
    const cell = row.getVisibleCells().find(cell => !isCellCovered(cell) && cell.getCanSelect())
    if (cell) {
      return cell.id
    }
  }
  return undefined
})

// The active cell can be off the page, scrolled out of a virtualized table or in a hidden column, the entry cell then takes the tab stop.
const isFocusedCellRendered = computed(() => {
  const focused = tableApi.getFocusedCell()
  return !!focused && focused.column.getIsVisible() && renderedRows.value.some(row => row.id === focused.row.id)
})

function getCellTabIndex(cell: Cell<TableFeatures, T, unknown>) {
  if (!isFocusedCellRendered.value) {
    return cell.id === entryCell.value ? 0 : -1
  }
  return cell.getTabIndex()
}

// A cell focused with the keyboard or from code becomes the active cell, so the arrow keys start from it.
// The pointer and the arrow keys focus the active cell themselves, so their ranges are kept.
function onCellFocus(cell: Cell<TableFeatures, T, unknown>) {
  if (!isPointerFocus && !cell.getIsFocused()) {
    tableApi.setFocusedCell(cell.row.id, cell.column.id)
  }
}

// With `columnResizeMode: 'onEnd'`, the sizes only change on release, so the handle follows the pointer until then.
function getResizerStyles(header: Header<TableFeatures, T, unknown>) {
  const deltaOffset = tableApi.atoms.columnResizing.get().deltaOffset
  if (tableApi.options.columnResizeMode !== 'onEnd' || !header.column.getIsResizing() || !deltaOffset) {
    return undefined
  }
  return { transform: `translateX(${dir.value === 'rtl' ? -deltaOffset : deltaOffset}px)` }
}

// The arrow keys resize the column in the text direction, and Enter resets it.
function onResizerKeydown(e: KeyboardEvent, header: Header<TableFeatures, T, unknown>) {
  const step = e.key === 'ArrowRight' ? 10 : e.key === 'ArrowLeft' ? -10 : 0
  if (e.key === 'Enter') {
    e.preventDefault()
    resetHeaderSize(header)
    return
  }
  if (!step) {
    return
  }
  e.preventDefault()
  const delta = dir.value === 'rtl' ? -step : step
  const leaves = header.getLeafHeaders()
  tableApi.setColumnSizing(sizing => ({
    ...sizing,
    ...Object.fromEntries(leaves.map(leaf => [leaf.column.id, Math.max(leaf.column.columnDef.minSize ?? 20, leaf.getSize() + delta / leaves.length)]))
  }))
}

// A group header resizes its leaves together, so its limits are theirs summed. TanStack's unbounded `maxSize` is left out.
function getHeaderSizeLimit(header: Header<TableFeatures, T, unknown>, key: 'minSize' | 'maxSize') {
  const limits = header.getLeafHeaders().map(leaf => leaf.column.columnDef[key] ?? (key === 'minSize' ? 20 : Number.MAX_SAFE_INTEGER))
  if (key === 'maxSize' && limits.some(limit => limit >= Number.MAX_SAFE_INTEGER)) {
    return undefined
  }
  return limits.reduce((sum, limit) => sum + limit, 0)
}

// The footer cells share `meta.attrs.th`, without its `id` so it stays on the header.
function getFooterAttrs(header: Header<TableFeatures, T, unknown>) {
  const { id: _id, ...attrs } = (resolveValue(header.column.columnDef.meta?.attrs?.th, header) ?? {}) as Record<string, unknown>
  return attrs
}

// The resize handle is labelled by its header, through the `id` set with `meta.attrs.th` when there is one.
function getHeaderId(header: Header<TableFeatures, T, unknown>) {
  const attrs = resolveValue(header.column.columnDef.meta?.attrs?.th, header) as Record<string, unknown> | undefined
  // `aria-labelledby` is a list of ids, so whitespace in the generated one is percent-encoded, `%` first to keep ids distinct.
  return (attrs?.id as string | undefined) ?? `${id}-${header.id.replace(/%/g, '%25').replace(/\s/g, encodeURIComponent)}`
}

// A group header resizes its leaves, so resetting it resets them.
function resetHeaderSize(header: Header<TableFeatures, T, unknown>) {
  const ids = header.getLeafHeaders().map(leaf => leaf.column.id)
  tableApi.setColumnSizing(sizing => Object.fromEntries(Object.entries(sizing).filter(([columnId]) => !ids.includes(columnId))))
}

// Like sorting, a resize handle is only rendered for columns that opt in with `enableResizing: true`.
function isColumnResizable(column: Column<TableFeatures, T, unknown>) {
  return column.columnDef.enableResizing === true && column.getCanResize()
}

function isResizable(header: Header<TableFeatures, T, unknown>) {
  return !header.isPlaceholder && isColumnResizable(header.column)
}

// Once a column can be resized, every header and the table take their TanStack size.
const hasResizableColumns = computed(() => tableApi.getAllLeafColumns().some(isColumnResizable))

// A group header reports the side of any pinned leaf, so it is pinned only when all its leaves are, at the offset of its outer leaf.
function getHeaderPinned(header: Header<TableFeatures, T, unknown>) {
  const pins = header.getLeafHeaders().map(leaf => leaf.column.getIsPinned())
  return pins.every(pin => pin === pins[0]) ? pins[0] : false
}

function getHeaderPinStyles(header: Header<TableFeatures, T, unknown>): Record<string, string> {
  const pinned = getHeaderPinned(header)
  const leaves = header.getLeafHeaders()
  if (pinned === 'start') {
    return { insetInlineStart: `${leaves[0]!.column.getStart('start')}px` }
  }
  if (pinned === 'end') {
    return { insetInlineEnd: `${leaves[leaves.length - 1]!.column.getAfter('end')}px` }
  }
  return {}
}

function getHeaderStyles(header: Header<TableFeatures, T, unknown>) {
  const styles = getHeaderPinStyles(header)
  // A `size` is applied as soon as a column sets one, so pinned offsets match the rendered widths.
  if (hasResizableColumns.value || hasSize in header.column.columnDef) {
    styles.width = `${header.getSize()}px`
  }
  return styles
}

function resolveValue<T, A = undefined>(prop: T | ((arg: A) => T), arg?: A): T | undefined {
  if (typeof prop === 'function') {
    // @ts-expect-error: TS can't know if prop is a function here
    return prop(arg)
  }
  return prop
}

function getColumnStyles(column: Column<TableFeatures, T, unknown>): Record<string, string> {
  const styles: Record<string, string> = {}

  const pinned = column.getIsPinned()
  if (pinned === 'start') {
    styles.insetInlineStart = `${column.getStart('start')}px`
  } else if (pinned === 'end') {
    styles.insetInlineEnd = `${column.getAfter('end')}px`
  }

  return styles
}

// `getCanSort()` is true for every accessor column, so it cannot tell a column that offers sort UI
// from a plain one, and an explicit `enableSorting: true` can still come from `defaultColumn` or be
// overridden by `options`. A header is sortable only when both agree.
function isSortable(column: Column<TableFeatures, T, unknown>) {
  return column.columnDef.enableSorting === true && column.getCanSort()
}

function getAriaSort(header: Header<TableFeatures, T, unknown>): AriaAttributes['aria-sort'] {
  if (header.isPlaceholder || !isSortable(header.column)) {
    return undefined
  }

  const sorted = header.column.getIsSorted()
  if (!sorted) {
    return 'none'
  }

  // `aria-sort` is a single-column pattern, so the direction goes to the first sort key that has a
  // header on screen. Keys for an unknown id, a hidden column or a column with no sort UI are
  // skipped, otherwise every header would report `none` while the rows are sorted.
  const sortableIds = new Set(tableApi.getVisibleLeafColumns()
    .filter(isSortable)
    .map(column => column.id))
  const primary = tableApi.atoms.sorting.get().find(({ id }) => sortableIds.has(id))

  if (primary?.id !== header.column.id) {
    return 'none'
  }

  return sorted === 'asc' ? 'ascending' : 'descending'
}

watch(() => props.data, (value, oldValue) => {
  data.value = props.data ? [...props.data] : []
  // `autoResetCellSelection` is off so inline edits keep the selection, but new data still clears it.
  if (hasCellSelection && value !== oldValue && (tableApi.options.autoResetAll ?? props.options?.autoResetCellSelection ?? true)) {
    tableApi.resetCellSelection()
  }
}, props.watchOptions)

defineExpose({
  get $el() {
    return rootRef.value?.$el as HTMLElement
  },
  tableRef,
  tableApi
})
</script>

<template>
  <DefineRowTemplate v-slot="{ row, index }">
    <tr
      :ref="measureRowRef"
      :[indexAttribute]="index"
      :data-selected="row.getIsSelected()"
      :data-selectable="isRowSelectable(row)"
      :data-expanded="row.getIsExpanded()"
      :data-pinned="row.getIsPinned() || undefined"
      :tabindex="props.onSelect && row.getCanSelect() ? 0 : undefined"
      data-slot="table-tr"
      :class="ui.tr({
        class: [
          props.ui?.tr,
          resolveValue(tableApi.options.meta?.class?.tr, row)
        ]
      })"
      :style="resolveValue(tableApi.options.meta?.style?.tr, row)"
      v-bind="resolveValue(tableApi.options.meta?.attrs?.tr, row)"
      @click="onRowSelect($event, row)"
      @keydown.self.exact.enter.space="onRowSelect($event, row)"
      @pointerenter="onRowHover($event, row)"
      @pointerleave="onRowHover($event, null)"
      @contextmenu="onRowContextmenu($event, row)"
    >
      <template v-for="cell in row.getVisibleCells()" :key="cell.id">
        <td
          v-if="!isCellCovered(cell)"
          :data-pinned="cell.column.getIsPinned()"
          :data-selected="hasCellSelection ? cell.getIsSelected() : undefined"
          :tabindex="isCellSelectionEnabled ? getCellTabIndex(cell) : undefined"
          :aria-selected="isCellSelectionEnabled ? cell.getIsSelected() : undefined"
          :colspan="hasCellSpanning ? getCellSpan(cell.getColSpan()) : undefined"
          :rowspan="hasRowSpanning ? getCellSpan(cell.getRowSpan()) : undefined"
          data-slot="table-td"
          :class="ui.td({
            class: [
              props.ui?.td,
              resolveValue(cell.column.columnDef.meta?.class?.td, cell)
            ],
            pinned: !!cell.column.getIsPinned()
          })"
          :style="[
            getColumnStyles(cell.column),
            resolveValue(cell.column.columnDef.meta?.style?.td, cell)
          ]"
          v-bind="resolveValue(cell.column.columnDef.meta?.attrs?.td, cell)"
          v-on="getCellSelectionListeners(cell)"
        >
          <slot :name="`${cell.column.id}-cell`" v-bind="cell.getContext()">
            <FlexRender :cell="cell" />
          </slot>
        </td>
      </template>
    </tr>

    <tr
      v-if="row.getIsExpanded() && !!slots.expanded"
      data-slot="table-tr"
      :class="ui.tr({ class: [props.ui?.tr] })"
      @vue:mounted="onExpandedRowMounted"
      @vue:unmounted="onExpandedRowUnmounted"
    >
      <td :colspan="row.getVisibleCells().length" data-slot="table-td" :class="ui.td({ class: [props.ui?.td] })">
        <slot name="expanded" :row="row" />
      </td>
    </tr>
  </DefineRowTemplate>

  <DefineTableTemplate>
    <table
      ref="tableRef"
      :aria-busy="props.loading ? 'true' : undefined"
      data-slot="table-base"
      :role="isCellSelectionEnabled ? 'grid' : undefined"
      :aria-multiselectable="isCellSelectionEnabled && tableApi.options.enableMultiCellRangeSelection !== false ? true : undefined"
      :class="ui.base({ class: [props.ui?.base] })"
      :style="hasResizableColumns ? { width: `${tableApi.getTotalSize()}px` } : undefined"
    >
      <caption v-if="props.caption || !!slots.caption" data-slot="table-caption" :class="ui.caption({ class: [props.ui?.caption] })">
        <slot name="caption">
          {{ props.caption }}
        </slot>
      </caption>

      <thead data-slot="table-thead" :class="ui.thead({ class: [props.ui?.thead] })">
        <tr v-for="headerGroup in headerGroups" :key="headerGroup.id" data-slot="table-tr" :class="ui.tr({ class: [props.ui?.tr] })">
          <th
            v-for="{ header, rowSpan } in headerGroup.headers"
            :id="isResizable(header) ? getHeaderId(header) : undefined"
            :key="header.id"
            :data-pinned="getHeaderPinned(header)"
            :scope="header.colSpan > 1 ? 'colgroup' : 'col'"
            :colspan="header.colSpan > 1 ? header.colSpan : undefined"
            :rowspan="rowSpan > 1 ? rowSpan : undefined"
            :aria-sort="getAriaSort(header)"
            data-slot="table-th"
            :class="ui.th({
              class: [
                props.ui?.th,
                resolveValue(header.column.columnDef.meta?.class?.th, header)
              ],
              pinned: !!getHeaderPinned(header)
            })"
            :style="[
              getHeaderStyles(header),
              resolveValue(header.column.columnDef.meta?.style?.th, header)
            ]"
            v-bind="resolveValue(header.column.columnDef.meta?.attrs?.th, header)"
          >
            <slot :name="`${header.id}-header`" v-bind="header.getContext()">
              <FlexRender v-if="!header.isPlaceholder && header.column.columnDef.header !== ''" :render="header.column.columnDef.header" :props="header.getContext()" />
            </slot>

            <div
              v-if="isResizable(header)"
              role="separator"
              aria-orientation="vertical"
              tabindex="0"
              :aria-labelledby="getHeaderId(header)"
              :aria-valuenow="header.getSize()"
              :aria-valuemin="getHeaderSizeLimit(header, 'minSize')"
              :aria-valuemax="getHeaderSizeLimit(header, 'maxSize')"
              :data-resizing="header.column.getIsResizing()"
              data-slot="table-resizer"
              :class="ui.resizer({ class: props.ui?.resizer })"
              :style="getResizerStyles(header)"
              @mousedown="header.getResizeHandler()($event)"
              @touchstart.passive="header.getResizeHandler()($event)"
              @dblclick="resetHeaderSize(header)"
              @keydown="onResizerKeydown($event, header)"
            />
          </th>
        </tr>

        <tr data-slot="table-separator" :class="ui.separator({ class: [props.ui?.separator] })" />
      </thead>

      <tbody data-slot="table-tbody" :class="ui.tbody({ class: [props.ui?.tbody] })">
        <slot name="body-top" />

        <template v-if="rows.length || topRows.length || bottomRows.length">
          <ReuseRowTemplate v-for="row in topRows" :key="row.id" :row="row" />

          <template v-if="virtualizer">
            <tr v-if="virtualPaddingTop > 0" :style="{ height: `${virtualPaddingTop}px` }" aria-hidden="true">
              <td :colspan="tableApi.getVisibleLeafColumns().length" />
            </tr>
            <template v-for="virtualRow in virtualItems" :key="centerRows[virtualRow.index]?.id ?? `virtual-${virtualRow.index}`">
              <ReuseRowTemplate
                v-if="centerRows[virtualRow.index]"
                :row="centerRows[virtualRow.index]!"
                :index="virtualRow.index"
              />
            </template>
            <tr v-if="virtualPaddingBottom > 0" :style="{ height: `${virtualPaddingBottom}px` }" aria-hidden="true">
              <td :colspan="tableApi.getVisibleLeafColumns().length" />
            </tr>
          </template>

          <template v-else>
            <ReuseRowTemplate v-for="row in centerRows" :key="row.id" :row="row" />
          </template>

          <ReuseRowTemplate v-for="row in bottomRows" :key="row.id" :row="row" />
        </template>

        <tr v-else-if="props.loading">
          <td :colspan="tableApi.getVisibleLeafColumns().length" data-slot="table-loading" :class="ui.loading({ class: props.ui?.loading })">
            <slot name="loading" />
          </td>
        </tr>

        <tr v-else>
          <td :colspan="tableApi.getVisibleLeafColumns().length" data-slot="table-empty" :class="ui.empty({ class: props.ui?.empty })">
            <slot name="empty">
              {{ props.empty || t('table.noData') }}
            </slot>
          </td>
        </tr>

        <slot name="body-bottom" />
      </tbody>

      <tfoot
        v-if="hasFooter"
        data-slot="table-tfoot"
        :class="ui.tfoot({ class: [props.ui?.tfoot] })"
      >
        <tr data-slot="table-separator" :class="ui.separator({ class: [props.ui?.separator] })" />

        <tr v-for="footerGroup in footerGroups" :key="footerGroup.id" data-slot="table-tr" :class="ui.tr({ class: [props.ui?.tr] })">
          <th
            v-for="{ header, rowSpan } in footerGroup.headers"
            :key="header.id"
            :data-pinned="getHeaderPinned(header)"
            :scope="header.colSpan > 1 ? 'colgroup' : 'col'"
            :colspan="header.colSpan > 1 ? header.colSpan : undefined"
            :rowspan="rowSpan > 1 ? rowSpan : undefined"
            data-slot="table-th"
            :class="ui.th({
              class: [
                props.ui?.th,
                resolveValue(header.column.columnDef.meta?.class?.th, header)
              ],
              pinned: !!getHeaderPinned(header)
            })"
            :style="[
              getHeaderPinStyles(header),
              resolveValue(header.column.columnDef.meta?.style?.th, header)
            ]"
            v-bind="getFooterAttrs(header)"
          >
            <slot :name="`${header.id}-footer`" v-bind="header.getContext()">
              <FlexRender v-if="!header.isPlaceholder && header.column.columnDef.footer !== ''" :render="header.column.columnDef.footer" :props="header.getContext()" />
            </slot>
          </th>
        </tr>
      </tfoot>
    </table>
  </DefineTableTemplate>

  <Primitive ref="rootRef" :as="props.as" data-slot="table" v-bind="$attrs" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <ReuseTableTemplate />
  </Primitive>
</template>
