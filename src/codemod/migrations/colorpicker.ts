import type { Context } from '../ast'
import type { Migration } from '..'
import { migrateComponents } from '../components'

const SECTION = 'colorpicker'

/** `format="rgb"` is `srgb`, the picker slots follow UI SDK's parts. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    ColorPicker: {
      props: {
        format: { values: { rgb: 'srgb' }, reportValues: { cmyk: 'the `cmyk` format is removed' } },
        throttle: { remove: true },
        as: { remove: true }
      },
      slots: { picker: 'root', selector: 'area', selectorBackground: 'area', selectorThumb: 'areaThumb', track: 'slider', trackThumb: 'sliderThumb' }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
