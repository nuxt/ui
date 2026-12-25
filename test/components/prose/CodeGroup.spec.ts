import { defineComponent, h } from 'vue'
import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import CodeGroup from '../../../src/runtime/components/prose/CodeGroup.vue'
import Pre from '../../../src/runtime/components/prose/Pre.vue'

const Wrapper = defineComponent({
  setup() {
    return () => h(CodeGroup, null, {
      default: () => ['pnpm', 'npm'].map(filename =>
        h(Pre, { filename }, () => `${filename} install`))
    })
  }
})

describe('CodeGroup', () => {
  it('renders each tab panel attribute on a single element', async () => {
    const wrapper = await mountSuspended(Wrapper)

    const panels = wrapper.findAll('[role="tabpanel"]')
    const ids = panels.map(panel => panel.attributes('id'))

    expect(panels).toHaveLength(2)
    expect(new Set(ids).size).toBe(2)
    expect(wrapper.findAll('pre[role="tabpanel"]')).toHaveLength(0)
  })

  it('keeps its selection when the synced tab does not exist', async () => {
    const managers = ['pnpm', 'yarn', 'npm', 'bun']
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        return () => [managers, managers.slice(0, 3)].map(filenames => h(CodeGroup, { sync: 'code-group-spec' }, {
          default: () => filenames.map(filename => h(Pre, { filename }, () => `${filename} install`))
        }))
      }
    }))

    const tabs = wrapper.findAll('[role="tab"]')
    const selected = () => wrapper.findAll('[role="tab"][aria-selected="true"]').map(tab => tab.text())

    await tabs[1]!.trigger('mousedown', { button: 0 })
    expect(selected()).toEqual(['yarn', 'yarn'])

    await tabs[3]!.trigger('mousedown', { button: 0 })
    expect(selected()).toEqual(['bun', 'yarn'])
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Wrapper)

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
