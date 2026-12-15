import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'track-thickness'

const SIZE = { values: { '2xs': 'xs' }, reportValues: { '2xl': '`2xl` is removed, use `xl` and set `--ui-control-thickness` on `root` for a thicker track.' } }

const RULES: Record<string, ComponentRule> = {
  Progress: { props: { size: SIZE } },
  ProgressGroup: { props: { size: SIZE } }
}

/** Progress and ProgressGroup lose `2xs`, now `xs` at 1px, and `2xl`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, RULES)
}

export default {
  section: SECTION,
  run
} satisfies Migration
