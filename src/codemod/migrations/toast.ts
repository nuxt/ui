import type { Context } from '../ast'
import { isString, property, record, report, setString, walk } from '../ast'
import type { Migration } from '..'
import { migrateComponents } from '../components'
import { propertyNode } from '../config'

const SECTION = 'toast'

const PRIORITY: Record<string, string> = { foreground: 'assertive', background: 'polite' }

/** Toaster slots follow the parts, its `disable-*-pause` props turn into `pause-on-*`, `type: 'background'` is `priority: 'polite'`, a `progress` object is reported. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Toaster: {
      props: {
        disableSwipe: { remove: true },
        swipeThreshold: { remove: true },
        disableHoverPause: { replace: { '': ':pause-on-hover="false"', ':true': ':pause-on-hover="false"', ':false': '' }, otherwise: 'it is `pause-on-hover` now, with the opposite value' },
        disableWindowBlurPause: { replace: { '': ':pause-on-window-blur="false"', ':true': ':pause-on-window-blur="false"', ':false': '' }, otherwise: 'it is `pause-on-window-blur` now, with the opposite value' }
      },
      slots: { viewport: 'region', base: 'toast' }
    },
    Toast: {
      props: { open: { report: 'removed, close it through `useToast`' }, defaultOpen: { remove: true }, as: { remove: true } },
      events: { pause: { report: 'removed' }, resume: { report: 'removed' }, escapeKeyDown: { report: 'removed' } }
    }
  })

  // `toast.add({ type: 'background' })`
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'CallExpression' || node.callee.type !== 'MemberExpression' || node.callee.property.name !== 'add') return
      const options = node.arguments[0]
      const type = propertyNode(options, 'type')
      if (type && isString(type.value) && PRIORITY[type.value.value]) {
        ctx.s.overwrite(type.key.start, type.key.end, 'priority')
        setString(ctx, type.value, PRIORITY[type.value.value]!)
        record(ctx, SECTION)
      }
      const progress = property(options, 'progress')
      if (progress?.type === 'ObjectExpression') {
        report(ctx, SECTION, progress.start, '`progress` is a boolean now, the bar follows the toast\'s `color`: style it with `ui.progress`')
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
