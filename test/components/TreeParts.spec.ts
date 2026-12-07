import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import Tree from '../../src/runtime/components/Tree.vue'
import { TreeRoot, TreeItem, TreeItemLabel, TreeItemCheckbox, TreeItemIndicator, TreeGroup, TreeItemIcon, TreeItemText, TreeItemTrailing, treeFromPaths, visibleTreeRows } from '../../src/runtime/parts/tree'
import { expectSameClasses } from '../utils/parts'

describe('Tree parts', () => {
  // A row with a count, which UTree only takes through a slot of its own
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(TreeRoot, { 'aria-label': 'Files', 'defaultExpanded': ['app'], 'checkable': true, ...props.root }, () => [
      h(TreeItem, { value: 'app', label: 'app', branch: true }, () => [
        h(TreeItemLabel, () => [
          h(TreeItemCheckbox),
          h(TreeItemIcon, { name: 'i-lucide-folder-open' }),
          h(TreeItemText, () => 'app'),
          h(TreeItemTrailing, () => [h('span', { class: 'count' }, '1'), h(TreeItemIndicator, () => h('svg'))])
        ]),
        h(TreeGroup, () => h(TreeItem, { value: 'app/app.vue', label: 'app.vue' }, () => h(TreeItemLabel, () => [
          h(TreeItemCheckbox),
          h(TreeItemText, () => 'app.vue')
        ])))
      ])
    ])
  })

  const items = [{ value: 'app', label: 'app', children: [{ value: 'app/app.vue', label: 'app.vue' }] }]

  it.each([
    ['the defaults', {}],
    ['a size', { size: 'xs' }],
    ['a color', { color: 'neutral' }]
  ])('gives each part the classes UTree gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: variants } })
    const tree = await mountSuspended(Tree, { props: { items, defaultExpanded: ['app'], checkable: true, ...variants } as any })

    expectSameClasses(parts, tree, ['tree', 'tree-item', 'tree-label', 'tree-checkbox', 'tree-item-icon', 'tree-item-text', 'tree-item-trailing', 'tree-indicator', 'tree-group'])
  })

  it('renders the tree pattern, and checks a branch from its checkbox', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[role="tree"]').attributes('aria-label')).toBe('Files')
    expect(wrapper.findAll('[role="treeitem"]').map(item => item.attributes('aria-level'))).toEqual(['1', '2'])
    expect(wrapper.find('[role="group"]').exists()).toBe(true)
    expect(wrapper.find('.count').text()).toBe('1')

    await wrapper.find('[data-slot="tree-checkbox"]').trigger('click')

    expect(wrapper.findAll('[role="treeitem"]').map(item => item.attributes('aria-checked'))).toEqual(['true', 'true'])
  })

  it('exports UI SDK\'s tree helpers', () => {
    const items = treeFromPaths(['app/app.vue', 'nuxt.config.ts'])

    expect(items.map(item => item.value)).toEqual(['app', 'nuxt.config.ts'])
    expect(visibleTreeRows(items, ['app']).map(row => row.item.value)).toEqual(['app', 'app/app.vue', 'nuxt.config.ts'])
  })

  it('throws outside a TreeRoot', async () => {
    await expect(mountSuspended(defineComponent({ setup: () => () => h(TreeItemLabel) }))).rejects.toThrow('<TreeItemLabel> must be used inside <TreeRoot>.')
  })
})
