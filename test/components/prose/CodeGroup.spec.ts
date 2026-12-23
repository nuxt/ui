import { defineComponent, h, nextTick } from 'vue'
import type { PropType } from 'vue'
import { describe, it, expect, afterEach } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import CodeGroup from '../../../src/runtime/components/prose/CodeGroup.vue'
import Pre from '../../../src/runtime/components/prose/Pre.vue'

const files = ['pnpm', 'yarn', 'npm']

function group(props: Record<string, unknown> = {}) {
  return h(CodeGroup, { 'aria-label': 'Package managers', ...props }, {
    default: () => files.map(filename => h(Pre, { filename }, () => `${filename} add @nuxt/ui`))
  })
}

const Wrapper = defineComponent({
  props: {
    codeGroupProps: { type: Object as PropType<Record<string, unknown>>, default: () => ({}) },
    count: { type: Number, default: 1 }
  },
  setup(props) {
    return () => h('div', Array.from({ length: props.count }, () => group(props.codeGroupProps)))
  }
})

function shown(wrapper: { findAll: (selector: string) => { text: () => string }[] }) {
  return wrapper.findAll('[role="tabpanel"]:not([hidden]) pre').map(pre => pre.text())
}

describe('CodeGroup', () => {
  afterEach(() => {
    localStorage.clear()
  })

  it('renders a tab per code block and shows the first one', async () => {
    const wrapper = await mountSuspended(Wrapper)

    expect(wrapper.findAll('[role="tab"]').map(tab => tab.text())).toEqual(files)
    expect(shown(wrapper)).toEqual(['pnpm add @nuxt/ui'])
  })

  it('shows the tab of `defaultValue`', async () => {
    const wrapper = await mountSuspended(Wrapper, { props: { codeGroupProps: { defaultValue: '2' } } })

    expect(shown(wrapper)).toEqual(['npm add @nuxt/ui'])
  })

  it('shows a tab once it is pressed', async () => {
    const wrapper = await mountSuspended(Wrapper)

    await wrapper.findAll('[role="tab"]')[1]!.trigger('click')

    expect(shown(wrapper)).toEqual(['yarn add @nuxt/ui'])
  })

  it('keeps the code groups of one `sync` key on the same tab, and saves it', async () => {
    const wrapper = await mountSuspended(Wrapper, { props: { count: 2, codeGroupProps: { sync: 'pm' } } })

    await wrapper.findAll('[role="tab"]')[2]!.trigger('click')
    await nextTick()

    expect(shown(wrapper)).toEqual(['npm add @nuxt/ui', 'npm add @nuxt/ui'])
    expect(localStorage.getItem('code-group-pm')).toBe('2')
  })

  it('opens on the tab saved for its `sync` key', async () => {
    localStorage.setItem('code-group-pm', '1')

    const wrapper = await mountSuspended(Wrapper, { props: { codeGroupProps: { sync: 'pm' } } })
    await nextTick()

    expect(shown(wrapper)).toEqual(['yarn add @nuxt/ui'])
  })

  it('renders each tab panel attribute on a single element', async () => {
    const wrapper = await mountSuspended(Wrapper)

    const panels = wrapper.findAll('[role="tabpanel"]')
    const ids = panels.map(panel => panel.attributes('id'))

    expect(panels).toHaveLength(3)
    expect(new Set(ids).size).toBe(3)
    expect(wrapper.findAll('pre[role="tabpanel"]')).toHaveLength(0)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Wrapper)

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
