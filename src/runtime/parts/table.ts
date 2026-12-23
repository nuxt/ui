import theme from '../theme/table'
import { styledParts } from '../utils/parts'
import type { StyledParts } from '../utils/parts'

type Parts = StyledParts<typeof theme, 'table', {}, {
  root: 'div'
  base: 'table'
  caption: 'caption'
  thead: 'thead'
  tbody: 'tbody'
  tfoot: 'tfoot'
  tr: 'tr'
  th: 'th'
  td: 'td'
  empty: 'td'
  loading: 'td'
}>

const parts: Parts = styledParts('table', theme, {}, {
  root: 'div',
  base: 'table',
  caption: 'caption',
  thead: 'thead',
  tbody: 'tbody',
  tfoot: 'tfoot',
  tr: 'tr',
  th: 'th',
  td: 'td',
  empty: 'td',
  loading: 'td'
})

/**
 * The parts of Table with the classes of its theme, to build a table without TanStack, or around your own TanStack table.
 * `Table` is the scrolling container and takes the variants (`sticky`, `loading`, `loadingColor`, `loadingAnimation`, `externalScroll`), `ui` and `class`.
 * `TableBase` is the `table` element. `TableTh` and `TableTd` take `pinned`.
 */
export const Table: Parts['root'] = parts.root
export const TableBase: Parts['base'] = parts.base
export const TableCaption: Parts['caption'] = parts.caption
export const TableThead: Parts['thead'] = parts.thead
export const TableTbody: Parts['tbody'] = parts.tbody
export const TableTfoot: Parts['tfoot'] = parts.tfoot
export const TableTr: Parts['tr'] = parts.tr
export const TableTh: Parts['th'] = parts.th
export const TableTd: Parts['td'] = parts.td
export const TableEmpty: Parts['empty'] = parts.empty
export const TableLoading: Parts['loading'] = parts.loading

/** Gives the parts below the calling component the classes of the Table theme, for a component of your own around them. */
export const useTableParts: Parts['use'] = parts.use
