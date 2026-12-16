import type { UnpluginOptions } from 'unplugin'

const COMMENT = /\/\*[\s\S]*?\*\//g
// An import of Tailwind CSS or of Nuxt UI, any entry, with or without `url()`
const IMPORT = /@import\s+(?:url\(\s*)?["'](?:tailwindcss|@nuxt\/ui)(?:\/[^"']*)?["']/
// The layer is already declared, alone or in a list: `@layer ui-sdk;`, `@layer ui-sdk, base;`
const DECLARED = /@layer\s+(?:[\w.-]+\s*,\s*)*ui-sdk\s*[,;]/
const CHARSET = /^@charset\s+["'][^"']*["']\s*;\s*/

/**
 * Declares the `ui-sdk` cascade layer at the top of the stylesheet that imports Tailwind CSS
 * or Nuxt UI. UI SDK adds a few rules to the page in that layer once a component mounts, like
 * keeping a closed popup hidden. Declared before Tailwind CSS's own layers, it comes first in
 * the cascade, so the app's styles win over those rules.
 * @param css - The stylesheet source
 * @returns The stylesheet with the layer declared, `undefined` when it needs no change
 */
export function declareUISDKLayer(css: string): string | undefined {
  const source = css.replace(COMMENT, '')
  if (!IMPORT.test(source) || DECLARED.test(source)) {
    return
  }

  // Only `@charset` may come before it
  const charset = css.match(CHARSET)?.[0] ?? ''
  return `${charset}@layer ui-sdk;\n${css.slice(charset.length)}`
}

/**
 * This plugin declares the `ui-sdk` layer in the app's stylesheet, so the app doesn't have to.
 * It has to run before Tailwind CSS, which inlines the imports it looks for.
 */
export default function UISDKLayerPlugin(): UnpluginOptions {
  return {
    name: 'nuxt:ui:ui-sdk-layer',
    enforce: 'pre',
    transformInclude: id => /\.css(?:\?|$)/.test(id) && !id.includes('/node_modules/'),
    transform(code) {
      const css = declareUISDKLayer(code)
      return css ? { code: css, map: null } : undefined
    }
  }
}
