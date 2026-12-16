import type { Context } from '../ast'
import { expressions, report, walk } from '../ast'
import type { Migration } from '..'
import type { PropRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'tanstack-table-v9'

const OPTIONS = ['globalFilterOptions', 'columnFiltersOptions', 'columnPinningOptions', 'columnSizingOptions', 'visibilityOptions', 'sortingOptions', 'groupingOptions', 'expandedOptions', 'rowSelectionOptions', 'rowPinningOptions', 'paginationOptions', 'facetedOptions']

const PINNED = /data-\[pinned=(left|right)\]|\[data-pinned=["']?(left|right)["']?\]/g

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
      } else if (name === 'getIsSomeRowsSelected' || name === 'getIsSomePageRowsSelected') {
        report(ctx, SECTION, node.start, `\`${name}()\` is also true when all rows are selected now. Test \`getIsAll…\` first`)
      } else if (name === 'pin' && first?.type === 'StringLiteral' && ['left', 'right'].includes(first.value)) {
        report(ctx, SECTION, node.start, `Pinning uses \`start\` and \`end\`: \`pin('${first.value === 'left' ? 'start' : 'end'}')\``)
      }
    })
    walk(script, (node) => {
      if (node.type !== 'ObjectProperty' || (node.key.name ?? node.key.value) !== 'meta' || node.value.type !== 'ObjectExpression') return
      for (const entry of node.value.properties) {
        const key = entry.key?.name ?? entry.key?.value
        if (key === 'rowspan' || key === 'colspan') {
          report(ctx, SECTION, entry.start, `\`meta.${key}\` is removed: register \`cellSpanningFeature\` and use \`spanRows\` and \`spanColumns\``)
        }
      }
    })
  }

  // `data-[pinned=left]:shadow-md` in classes, `[data-pinned=left]` in CSS
  for (const match of ctx.code.matchAll(PINNED)) {
    report(ctx, SECTION, match.index, `Pinning uses \`start\` and \`end\`: \`data-pinned=${(match[1] ?? match[2]) === 'left' ? 'start' : 'end'}\``)
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
