import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Pre from '../../../src/runtime/components/prose/Pre.vue'

describe('Pre', () => {
  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Pre, {
      props: { filename: 'nuxt.config.ts', code: 'export default {}' },
      slots: { default: () => 'export default {}' }
    })
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('places the copy button in the header and keeps room for it', async () => {
    const wrapper = await mountSuspended(Pre, {
      props: { filename: 'nuxt.config.ts', code: 'export default {}' },
      slots: { default: () => 'export default {}' }
    })
    expect(wrapper.find('button').classes()).toEqual(expect.arrayContaining(['top-2', 'inset-e-2']))
    expect(wrapper.find('pre').classes()).toEqual(expect.arrayContaining(['pe-10', '**:[.line.highlight]:-mx-4', '**:[.line.highlight]:-me-10', '**:[.line.highlight]:pe-10']))
  })

  it('places the copy button on the first line without a filename', async () => {
    const wrapper = await mountSuspended(Pre, {
      props: { code: 'export default {}' },
      slots: { default: () => 'export default {}' }
    })
    expect(wrapper.find('button').classes()).toEqual(expect.arrayContaining(['top-3', 'inset-e-3']))
  })

  it('keeps no room without a copy button', async () => {
    const wrapper = await mountSuspended(Pre, {
      props: { copy: false },
      slots: { default: () => 'export default {}' }
    })
    expect(wrapper.find('button').exists()).toBe(false)
    expect(wrapper.find('pre').classes()).not.toContain('pe-10')
  })
})
