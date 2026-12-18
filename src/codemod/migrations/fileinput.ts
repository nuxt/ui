import type { Context } from '../ast'
import type { Migration } from '..'
import { migrateComponents, migrateExposed } from '../components'

const SECTION = 'fileinput'

/** FileUpload is FileInput: the value is always a `File[]`, its slots follow UI SDK's parts. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    FileUpload: {
      props: { reset: { remove: true }, as: { remove: true } },
      slots: { base: 'dropzone', files: 'list', file: 'item', fileTrailingButton: 'itemRemove' },
      slotReports: { base: 'it is `dropzone` now, and the button that opens the picker is `trigger`' }
    }
  })
  migrateExposed(ctx, SECTION, ['FileUpload'], { dropzoneRef: { report: 'FileInput no longer exposes its dropzone' } })
}

export default {
  section: SECTION,
  run
} satisfies Migration
