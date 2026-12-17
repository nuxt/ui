import type { Context } from '../ast'
import type { Migration } from '..'
import { migrateComponents } from '../components'

const SECTION = 'rating'

/** InputRating is Rating: `length` is `max`, `clearable` is `deselectable`, `hoverable` is `preview-on-hover`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    InputRating: {
      props: {
        length: { to: 'max' },
        clearable: { to: 'deselectable' },
        readonly: { to: 'readOnly' },
        hoverable: { to: 'previewOnHover' },
        as: { remove: true }
      }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
