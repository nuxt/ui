/**
 * What the theme editor reads in the app's stylesheets. Kept apart from the
 * theme document, so the build only loads that once the editor is used.
 */

/** The file the theme editor owns, next to the stylesheet that imports Nuxt UI. */
export const THEME_FILE = 'theme.css'

export const COMMENT = /\/\*[\s\S]*?\*\//g
// `@nuxt/ui`, or the split `@nuxt/ui/tailwind` and `@nuxt/ui/base`
const UI_IMPORT = /^[ \t]*@import\s+["']@nuxt\/ui(?:\/tailwind|\/base)?["'][^;\n]*;[^\n]*$/gm
const THEME_IMPORT = new RegExp(`@import\\s+["']\\./${THEME_FILE.replace('.', '\\.')}["']`)

// Comments blanked out, keeping their length so positions still match
const blank = (css: string) => css.replace(COMMENT, match => match.replace(/[^\n]/g, ' '))

/** Whether a stylesheet imports Nuxt UI, the one `theme.css` goes next to. */
export function importsNuxtUI(css: string): boolean {
  return [...blank(css).matchAll(UI_IMPORT)].length > 0
}

/** Whether a stylesheet imports `./theme.css`. */
export function importsThemeFile(css: string): boolean {
  return THEME_IMPORT.test(css.replace(COMMENT, ''))
}

/** The stylesheet with `@import "./theme.css";` on the line after its last Nuxt UI import. */
export function linkThemeFile(css: string): string {
  if (importsThemeFile(css)) {
    return css
  }
  const match = [...blank(css).matchAll(UI_IMPORT)].pop()
  if (!match) {
    throw new Error('Found no `@import "@nuxt/ui";` to add the theme after.')
  }
  const at = match.index! + match[0].length
  return `${css.slice(0, at)}\n@import "./${THEME_FILE}";${css.slice(at)}`
}
