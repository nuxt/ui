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

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Wrapper)

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
