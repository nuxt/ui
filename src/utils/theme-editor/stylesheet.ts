/**
 * What the theme editor reads in the app's stylesheets. Kept apart from the
 * theme document, so the build only loads that once the editor is used.
 */

/** The file the theme editor owns, next to the stylesheet that imports Nuxt UI. */
export const THEME_FILE = 'theme.css'

export const COMMENT = /\/\*[\s\S]*?\*\//g

/**
 * The stylesheet with comments blanked out and the text of each string replaced, keeping
 * every position, so only an `@import` the CSS runs is found, never one in a comment or a
 * string, a string that goes on to the next line with `\` too.
 */
function mask(css: string): string {
  let out = ''
  for (let i = 0; i < css.length; i++) {
    const char = css[i]!
    if (char === '/' && css[i + 1] === '*') {
      const close = css.indexOf('*/', i + 2)
      const stop = close === -1 ? css.length : close + 2
      out += css.slice(i, stop).replace(/[^\n]/g, ' ')
      i = stop - 1
    } else if (char === '"' || char === '\'') {
      let j = i + 1
      while (j < css.length && css[j] !== char && css[j] !== '\n') {
        // An escape takes the next character, both of a CRLF line break
        j += css[j] !== '\\' ? 1 : css.startsWith('\r\n', j + 1) ? 3 : 2
      }
      out += char + '_'.repeat(Math.min(j, css.length) - i - 1) + (j < css.length && css[j] === char ? char : '')
      i = j < css.length && css[j] === char ? j : j - 1
    } else {
      out += char
    }
  }
  return out
}

// An `@import` statement the CSS runs, at the start of a line, its modifiers on another line too
const IMPORT = /^[ \t]*@import\s+(["'])(_*)\1[^;]*;/gm
const UI_PATH = /^@nuxt\/ui(?:\/tailwind|\/base)?$/

/** The `@import` statements of a stylesheet, with the path each one imports. */
function imports(css: string) {
  const masked = mask(css)
  // Only at the top level: an `@import` inside a block doesn't apply
  const depth = (index: number) => [...masked.slice(0, index)].reduce((level, char) => level + (char === '{' ? 1 : char === '}' ? -1 : 0), 0)
  return [...masked.matchAll(IMPORT)].filter(match => depth(match.index!) <= 0).map(match => ({
    path: css.slice(match.index! + match[0].indexOf(match[2]!), match.index! + match[0].indexOf(match[2]!) + match[2]!.length),
    end: match.index! + match[0].length
  }))
}

/**
 * The declarations of each `@theme` block in a stylesheet, comments blanked out. Only these
 * add or remove Tailwind CSS theme entries, a `:root` variable doesn't.
 */
export function themeBlocks(css: string): string[] {
  const masked = mask(css)
  const blocks: string[] = []
  for (const match of masked.matchAll(/@theme\b[^{;]*\{/g)) {
    const start = match.index! + match[0].length
    let depth = 1
    let i = start
    for (; i < masked.length && depth; i++) {
      depth += masked[i] === '{' ? 1 : masked[i] === '}' ? -1 : 0
    }
    blocks.push(masked.slice(start, depth ? i : i - 1))
  }
  return blocks
}

/** Whether a stylesheet imports Nuxt UI, the one `theme.css` goes next to. */
export function importsNuxtUI(css: string): boolean {
  return imports(css).some(({ path }) => UI_PATH.test(path))
}

/** Whether a stylesheet imports `./theme.css`. */
export function importsThemeFile(css: string): boolean {
  return imports(css).some(({ path }) => path === `./${THEME_FILE}`)
}

/** The stylesheet with `@import "./theme.css";` right after its last Nuxt UI import statement. */
export function linkThemeFile(css: string): string {
  if (importsThemeFile(css)) {
    return css
  }
  const last = imports(css).filter(({ path }) => UI_PATH.test(path)).pop()
  if (!last) {
    throw new Error('Found no `@import "@nuxt/ui";` to add the theme after.')
  }
  const at = last.end
  return `${css.slice(0, at)}\n@import "./${THEME_FILE}";${css.slice(at)}`
}
