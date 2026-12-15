import type { Context } from '../ast'
import { expressions, report, walk } from '../ast'
import type { Migration } from '..'
import type { PropRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'tanstack-table-v9'

const OPTIONS = ['globalFilterOptions', 'columnFiltersOptions', 'columnPinningOptions', 'columnSizingOptions', 'visibilityOptions', 'sortingOptions', 'groupingOptions', 'expandedOptions', 'rowSelectionOptions', 'rowPinningOptions', 'paginationOptions', 'facetedOptions']

/** `column-sizing-info` becomes `column-resizing`. The rest of the Table changes are reported. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Table: {
      props: {
        columnSizingInfo: { to: 'columnResizing' },
        onStateChange: { report: 'removed, use `v-model`.' },
        columnPinning: { report: 'pinning uses `start` and `end`, not `left` and `right`.' },
        ...Object.fromEntries(OPTIONS.map(name => [name, { report: 'merged into `options`. Row model getters move to `features`.' } satisfies PropRule]))
      },
      events: { stateChange: { report: 'removed, use `v-model`.' } }
    }
  })

  for (const script of expressions(ctx)) {
    walk(script, (node) => {
      if (!/^(?:Optional)?CallExpression$/.test(node.type) || !/^(?:Optional)?MemberExpression$/.test(node.callee.type) || node.callee.computed) return
      const name = node.callee.property.name
      const first = node.arguments[0]
      if (name === 'getState' && !node.arguments.length && /tableApi/.test(ctx.code.slice(node.callee.object.start, node.callee.object.end))) {
        report(ctx, SECTION, node.start, '`tableApi.getState()` is removed, read `tableApi.atoms.<state>.get()` or `tableApi.store.state`')
      } else if (name === 'pin' && first?.type === 'StringLiteral' && ['left', 'right'].includes(first.value)) {
        report(ctx, SECTION, node.start, `Pinning uses \`start\` and \`end\`: \`pin('${first.value === 'left' ? 'start' : 'end'}')\``)
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
