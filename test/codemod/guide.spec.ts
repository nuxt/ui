import { readFileSync } from 'node:fs'
import { join } from 'pathe'
import { describe, expect, it } from 'vitest'
import { migrations } from '../../src/codemod'

const guide = readFileSync(join(process.cwd(), 'docs/content/docs/1.getting-started/3.migration.md'), 'utf8')

/** The heading anchors under "Changes from v4", in order, as the docs slugify them: `theme.colors` gives `themecolors`. */
const sections = guide
  .slice(guide.indexOf('## Changes from v4'))
  .split('\n')
  .filter(line => line.startsWith('### '))
  .map(line => line.slice(4).toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s/g, '-'))

describe('migration guide', () => {
  it('has a section for every migration', () => {
    for (const migration of migrations) {
      expect(sections, `"${migration.section}" isn't a section of "Changes from v4"`).toContain(migration.section)
    }
  })

  it('runs migrations in the order of the guide', () => {
    const order = migrations.map(migration => sections.indexOf(migration.section))
    expect(order).toEqual([...order].sort((a, b) => a - b))
  })
})
