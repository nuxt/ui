import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { migrations } from '../src'

const guide = readFileSync(fileURLToPath(new URL('../../../docs/content/docs/1.getting-started/3.migration.md', import.meta.url)), 'utf8')

/** The heading anchors under "Changes from v4", in order, as the docs slugify them. */
const sections = guide
  .slice(guide.indexOf('## Changes from v4'))
  .split('\n')
  .filter(line => line.startsWith('### '))
  .map(line => line.slice(4).replace(/`/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''))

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
