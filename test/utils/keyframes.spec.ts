import { readFileSync } from 'node:fs'
import { join } from 'pathe'
import { glob } from 'tinyglobby'
import { describe, it, expect } from 'vitest'

// Tailwind defines these itself
const tailwind = ['spin', 'ping', 'pulse', 'bounce']

const css = readFileSync(join(process.cwd(), 'src/runtime/css/keyframes.css'), 'utf8')

// The keyframes defined outside any at-rule, so they apply whatever the media
function topLevelKeyframes(source: string) {
  const names: string[] = []
  let depth = 0
  for (const match of source.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/@keyframes\s+([a-z0-9-]+)|[{}]/g)) {
    if (match[1] && depth === 0) {
      names.push(match[1])
    } else if (match[0] === '{') {
      depth++
    } else if (match[0] === '}') {
      depth--
    }
  }
  return names
}

describe('keyframes', () => {
  it('defines every keyframe a theme animates with at the top level', async () => {
    const files = await glob(join(process.cwd(), 'src/runtime/theme/**/*.ts'), { absolute: true })
    const used = new Set(files.flatMap(file => [...readFileSync(file, 'utf8').matchAll(/animate-\[([a-z0-9-]+)[_\]]/g)].map(match => match[1]!)))
    const defined = [...tailwind, ...topLevelKeyframes(css)]

    expect(used).toContain('caret-blink')
    expect([...used].filter(name => !defined.includes(name))).toEqual([])
  })
})
