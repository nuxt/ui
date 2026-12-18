import { defineComponent, h, nextTick, ref } from 'vue'
import { describe, it, expect, expectTypeOf } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import type { TreeController } from '@ui-sdk/vue/tree'
import { renderEach } from '../component-render'
import Tree from '../../src/runtime/components/Tree.vue'
import type { TreeItem, TreeProps, TreeEmits } from '../../src/runtime/components/Tree.vue'

describe('Tree', () => {
  const items: TreeItem[] = [
    {
      value: 'app',
      label: 'app',
      slot: 'app',
      children: [{
        value: 'app/composables',
        label: 'composables',
        icon: 'i-lucide-house',
        children: [
          { value: 'app/composables/useAuth.ts', label: 'useAuth.ts', icon: 'i-vscode-icons-file-type-typescript' },
          { value: 'app/composables/useUser.ts', label: 'useUser.ts', icon: 'i-vscode-icons-file-type-typescript' }
        ]
      }]
    },
    { value: 'app.vue', label: 'app.vue', icon: 'i-vscode-icons-file-type-vue' },
    { value: 'nuxt.config.ts', label: 'nuxt.config.ts', icon: 'i-vscode-icons-file-type-nuxt' }
  ]

  const props = { items }

  const labels = (wrapper: any) => wrapper.findAll('[role="treeitem"]').map((item: any) => item.find('[data-slot="tree-item-text"]').text())
  const item = (wrapper: any, label: string) => wrapper.findAll('[role="treeitem"]').find((item: any) => item.find('[data-slot="tree-item-text"]').text() === label)
  const selected = (wrapper: any) => wrapper.findAll('[role="treeitem"][aria-selected="true"]').map((item: any) => item.find('[data-slot="tree-item-text"]').text())

  renderEach(Tree, [
    // Props
    ['with items', { props }],
    ['with modelValue', { props: { ...props, modelValue: 'app.vue' } }],
    ['with defaultValue', { props: { ...props, defaultValue: 'app.vue' } }],
    ['with paths', { props: { paths: ['app/app.vue', 'app/pages/index.vue', 'nuxt.config.ts'] } }],
    // Expanded
    ['with expanded', { props: { ...props, expanded: ['app'] } }],
    ['with defaultExpanded', { props: { ...props, defaultExpanded: ['app', 'app/composables'] } }],
    // Mode
    ['with mode multiple', { props: { ...props, mode: 'multiple' } }],
    ['with mode multiple and modelValue', { props: { ...props, mode: 'multiple', modelValue: ['app.vue', 'nuxt.config.ts'] } }],
    ['with mode none', { props: { ...props, mode: 'none' } }],
    ['with current', { props: { ...props, mode: 'none', current: 'app/composables/useAuth.ts' } }],
    // Checkboxes
    ['with checkable', { props: { ...props, checkable: true, defaultExpanded: ['app', 'app/composables'] } }],
    ['with checkable and defaultChecked', { props: { ...props, checkable: true, defaultExpanded: ['app', 'app/composables'], defaultChecked: ['app/composables/useAuth.ts'] } }],
    // Disabled
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with disabled item', { props: { items: [{ value: 'disabled', label: 'Disabled item', disabled: true, children: items }] } }],
    // Rendering
    ['without nested', { props: { ...props, nested: false, defaultExpanded: ['app'] } }],
    ['with virtualize', { props: { ...props, virtualize: true } }],
    ['with links', { props: { items: [{ value: 'docs', label: 'Docs', to: '/docs' }, { value: 'github', label: 'GitHub', href: 'https://github.com/nuxt/ui', target: '_blank' }] } }],
    // Icons
    ['with trailingIcon', { props: { ...props, trailingIcon: 'i-lucide-arrow-down' } }],
    ['with expandedIcon', { props: { ...props, defaultExpanded: ['app'], expandedIcon: 'i-lucide-book-open' } }],
    ['with collapsedIcon', { props: { ...props, collapsedIcon: 'i-lucide-book' } }],
    ['with item trailingIcon', { props: { items: [{ value: 'a', label: 'a', trailingIcon: 'i-lucide-star' }] } }],
    // Style variants
    ['with neutral color', { props: { ...props, color: 'neutral' } }],
    ['with class', { props: { ...props, class: 'absolute' } }],
    ['with ui', { props: { ...props, ui: { label: 'font-bold' } } }],
    // Slots
    ['with item slot', { props, slots: { item: () => 'item slot' } }],
    ['with item-leading slot', { props, slots: { 'item-leading': () => 'leading slot' } }],
    ['with item-label slot', { props, slots: { 'item-label': () => 'label slot' } }],
    ['with item-trailing slot', { props, slots: { 'item-trailing': () => 'trailing slot' } }],
    ['with dynamic slot', { props, slots: { app: () => 'dynamic slot' } }],
    ['with dynamic label slot', { props, slots: { 'app-label': () => 'dynamic label slot' } }]
  ])

  describe('data-slot', () => {
    it('follows the UI SDK parts, with our own elements in kebab case', async () => {
      const wrapper = await mountSuspended(Tree, { props: { ...props, checkable: true, defaultExpanded: ['app'], items: [...items, { value: 'star', label: 'star', trailingIcon: 'i-lucide-star' }] } })

      expect([...new Set(wrapper.findAll('[data-slot^="tree"]').map(el => el.attributes('data-slot')))]).toEqual([
        'tree',
        'tree-item',
        'tree-label',
        'tree-checkbox',
        'tree-item-icon',
        'tree-item-text',
        'tree-item-trailing',
        'tree-indicator',
        'tree-group',
        'tree-item-trailing-icon'
      ])
    })
  })

  describe('attributes', () => {
    it('keeps the attributes on the root', async () => {
      const wrapper = await mountSuspended(Tree, { props, attrs: { 'aria-label': 'Files', 'id': 'files', 'data-agent-hidden': '' } })

      const root = wrapper.get('[data-slot="tree"]')
      expect(root.attributes('role')).toBe('tree')
      expect(root.attributes('aria-label')).toBe('Files')
      expect(root.attributes('id')).toBe('files')
      expect(root.attributes('data-agent-hidden')).toBe('')
    })

    it('marks each item with its level, place and state', async () => {
      const wrapper = await mountSuspended(Tree, { props: { ...props, defaultExpanded: ['app'], defaultValue: 'app.vue' } })

      const composables = item(wrapper, 'composables')
      expect(composables.attributes('aria-level')).toBe('2')
      expect(composables.attributes('aria-expanded')).toBe('false')
      expect(composables.attributes('style')).toContain('--tree-level: 2')
      expect(item(wrapper, 'app').attributes('aria-expanded')).toBe('true')
      expect(item(wrapper, 'app.vue').attributes('aria-posinset')).toBe('2')
      expect(item(wrapper, 'app.vue').find('[data-slot="tree-label"]').attributes()).toHaveProperty('data-selected')
    })
  })

  describe('values', () => {
    it('only takes string values', () => {
      expectTypeOf<TreeItem['value']>().toEqualTypeOf<string>()
      expectTypeOf<TreeProps['modelValue']>().toEqualTypeOf<string | null | undefined>()
      expectTypeOf<TreeProps<TreeItem, 'multiple'>['modelValue']>().toEqualTypeOf<string[] | undefined>()
      expectTypeOf<TreeEmits['update:modelValue']>().toEqualTypeOf<[value: string | null]>()
      expectTypeOf<TreeEmits<'multiple'>['update:modelValue']>().toEqualTypeOf<[value: string[]]>()
      expectTypeOf<TreeEmits['update:expanded']>().toEqualTypeOf<[expanded: string[]]>()
    })

    it('types the custom fields of an item', () => {
      expectTypeOf<TreeItem<{ size: number }>['size']>().toEqualTypeOf<number>()
      expectTypeOf<NonNullable<TreeItem<{ size: number }>['children']>[number]['size']>().toEqualTypeOf<number>()
    })

    it('keeps the children of a collapsed item mounted with its own `keepMounted` and `hiddenUntilFound`', async () => {
      const wrapper = await mountSuspended(Tree, {
        props: { items: [{ ...items[0]!, keepMounted: true }, { value: 'server', label: 'server', hiddenUntilFound: true, children: [{ value: 'server/api', label: 'api' }] }] }
      })

      expect(labels(wrapper)).toEqual(expect.arrayContaining(['composables', 'api']))
      const groups = wrapper.findAll('[data-slot="tree-group"]')
      expect(groups.map(group => group.attributes('hidden'))).toEqual(['', 'until-found'])
    })

    it('keeps an empty string value as the item key', async () => {
      const wrapper = await mountSuspended(Tree, {
        props: { expanded: [''], items: [{ label: 'references', value: '', children: [{ label: 'nuxt.md', value: 'nuxt.md' }] }] }
      })

      expect(wrapper.get('[role="treeitem"]').attributes('aria-expanded')).toBe('true')
      expect(labels(wrapper)).toEqual(['references', 'nuxt.md'])
    })

    it('keeps items with the same label apart by their value', async () => {
      const wrapper = await mountSuspended(Tree, {
        props: {
          defaultExpanded: ['references', 'module'],
          modelValue: 'module/references',
          items: [
            { label: 'references', value: 'references', children: [{ label: 'nuxt.md', value: 'references/nuxt.md' }] },
            { label: 'module', value: 'module', children: [{ label: 'references', value: 'module/references', children: [{ label: 'querying.md', value: 'module/references/querying.md' }] }] }
          ]
        }
      })

      const references = wrapper.findAll('[role="treeitem"]').filter(item => item.find('[data-slot="tree-item-text"]').text() === 'references')
      expect(references.map(item => item.attributes('aria-selected'))).toEqual(['false', 'true'])
      expect(references.map(item => item.attributes('aria-expanded'))).toEqual(['true', 'false'])
    })

    it('builds the items from paths', async () => {
      const wrapper = await mountSuspended(Tree, { props: { paths: ['app/app.vue', 'app/pages/index.vue', 'nuxt.config.ts'], defaultExpanded: ['app', 'app/pages'] } })

      // Folders come first
      expect(labels(wrapper)).toEqual(['app', 'pages', 'index.vue', 'app.vue', 'nuxt.config.ts'])
    })
  })

  describe('emits', () => {
    it('selects on press: valueChange with its reason, then update:modelValue', async () => {
      const wrapper = await mountSuspended(Tree, { props })

      await item(wrapper, 'app.vue').trigger('click')

      const [value, details] = wrapper.emitted('valueChange')![0] as [string, { reason: string }]
      expect(value).toBe('app.vue')
      expect(details.reason).toBe('item-press')
      expect(wrapper.emitted('update:modelValue')).toEqual([['app.vue']])
      expect(selected(wrapper)).toEqual(['app.vue'])
    })

    it('selects a list with mode multiple', async () => {
      const wrapper = await mountSuspended(Tree, { props: { ...props, mode: 'multiple', defaultValue: ['app.vue'] } })

      await item(wrapper, 'nuxt.config.ts').trigger('click', { ctrlKey: true })

      expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([['app.vue', 'nuxt.config.ts']])
    })

    it('selects nothing with mode none', async () => {
      const wrapper = await mountSuspended(Tree, { props: { ...props, mode: 'none' } })

      await item(wrapper, 'app.vue').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(item(wrapper, 'app.vue').attributes('aria-selected')).toBeUndefined()
    })

    it('expands a branch on press: expandedChange, then update:expanded', async () => {
      const wrapper = await mountSuspended(Tree, { props })

      await item(wrapper, 'app').trigger('click')

      const [value, details] = wrapper.emitted('expandedChange')![0] as [string[], { reason: string }]
      expect(value).toEqual(['app'])
      expect(details.reason).toBe('item-press')
      expect(wrapper.emitted('update:expanded')).toEqual([[['app']]])
      expect(labels(wrapper)).toEqual(['app', 'composables', 'app.vue', 'nuxt.config.ts'])
    })

    it('leaves expansion to the indicator without expandOnPress', async () => {
      const wrapper = await mountSuspended(Tree, { props: { ...props, expandOnPress: false } })

      await item(wrapper, 'app').trigger('click')
      expect(wrapper.emitted('update:expanded')).toBeUndefined()

      await item(wrapper, 'app').find('[data-slot="tree-indicator"]').trigger('click')
      expect(wrapper.emitted('update:expanded')).toEqual([[['app']]])
    })

    it('keeps the selection when valueChange is canceled', async () => {
      const wrapper = await mountSuspended(Tree, {
        props: { ...props, defaultValue: 'app.vue', onValueChange: (_value: unknown, details: { cancel: () => void }) => details.cancel() }
      })

      await item(wrapper, 'nuxt.config.ts').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(selected(wrapper)).toEqual(['app.vue'])
    })

    it('follows a controlled value', async () => {
      const wrapper = await mountSuspended(Tree, { props: { ...props, modelValue: 'app.vue' } })

      await item(wrapper, 'nuxt.config.ts').trigger('click')
      expect(wrapper.emitted('update:modelValue')).toEqual([['nuxt.config.ts']])
      expect(selected(wrapper)).toEqual(['app.vue'])

      await wrapper.setProps({ modelValue: null })
      expect(selected(wrapper)).toEqual([])
    })

    it.each([
      ['modelValue', 'app.vue', (wrapper: any) => selected(wrapper)],
      ['expanded', ['app'], (wrapper: any) => labels(wrapper).filter((label: string) => label === 'composables')],
      ['checked', ['app.vue'], (wrapper: any) => wrapper.findAll('[role="treeitem"][aria-checked="true"]')]
    ] as const)('empties %s once its model is set back to undefined', async (name, value, read) => {
      const model = ref<any>(value)
      const wrapper = await mountSuspended(defineComponent({
        setup: () => () => h(Tree, { ...props, 'checkable': name === 'checked', [name]: model.value, [`onUpdate:${name}`]: (v: any) => { model.value = v } })
      }))
      expect(read(wrapper)).toHaveLength(1)

      model.value = undefined
      await flushPromises()

      expect(read(wrapper)).toHaveLength(0)
    })

    it('never selects a disabled item', async () => {
      const wrapper = await mountSuspended(Tree, { props: { items: [{ value: 'a', label: 'a', disabled: true }, { value: 'b', label: 'b' }] } })

      await item(wrapper, 'a').trigger('click')

      expect(item(wrapper, 'a').attributes('aria-disabled')).toBe('true')
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    it('runs onAction on a leaf', async () => {
      const actions: string[] = []
      const wrapper = await mountSuspended(Tree, { props: { ...props, onAction: (value: string) => {
        actions.push(value)
      } } })

      await item(wrapper, 'app.vue').trigger('click')

      expect(actions).toEqual(['app.vue'])
    })
  })

  describe('checkboxes', () => {
    const checkable = { ...props, checkable: true, defaultExpanded: ['app', 'app/composables'] }

    it('checks the leaves of a branch, and leaves the selection alone', async () => {
      const wrapper = await mountSuspended(Tree, { props: checkable })

      await item(wrapper, 'composables').find('[data-slot="tree-checkbox"]').trigger('click')

      expect(wrapper.emitted('update:checked')).toEqual([[['app/composables/useAuth.ts', 'app/composables/useUser.ts']]])
      expect((wrapper.emitted('checkedChange')![0] as [string[], { reason: string }])[1].reason).toBe('item-press')
      expect(item(wrapper, 'app').attributes('aria-checked')).toBe('true')
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    it('marks a partly checked branch', async () => {
      const wrapper = await mountSuspended(Tree, { props: { ...checkable, defaultChecked: ['app/composables/useAuth.ts'] } })

      const composables = item(wrapper, 'composables')
      expect(composables.attributes('aria-checked')).toBe('mixed')
      expect(composables.find('[data-slot="tree-checkbox"]').attributes()).toHaveProperty('data-indeterminate')
    })

    it('reports checked items with checkStrategy', async () => {
      const wrapper = await mountSuspended(Tree, { props: { ...checkable, checkStrategy: 'trunk' } })

      await item(wrapper, 'composables').find('[data-slot="tree-checkbox"]').trigger('click')

      expect(wrapper.emitted('update:checked')).toEqual([[['app']]])
    })
  })

  describe('rendering', () => {
    it('renders flat rows, indented by their level, without nested', async () => {
      const wrapper = await mountSuspended(Tree, { props: { ...props, nested: false, defaultExpanded: ['app'] } })

      expect(wrapper.find('[role="group"]').exists()).toBe(false)
      expect(labels(wrapper)).toEqual(['app', 'composables', 'app.vue', 'nuxt.config.ts'])
      expect(item(wrapper, 'composables').attributes('aria-level')).toBe('2')

      await item(wrapper, 'composables').trigger('click')
      expect(labels(wrapper)).toEqual(['app', 'composables', 'useAuth.ts', 'useUser.ts', 'app.vue', 'nuxt.config.ts'])
    })

    it('renders the rows in view only with virtualize', async () => {
      const many = Array.from({ length: 200 }, (_, index) => ({ value: `file-${index}`, label: `file-${index}` }))
      const wrapper = await mountSuspended(Tree, { props: { items: many, virtualize: true } })

      const rendered = wrapper.findAll('[role="treeitem"]')
      expect(rendered.length).toBeGreaterThan(0)
      expect(rendered.length).toBeLessThan(30)
      expect(rendered[1]!.attributes('style')).toContain('position: absolute')
      expect(rendered[1]!.attributes('aria-posinset')).toBe('2')
      expect(rendered[1]!.attributes('aria-setsize')).toBe('200')
    })

    it('lays the virtualized rows out again when the size changes', async () => {
      const many = Array.from({ length: 200 }, (_, index) => ({ value: `file-${index}`, label: `file-${index}` }))
      const wrapper = await mountSuspended(Tree, { props: { items: many, virtualize: true, size: 'xs' } })
      expect(wrapper.findAll<HTMLElement>('[role="treeitem"]')[1]!.element.style.height).toBe('24px')

      await wrapper.setProps({ size: 'xl' })
      await flushPromises()
      expect(wrapper.findAll<HTMLElement>('[role="treeitem"]')[1]!.element.style.height).toBe('40px')
    })

    it('renders an item with to or href as a link inside its treeitem', async () => {
      const wrapper = await mountSuspended(Tree, {
        props: { mode: 'none', current: 'overview', items: [{ value: 'overview', label: 'Overview', href: '#overview' }, { value: 'plain', label: 'Plain' }] }
      })

      const [overview, plain] = wrapper.findAll('[role="treeitem"]')
      expect(overview!.find('[data-slot="tree-label"]').element.tagName).toBe('A')
      expect(overview!.find('a').attributes('href')).toContain('#overview')
      expect(overview!.find('a').attributes('tabindex')).toBe('-1')
      expect(overview!.attributes('aria-current')).toBe('page')
      expect(plain!.find('[data-slot="tree-label"]').element.tagName).toBe('SPAN')
    })

    it('expands the ancestors of current', async () => {
      const wrapper = await mountSuspended(Tree, { props: { ...props, mode: 'none', current: 'app/composables/useAuth.ts' } })

      expect(labels(wrapper)).toEqual(['app', 'composables', 'useAuth.ts', 'useUser.ts', 'app.vue', 'nuxt.config.ts'])
      expect(item(wrapper, 'useAuth.ts').attributes('aria-current')).toBe('page')
    })

    it('loads the children of an empty branch with loadChildren', async () => {
      let resolve!: () => void
      const children = [{ value: 'db/users', label: 'users' }]
      const tree = [{ value: 'db', label: 'db', children: [] as TreeItem[] }]
      const wrapper = await mountSuspended(Tree, {
        props: {
          items: tree,
          loadChildren: () => new Promise<void>((r) => {
            resolve = () => {
              tree[0]!.children = children
              r()
            }
          })
        }
      })

      await item(wrapper, 'db').trigger('click')
      expect(item(wrapper, 'db').attributes('aria-busy')).toBe('true')
      expect(item(wrapper, 'db').find('[data-slot="tree-indicator"]').classes()).toContain('animate-spin')

      resolve()
      await wrapper.setProps({ items: [{ ...tree[0]! }] })
      await flushPromises()
      expect(item(wrapper, 'db').attributes('aria-expanded')).toBe('true')
      expect(labels(wrapper)).toEqual(['db', 'users'])
    })
  })

  describe('slots', () => {
    it('passes the item state to the item slots', async () => {
      const wrapper = await mountSuspended(Tree, {
        props: { ...props, defaultExpanded: ['app'], defaultValue: 'app.vue' },
        slots: { 'item-label': ({ item, selected, expanded, level }: any) => `${item.label}:${selected}:${expanded}:${level}` }
      })

      // `app` has its own slot, `app-label`

      expect(wrapper.findAll('[data-slot="tree-item-text"]').map(text => text.text())).toEqual(['app', 'composables:false:false:2', 'app.vue:true:false:1', 'nuxt.config.ts:false:false:1'])
    })
  })

  describe('expose', () => {
    it('exposes its controller on the template ref', async () => {
      const wrapper = await mountSuspended(Tree, { props })
      const api = (wrapper.vm as unknown as { controller: TreeController }).controller

      api.expandAll()
      await nextTick()
      expect(labels(wrapper)).toEqual(['app', 'composables', 'useAuth.ts', 'useUser.ts', 'app.vue', 'nuxt.config.ts'])
      expect((wrapper.emitted('expandedChange')![0] as [string[], { reason: string }])[1].reason).toBe('imperative')

      api.setValue('app.vue')
      await nextTick()
      expect(selected(wrapper)).toEqual(['app.vue'])
    })

    it('uses a controller passed as a prop', async () => {
      const { createTreeController } = await import('@ui-sdk/vue/tree')
      const controller = createTreeController()
      const wrapper = await mountSuspended(Tree, { props: { ...props, controller } })

      controller.expand('app')
      await nextTick()
      expect(item(wrapper, 'app').attributes('aria-expanded')).toBe('true')
    })

    it('follows a controller passed after the mount, like Command', async () => {
      const { createTreeController } = await import('@ui-sdk/vue/tree')
      const wrapper = await mountSuspended(Tree, { props })
      const controller = createTreeController()
      await wrapper.setProps({ controller })

      controller.expand('app')
      await nextTick()
      expect(item(wrapper, 'app').attributes('aria-expanded')).toBe('true')
    })
  })

  it('does not throw when flattened with a custom theme size', async () => {
    const wrapper = await mountSuspended(Tree, { props: { ...props, defaultExpanded: ['app'], nested: false, size: 'xxs' as any } })

    expect(wrapper.exists()).toBe(true)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Tree, {
      props: { ...props, modelValue: 'app.vue', expanded: ['app'] },
      attrs: { 'aria-label': 'Files' }
    })

    expect(await axe(wrapper.get('[data-slot="tree"]').element)).toHaveNoViolations()
  })

  it('passes accessibility tests with checkboxes and links', async () => {
    const wrapper = await mountSuspended(Tree, {
      props: { checkable: true, mode: 'none', items: [{ value: 'docs', label: 'Docs', href: '#docs', children: [{ value: 'docs/intro', label: 'Intro', href: '#intro' }] }], defaultExpanded: ['docs'] },
      attrs: { 'aria-label': 'Docs' }
    })

    expect(await axe(wrapper.get('[data-slot="tree"]').element)).toHaveNoViolations()
  })
})
