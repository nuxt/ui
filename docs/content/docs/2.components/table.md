---
description: A responsive table element to display data in rows and columns.
category: data
keywords:
  - data table
  - datagrid
  - data grid
links:
  - label: TanStack Table
    avatar:
      src: https://github.com/tanstack.png
      loading: lazy
    to: https://tanstack.com/table/v9
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Table.vue
---

## Usage

The Table component is built on top of [TanStack Table v9](https://tanstack.com/table/v9) and is powered by the [useTable](https://tanstack.com/table/v9/docs/framework/vue/reference/functions/useTable) composable to provide a flexible and fully type-safe API.

It renders your data as rows and columns and supports sorting, filtering, pagination, row and cell selection, expansion, grouping, pinning, resizing and virtualization, so you can build everything from a simple data table to a fully featured data grid.

TanStack Table is an optional peer dependency. Install it first, with `@tanstack/table-core` that the Table types import:

::code-group{sync="pm"}

```bash [pnpm]
pnpm add @tanstack/vue-table @tanstack/table-core
```

```bash [yarn]
yarn add @tanstack/vue-table @tanstack/table-core
```

```bash [npm]
npm install @tanstack/vue-table @tanstack/table-core
```

```bash [bun]
bun add @tanstack/vue-table @tanstack/table-core
```

::

::component-example
---
source: false
name: 'table-example'
class: '!p-0'
---
::

::callout{icon="i-simple-icons-github" to="https://github.com/nuxt/ui/tree/v5/docs/app/components/content/examples/table/TableExample.vue" aria-label="View source code"}
This example demonstrates the most common use case of the `Table` component. Check out the source code on GitHub.
::

### Data

Use the `data` prop as an array of objects, the columns will be generated based on the keys of the objects.

::component-code
---
prettier: true
collapse: true
class: '!p-0'
ignore:
  - data
  - class
external:
  - data
props:
  data:
    - id: '4600'
      date: '2024-03-11T15:30:00'
      status: 'paid'
      email: 'james.anderson@example.com'
      amount: 594
    - id: '4599'
      date: '2024-03-11T10:10:00'
      status: 'failed'
      email: 'mia.white@example.com'
      amount: 276
    - id: '4598'
      date: '2024-03-11T08:50:00'
      status: 'refunded'
      email: 'william.brown@example.com'
      amount: 315
    - id: '4597'
      date: '2024-03-10T19:45:00'
      status: 'paid'
      email: 'emma.davis@example.com'
      amount: 529
    - id: '4596'
      date: '2024-03-10T15:55:00'
      status: 'paid'
      email: 'ethan.harris@example.com'
      amount: 639
  class: 'flex-1'
---
::

### Columns

Use the `columns` prop as an array of [ColumnDef](https://tanstack.com/table/v9/docs/framework/vue/guide/column-defs) objects with properties like:

- `accessorKey`: [The key of the row object to use when extracting the value for the column.]{class="text-muted"}
- `header`: [The header to display for the column. If a string is passed, it can be used as a default for the column ID. If a function is passed, it will be passed a props object for the header and should return the rendered header value (the exact type depends on the adapter being used).]{class="text-muted"}
- [`footer`](#with-column-footer): [The footer to display for the column. Works exactly like header, but is displayed under the table.]{class="text-muted"}
- `cell`: [The cell to display each row for the column. If a function is passed, it will be passed a props object for the cell and should return the rendered cell value (the exact type depends on the adapter being used).]{class="text-muted"}
- `meta`: [Extra properties for the column.]{class="text-muted"}
  - `class`:
    - `td`: [The classes to apply to the `td` element.]{class="text-muted"}
    - `th`: [The classes to apply to the `th` element.]{class="text-muted"}
  - `style`:
    - `td`: [The style to apply to the `td` element.]{class="text-muted"}
    - `th`: [The style to apply to the `th` element.]{class="text-muted"}
  - `attrs`:
    - `td`: [The attributes to apply to the `td` element.]{class="text-muted"}
    - `th`: [The attributes to apply to the `th` element.]{class="text-muted"}

To render components or other HTML elements, you need to use the Vue [`h` function](https://vuejs.org/api/render-function.html#h) inside the `header` and `cell` props. This is different from other components that use slots but allows for more flexibility.

::tip{to="#with-slots" aria-label="Table columns with slots"}
You can also use slots to customize the header and data cells of the table.
::

::component-example
---
prettier: true
collapse: true
class: '!p-0'
name: 'table-columns-example'
highlights:
  - 53
  - 108
---
::

::note
When rendering components with `h`, you can either use the `resolveComponent` function or import from `#components`.
::

::tip
TanStack Table's `createColumnHelper<TableFeatures, Payment>()` builds the same columns with the value type of each `accessor` inferred, so `getValue()` in its `cell` is typed. `TableFeatures` is exported from `@nuxt/ui`.
::

### Meta

Use the `meta` prop as an object ([TableMeta](https://tanstack.com/table/v9/docs/reference/index/interfaces/TableMeta)) to pass properties like:

- `class`:
  - `tr`: [The classes to apply to the `tr` element.]{class="text-muted"}
- `style`:
  - `tr`: [The style to apply to the `tr` element.]{class="text-muted"}
- `attrs`:
  - `tr`: [The attributes to apply to the `tr` element, like `data-*` or `tabindex`.]{class="text-muted"}

::component-example
---
prettier: true
collapse: true
name: 'table-meta-example'
class: '!p-0'
highlights:
  - 128
  - 140
---
::

### Features

The table registers the TanStack Table features it renders: sorting, column and global filtering, expanding, row selection, column visibility, column pinning, sizing and resizing, and row pinning, along with their row models and the built-in sorting, filtering and aggregation functions `auto` picks.

Use the `features` prop to register other [features](https://tanstack.com/table/v9/docs/guide/features) like [pagination](#with-pagination), [grouping](#with-grouped-rows), [cell selection](#with-cell-selection), [cell spanning](#with-cell-spanning), [faceting](#with-column-faceting) or [column ordering](#with-column-ordering), along with the row models some of them need. It is read once when the table is created, so declare it in your script.

```vue
<script setup lang="ts">
import { createPaginatedRowModel, rowPaginationFeature } from '@tanstack/vue-table'

const features = { rowPaginationFeature, paginatedRowModel: createPaginatedRowModel() }
</script>

<template>
  <UTable :data="data" :columns="columns" :features="features" />
</template>
```

A column takes a custom sorting or filtering function in its `sortFn` or `filterFn`:

```ts
const columns: TableColumn<Payment>[] = [{
  accessorKey: 'email',
  sortFn: (rowA, rowB, columnId) => String(rowA.getValue(columnId)).length - String(rowB.getValue(columnId)).length
}]
```

Only the built-in functions `auto` picks are registered. Import the others from `@tanstack/vue-table`, like `filterFn_startsWith` or `aggregationFn_count`, and pass them to the column, or register them by name in the `sortFns`, `filterFns` or `aggregationFns` of the `features` prop.

::caution
The `tableApi` and column types include the APIs of every TanStack Table feature. Calling the API of a feature that isn't registered type-checks but fails at runtime.
::

### Options

Use the `options` prop to pass the [options](https://tanstack.com/table/v9/docs/reference/index/type-aliases/TableOptions) of the registered features, like `enableRowSelection`, `enableMultiSort`, `manualPagination` or `groupedColumnMode`. They stay reactive, so a server-side `rowCount` can follow your data.

```vue
<template>
  <UTable
    :data="data"
    :columns="columns"
    :options="{ enableMultiSort: true, enableRowRangeSelection: false }"
  />
</template>
```

::note
The core options like `get-row-id`, `get-sub-rows`, `default-column` or `initial-state` are props of their own.
::

### Loading

Use the `loading` prop to display a loading state, the `loading-color` prop to change its color and the `loading-animation` prop to change its animation.

::component-code
---
prettier: true
collapse: true
class: '!p-0'
ignore:
  - data
  - class
external:
  - data
props:
  loading: true
  loadingColor: primary
  loadingAnimation: carousel
  data:
    - id: '4600'
      date: '2024-03-11T15:30:00'
      status: 'paid'
      email: 'james.anderson@example.com'
      amount: 594
    - id: '4599'
      date: '2024-03-11T10:10:00'
      status: 'failed'
      email: 'mia.white@example.com'
      amount: 276
    - id: '4598'
      date: '2024-03-11T08:50:00'
      status: 'refunded'
      email: 'william.brown@example.com'
      amount: 315
    - id: '4597'
      date: '2024-03-10T19:45:00'
      status: 'paid'
      email: 'emma.davis@example.com'
      amount: 529
    - id: '4596'
      date: '2024-03-10T15:55:00'
      status: 'paid'
      email: 'ethan.harris@example.com'
      amount: 639
  class: 'flex-1'
---
::

::tip
The loading animation is automatically disabled when the user prefers reduced motion, the bar is displayed as a full width pulse instead.
::

When the table is loading and has no data, the empty state is hidden. Use the `#loading` slot to display content in its place.

### Sticky

Use the `sticky` prop to make the header or footer sticky.

::component-code
---
prettier: true
collapse: true
class: '!p-0'
ignore:
  - data
  - class
external:
  - data
items:
  sticky:
    - true
    - false
props:
  sticky: true
  data:
    - id: '4600'
      date: '2024-03-11T15:30:00'
      status: 'paid'
      email: 'james.anderson@example.com'
      amount: 594
    - id: '4599'
      date: '2024-03-11T10:10:00'
      status: 'failed'
      email: 'mia.white@example.com'
      amount: 276
    - id: '4598'
      date: '2024-03-11T08:50:00'
      status: 'refunded'
      email: 'william.brown@example.com'
      amount: 315
    - id: '4597'
      date: '2024-03-10T19:45:00'
      status: 'paid'
      email: 'emma.davis@example.com'
      amount: 529
    - id: '4596'
      date: '2024-03-10T15:55:00'
      status: 'paid'
      email: 'ethan.harris@example.com'
      amount: 639
    - id: '4595'
      date: '2024-03-10T15:55:00'
      status: 'paid'
      email: 'ethan.harris@example.com'
      amount: 639
    - id: '4594'
      date: '2024-03-10T15:55:00'
      status: 'paid'
      email: 'ethan.harris@example.com'
      amount: 639
  class: 'flex-1 max-h-[312px]'
---
::

## Examples

### With row actions

You can add a new column that renders a [Menu](/docs/components/menu) component inside the `cell` to render row actions.

::component-example
---
prettier: true
collapse: true
name: 'table-row-actions-example'
highlights:
  - 114
  - 140
class: '!p-0'
---
::

::tip{to="/docs/components/menu#with-triggers-outside-the-menu"}
On a long table, one Menu with a `controller` can serve every row: each row opens it with its own `payload`.
::

### With expandable rows

You can add a new column that renders a [Button](/docs/components/button) component inside the `cell` to toggle the expandable state of a row using the TanStack Table [Expanding APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/expanding).

::caution
You need to define the `#expanded` slot to render the expanded content which will receive the row as a parameter.
::

::component-example
---
prettier: true
collapse: true
name: 'table-row-expandable-example'
highlights:
  - 55
  - 72
class: '!p-0'
---
::

::tip
You can use the `expanded` prop to control the expandable state of the rows (can be bound with `v-model`).
::

::note
The expanded and selected states are keyed by row id, which is the row index by default. Set the `get-row-id` prop, like `:get-row-id="row => row.id"`, so they follow their rows when the data changes. TanStack Table also collapses every row when the data changes, set `autoResetExpanded: false` in the `options` prop to keep them open.
::

::tip
You could also add this action to the [`Menu`](/docs/components/menu) component inside the `actions` column.
::

### With grouped rows

You can group rows based on a given column value and show/hide sub rows via some button added to the cell using the TanStack Table [Grouping APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/grouping).

#### Important parts

* Add `grouping` prop with an array of column ids you want to group by.
* Add `features` prop with `columnGroupingFeature`, `rowAggregationFeature`, and `groupedRowModel: createGroupedRowModel()`, all imported from `@tanstack/vue-table`.
* Add `options` prop for the grouping options like `groupedColumnMode`. Set `autoResetExpanded: false` there to keep groups open when the data changes.
* Optionally add `initial-state` prop like `{ expanded: true }` to show the groups expanded.
* Expand rows via `row.toggleExpanded()` method on any cell of the row. Keep in mind, it also toggles `#expanded` slot.
* Use `aggregationFn` on column definition to define how to aggregate the rows.
* Use `aggregatedCell` on column definition to render the aggregated value on grouped rows. Without it, TanStack Table renders the formatted value.

::component-example
---
prettier: true
collapse: true
name: 'table-grouped-rows-example'
highlights:
  - 168
  - 181
class: '!p-0'
---
::

### With row pinning :badge{label="4.6+" class="align-text-top"}

You can add a column that renders a [Button](/docs/components/button) component inside the `cell` to toggle the pinning state of a row using the TanStack Table [Row Pinning APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/row-pinning). Pinned rows will stay at the top or bottom of the table regardless of sorting or filtering.

::component-example
---
prettier: true
collapse: true
name: 'table-row-pinning-example'
overflowHidden: true
class: '!p-0'
highlights:
  - 91
  - 107
---
::

::tip
You can use the `row-pinning` prop to control the pinning state of the rows (can be bound with `v-model`).
::

### With row selection

You can add a new column that renders a [Checkbox](/docs/components/checkbox) component inside the `header` and `cell` to select rows using the TanStack Table [Row Selection APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/row-selection).

::component-example
---
prettier: true
collapse: true
name: 'table-row-selection-example'
highlights:
  - 56
  - 80
class: '!p-0'
---
::

::tip
You can use the `row-selection` prop to control the selection state of the rows (can be bound with `v-model`).
::

::note
The cell checkboxes call `row.getToggleSelectedHandler()` on click, so shift-clicking a checkbox selects every row from the previously clicked one. Disable it with `:options="{ enableRowRangeSelection: false }"`.
::

### With row select event

You can add a `@select` listener to make rows clickable with or without a checkbox column.

::note
The handler function receives the `Event` and `TableRow` instance as the first and second arguments respectively.
::

::component-example
---
prettier: true
collapse: true
name: 'table-row-select-event-example'
highlights:
  - 131
  - 134
class: '!p-0'
---
::

::tip
You can use this to navigate to a page, open a modal or even to select the row manually.
::

::note
Clickable rows get `tabindex="0"` to be reachable with the keyboard. In a long table, you can take them out of the tab order with `:meta="{ attrs: { tr: { tabindex: -1 } } }"`. When `enableRowSelection` is `false` or a function in the `options` prop, the rows it rejects don't emit `select` and aren't styled as clickable.
::

### With row context menu event

You can add a `@contextmenu` listener to make rows right clickable and put the Table in the `#context` slot of a [Menu](/docs/components/menu) component to display row actions for example.

::note
The handler function receives the `Event` and `TableRow` instance as the first and second arguments respectively.
::

::component-example
---
prettier: true
collapse: true
name: 'table-row-context-menu-event-example'
highlights:
  - 135
  - 175
class: '!p-0'
---
::

### With cell selection

You can select cells like in a spreadsheet with the TanStack Table [Cell Selection APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/cell-selection) by registering `cellSelectionFeature` through the `features` prop. Click or drag to select a range, shift-click to extend it and :kbd{value="mod"} click to add another one. The arrow keys move the selection and extend it with :kbd{value="shift"}, :kbd{value="mod"} :kbd{value="A"} selects every cell and :kbd{value="escape"} collapses the selection.

::component-example
---
prettier: true
collapse: true
name: 'table-cell-selection-example'
class: '!p-0'
highlights:
  - 90
---
::

::tip
You can use the `cell-selection` prop to control the selected ranges (can be bound with `v-model`).
::

### With row hover event

You can add a `@hover` listener to make rows hoverable and use a [Popover](/docs/components/popover) or a [Tooltip](/docs/components/tooltip) component to display row details for example.

::note
The handler function receives the `Event` and `TableRow` instance as the first and second arguments respectively.
::

::component-example
---
prettier: true
collapse: true
name: 'table-row-hover-event-example'
highlights:
  - 131
  - 154
class: '!p-0'
---
::

::note
This example is similar as the Popover [with following cursor example](/docs/components/popover#with-following-cursor) and uses a [`refDebounced`](https://vueuse.org/shared/refDebounced/#refdebounced) to prevent the Popover from opening and closing too quickly when moving the cursor from one row to another.
::

### With column footer

You can add a `footer` property to the column definition to render a footer for the column.

::component-example
---
prettier: true
collapse: true
name: 'table-column-footer-example'
highlights:
  - 100
  - 112
class: '!p-0'
---
::

### With cell spanning

You can merge cells with the TanStack Table [Cell Spanning APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/cell-spanning) by registering `cellSpanningFeature` through the `features` prop. Use `spanRows` on a column definition to merge consecutive cells with the same value, and `spanColumns` to make a cell span the columns after it, like the total row of this example.

::component-example
---
prettier: true
collapse: true
name: 'table-cell-spanning-example'
class: '!p-0'
highlights:
  - 44
  - 46
---
::

### With column sorting

You can update a column `header` to render a [Button](/docs/components/button) component inside the `header` to toggle the sorting state using the TanStack Table [Sorting APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/sorting).

Set `enableSorting: true` on those columns as well. This puts `aria-sort` on the `<th>` so screen readers can read the current sort state of the column: `none`, `ascending` or `descending`. The `Button` stays the control that changes it.

::component-example
---
prettier: true
collapse: true
name: 'table-column-sorting-example'
highlights:
  - 90
  - 106
class: '!p-0'
---
::

::tip
You can use the `sorting` prop to control the sorting state of the columns (can be bound with `v-model`).
::

You can also create a reusable component to make any column header sortable.

::component-example
---
prettier: true
collapse: true
name: 'table-column-sorting-reusable-example'
highlights:
  - 118
  - 170
class: '!p-0'
---
::

::note
In this example, we use a function to define the column header but you can also create an actual component.
::

### With column pinning

You can update a column `header` to render a [Button](/docs/components/button) component inside the `header` to toggle the pinning state using the TanStack Table [Column Pinning APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/column-pinning).

::note
A pinned column will become sticky on the `start` or `end` side of the table, which follows the text direction. When using column pinning, you should define explicit `size` values for your columns. A column that sets a `size` renders at that width, so the offsets of multiple pinned columns line up.
::

::component-example
---
prettier: true
collapse: true
overflowHidden: true
name: 'table-column-pinning-example'
highlights:
  - 117
  - 139
class: '!p-0 overflow-clip'
---
::

::tip
You can use the `column-pinning` prop to control the pinning state of the columns (can be bound with `v-model`).
::

### With column resizing

You can set `enableResizing: true` on a column definition, or on every column with the `default-column` prop, to render a handle that resizes the column using the TanStack Table [Column Sizing APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/column-sizing). The headers and the table then take their sizes, so use `table-fixed` on the `base` slot to let columns shrink below their content.

::component-example
---
prettier: true
collapse: true
name: 'table-column-resizing-example'
class: '!p-0'
highlights:
  - 94
  - 95
---
::

::tip
You can use the `column-sizing` prop to control the sizes of the columns (can be bound with `v-model`). Double-click a handle to reset its column.
::

### With column visibility

You can use a [Menu](/docs/components/menu) component to toggle the visibility of the columns using the TanStack Table [Column Visibility APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/column-visibility).

::component-example
---
prettier: true
collapse: true
name: 'table-column-visibility-example'
highlights:
  - 121
  - 146
class: '!p-0'
---
::

::tip
You can use the `column-visibility` prop to control the visibility state of the columns (can be bound with `v-model`).
::

### With column ordering

You can reorder the columns using the TanStack Table [Column Ordering APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/column-ordering) by registering `columnOrderingFeature` through the `features` prop. In this example, the buttons in each header move the column in the `column-order` array.

::component-example
---
prettier: true
collapse: true
name: 'table-column-ordering-example'
class: '!p-0'
highlights:
  - 99
---
::

::tip
You can use the `column-order` prop to control the order of the columns (can be bound with `v-model`).
::

### With column filters

You can use an [Input](/docs/components/input) component to filter per column the rows using the TanStack Table [Column Filtering APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/column-filtering).

::component-example
---
prettier: true
collapse: true
name: 'table-column-filters-example'
highlights:
  - 123
  - 128
class: '!p-0'
---
::

::tip
You can use the `column-filters` prop to control the filters state of the columns (can be bound with `v-model`).
::

### With global filter

You can use an [Input](/docs/components/input) component to filter the rows using the TanStack Table [Global Filtering APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/global-filtering).

::component-example
---
prettier: true
collapse: true
name: 'table-global-filter-example'
class: '!p-0'
highlights:
  - 116
---
::

::tip
You can use the `global-filter` prop to control the global filter state (can be bound with `v-model`).
::

### With column faceting

You can list the values of a column and how many rows have each using the TanStack Table [Column Faceting APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/column-faceting). Register `columnFacetingFeature` with `createFacetedRowModel()` and `createFacetedUniqueValues()` through the `features` prop, then read `column.getFacetedUniqueValues()`. Add `createFacetedMinMaxValues()` for the range of a numeric column.

::component-example
---
prettier: true
collapse: true
name: 'table-column-faceting-example'
class: '!p-0'
highlights:
  - 105
  - 109
---
::

### With pagination

You can use a [Pagination](/docs/components/pagination) component to control the pagination state using the TanStack Table [Pagination APIs](https://tanstack.com/table/v9/docs/framework/vue/guide/pagination).

Pagination is not registered by default. In this example, we use client-side pagination so we register `rowPaginationFeature` and `createPaginatedRowModel()`{lang="ts-type"} through the `features` prop. For server-side pagination, register `rowPaginationFeature` alone and set `manualPagination` in the `options` prop.

::component-example
---
prettier: true
collapse: true
name: 'table-pagination-example'
class: '!p-0'
highlights:
  - 204
  - 209
---
::

::tip
You can use the `pagination` prop to control the pagination state (can be bound with `v-model`).
::

### With fetched data

You can fetch data from an API and use them in the Table.

::component-example
---
prettier: true
collapse: true
name: 'table-fetch-example'
highlights:
  - 15
  - 26
class: '!p-0'
---
::

::note
This example uses `useLazyFetch` with `server: false` to fetch data on the client without blocking the initial render. The loading state checks for both `pending` and `idle` status to display a loading indicator before and during the fetch.
::

### With infinite scroll

If you use server-side pagination, you can use the [`useInfiniteScroll`](https://vueuse.org/core/useInfiniteScroll/#useinfinitescroll) composable to load more data as the user scrolls.

::component-example
---
prettier: true
collapse: true
highlights:
  - 68
  - 81
overflowHidden: true
name: 'table-infinite-scroll-example'
class: '!p-0'
---
::

::note
This example uses `useLazyFetch` with `server: false` to fetch data on the client without blocking the initial render. The loading state checks for both `pending` and `idle` status to display a loading indicator before and during the fetch. Additional pages are loaded as the user scrolls.
::

### With drag and drop

You can use the [`useSortable`](https://vueuse.org/integrations/useSortable/) composable from [`@vueuse/integrations`](https://vueuse.org/integrations/README.html) to enable drag and drop functionality on the Table. This integration wraps [Sortable.js](https://sortablejs.github.io/Sortable/) to provide a seamless drag and drop experience.

::note
Since the table ref doesn't expose the tbody element, add a unique class to it via the `:ui` prop to target it with `useSortable` (e.g. `:ui="{ tbody: 'my-table-tbody' }"`).
::

::component-example
---
prettier: true
collapse: true
highlights:
  - 81
  - 83
name: 'table-drag-and-drop-example'
class: '!p-0'
---
::

### With virtualization :badge{label="4.1+" class="align-text-top"}

Use the `virtualize` prop to enable virtualization for large datasets as a boolean or an object with options like `{ estimate: () => 65, overscan: 12 }`. Rows are windowed by UI SDK's [`createVirtualizer`](https://ui-sdk.dev/docs/core/behaviors/create-virtualizer), which measures the table as it renders, scrolls and resizes. The `sticky` prop works in combination with `virtualize` to keep the header or footer visible while scrolling through large datasets.

::warning
[Cell spanning](#with-cell-spanning) only applies `spanColumns` when virtualization is enabled, `spanRows` is ignored.
::

::component-example
---
prettier: true
collapse: true
overflowHidden: true
name: 'table-virtualize-example'
class: '!p-0'
---
::

::note
A height constraint is required on the table for virtualization to work properly (e.g. `class="h-[400px]"`).
::

::tip
Rows are measured as they render, so `estimate` only needs to be a close guess. Its index is the position of the row among the rows shown, sorted and filtered and without the pinned ones, not in `data`. An expanded row gets the index of its row. Rows can have variable heights, and an expanded row is measured as a row of its own.
::

### With external scroll element :badge{label="4.10+" class="align-text-top"}

Pass a `getScrollElement` function in the `virtualize` prop to virtualize against an ancestor scroll container instead of the table's own root. Set `scrollMargin` to the table's offset from the scroll element's start (e.g. the height of the content above it), so a header and the table body share a single scrollbar.

::component-example
---
prettier: true
collapse: true
overflowHidden: true
name: 'table-external-scroll-example'
class: '!p-0'
---
::

::note
In this mode the table root's `overflow` is `visible` and the external container owns scrolling on both axes, so give it `overflow-auto` (not just `overflow-y-auto`) to keep wide tables horizontally scrollable. A `sticky` header then anchors to that container.
::

### With tree data

You can use the `get-sub-rows` prop to display hierarchical (tree) data in the table.
For example, if your data objects have a `children` array, set `:get-sub-rows="row => row.children"` to enable expandable rows.

::component-example
---
prettier: true
collapse: true
name: 'table-tree-data-example'
class: '!p-0'
highlights:
  - 177
  - 180
---
::

### With slots

You can use slots to customize the header and data cells of the table.

Use the `#<column>-header` slot to customize the header of a column. You will have access to the `column`, `header` and `table` properties in the slot scope.

Use the `#<column>-cell` slot to customize the cell of a column. You will have access to the `cell`, `column`, `getValue`, `renderValue`, `row`, and `table` properties in the slot scope.

::component-example
---
prettier: true
collapse: true
name: 'table-slots-example'
class: '!p-0'
---
::

## Parts

The Table renders its rows and columns with TanStack Table. To build a static table, or one around your own TanStack table, import its parts from `@nuxt/ui/table`. Each one comes with the classes of the Table theme.

::component-example
---
collapse: true
name: 'table-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Table`{lang="ts-type"} | A `div`, the scrolling container. Takes `sticky`, `loading`, `loadingColor`, `loadingAnimation`, `externalScroll`, `ui` and `class`. |
| `TableBase`{lang="ts-type"} | A `table`. |
| `TableCaption`{lang="ts-type"} | A `caption`. |
| `TableThead`{lang="ts-type"} | A `thead`. |
| `TableTbody`{lang="ts-type"} | A `tbody`. |
| `TableTfoot`{lang="ts-type"} | A `tfoot`. |
| `TableTr`{lang="ts-type"} | A `tr`. |
| `TableTh`{lang="ts-type"} | A `th`. Takes `pinned`. |
| `TableTd`{lang="ts-type"} | A `td`. Takes `pinned`. |
| `TableEmpty`{lang="ts-type"} | A `td`, for a row with no data. |
| `TableLoading`{lang="ts-type"} | A `td`, for a row while loading. |

## API

### Props

:component-props

::callout{icon="i-simple-icons-mdnwebdocs" to="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table#attributes" target="_blank"}
This component also supports all native `<table>` HTML attributes.
::

### Slots

:component-slots

### Expose

You can access the typed component instance using [`useTemplateRef`](https://vuejs.org/api/composition-api-helpers.html#usetemplateref).

```vue
<script setup lang="ts">
const table = useTemplateRef('table')
</script>

<template>
  <UTable ref="table" />
</template>
```

This will give you access to the following:

| Name | Type |
| ---- | ---- |
| `tableRef`{lang="ts-type"} | `Ref<HTMLTableElement \| null>`{lang="ts-type"} |
| `tableApi`{lang="ts-type"} | [`Table`{lang="ts-type"}](https://tanstack.com/table/v9/docs/reference/index/type-aliases/Table) |

::note
`tableApi` is the TanStack Table instance, so its API follows TanStack Table's versioning, not Nuxt UI's.
::

## Theme

:component-theme

## Changelog

:component-changelog
