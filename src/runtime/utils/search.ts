import type { FuseResult, FuseResultMatch } from 'fuse.js'
import type { GetItemKeys } from '../types/utils'

const htmlEscapes: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  '\'': '&#39;'
}

function escapeHTML(str: string): string {
  return str.replace(/[&<>"']/g, char => htmlEscapes[char]!)
}

// Split escaped HTML into the characters a reader sees: a code point or a whole entity.
// Cutting inside `&amp;` or between the surrogates of an emoji would leave broken text behind.
function splitChars(html: string): string[] {
  return html.match(/&[^;]*;|./gsu) ?? []
}

function truncateHTMLFromStart(html: string, maxLength: number) {
  let truncated = ''
  let totalLength = 0
  let insideTag = false

  // Iterate through the HTML string in reverse order, one character at a time.
  const chars = splitChars(html)

  for (let i = chars.length - 1; i >= 0; i--) {
    const char = chars[i]!

    if (char === '>') {
      insideTag = true
    } else if (char === '<') {
      insideTag = false
      truncated = char + truncated
      continue
    }

    if (!insideTag) {
      totalLength++
    }

    if (totalLength <= maxLength) {
      truncated = char + truncated
    } else {
      // If we've reached the max length, we break out of the loop
      // to prevent further processing of the string
      truncated = '...' + truncated
      break
    }
  }

  return truncated
}

// Escape an FTS snippet to safe HTML while preserving the `<mark>` highlight tags.
// The tag is intentionally hardcoded — exposing it as a parameter would let a
// caller smuggle through arbitrary tags (e.g. `<script>`) since `v-html` is
// used to render the result downstream.
export function sanitizeSnippet(snippet: string): string {
  const tagOpen = '\0markO\0'
  const tagClose = '\0markC\0'

  return escapeHTML(
    snippet
      .replaceAll('<mark>', tagOpen)
      .replaceAll('</mark>', tagClose)
  )
    .replaceAll(tagOpen, '<mark>')
    .replaceAll(tagClose, '</mark>')
}

export function highlight<T>(item: T & { matches?: FuseResult<T>['matches'] }, searchTerm: string, forceKey?: GetItemKeys<T>, omitKeys?: GetItemKeys<T>[], useTokenSearch?: boolean) {
  const tokens = useTokenSearch ? (searchTerm.match(/[\p{L}\p{M}\p{N}_]+/gu) || []) : []
  const minTokenLength = tokens.length > 0 ? Math.min(...tokens.map(t => t.length)) : searchTerm.length

  function generateHighlightedText(value: FuseResultMatch['value'], indices: FuseResultMatch['indices'] = []) {
    value = value || ''
    let content = ''
    let nextUnhighlightedRegionStartingIndex = 0

    indices.forEach((region) => {
      // skip if region is a single character
      if (region.length === 2 && region[0] === region[1]) {
        return
      }

      const lastIndiceNextIndex = region[1] + 1
      const isMatched = (lastIndiceNextIndex - region[0]) >= minTokenLength

      content += [
        escapeHTML(value.substring(nextUnhighlightedRegionStartingIndex, region[0])),
        isMatched && `<mark>`,
        escapeHTML(value.substring(region[0], lastIndiceNextIndex)),
        isMatched && '</mark>'
      ].filter(Boolean).join('')

      nextUnhighlightedRegionStartingIndex = lastIndiceNextIndex
    })

    content += escapeHTML(value.substring(nextUnhighlightedRegionStartingIndex))

    const markIndex = content.indexOf('<mark>')
    if (markIndex !== -1) {
      // Measure the budget in the same units as the counter inside `truncateHTMLFromStart`.
      content = truncateHTMLFromStart(content, splitChars(content.slice(markIndex)).length)
    }

    return content
  }

  if (!item.matches?.length) {
    return
  }

  for (const match of item.matches) {
    if (forceKey && match.key !== forceKey) {
      continue
    }
    if (omitKeys?.includes(match.key as GetItemKeys<T>)) {
      continue
    }

    return generateHighlightedText(match.value, match.indices)
  }
}
