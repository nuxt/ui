import type { ShikiTransformer } from '@shikijs/types'
import { defaultGetForegroundColor, transformerColorHighlight } from '@shikijs/transformers/color-highlight'
import { transformerInlayIconify } from '@shikijs/transformers/inlay-iconify'

// The content pipeline turns a swatch's inline style into a generated class,
// so this names it for the dark mode rule in main.css to skip
const transformerColorHighlightClass = (): ShikiTransformer => ({
  name: 'color-highlight-class',
  span(hast, _line, _col, _lineElement, token) {
    if (token.bgColor) {
      this.addClassToHast(hast, 'shiki-color-highlight')
    }
  }
})

/**
 * A swatch on colour values, the glyph on icon names. Read by the content
 * pipeline (mdc.config.ts) and by the runtime parser (utils/markdown.ts), so
 * a code block is marked up the same wherever it was parsed.
 */
export const shikiTransformers = (): ShikiTransformer[] => [
  // A bare name is a Tailwind palette here (`primary: violet`), which the CSS
  // keyword of the same name doesn't match, so only literal values get a swatch
  transformerColorHighlight({ getForegroundColor: color => /^[a-z]+$/i.test(color) ? null : defaultGetForegroundColor(color) }),
  // An `<i>` as the dark mode rule in main.css resets the background of every span
  transformerInlayIconify({
    elementTag: 'i',
    getElementProps: (_name, { collection, icon }) => ({
      class: 'shiki-icon-highlight',
      style: `--shiki-icon-url:url(https://api.iconify.design/${collection}/${icon}.svg?color=%23000)`
    })
  }),
  transformerColorHighlightClass()
]
