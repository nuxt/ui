import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SidebarInset from '../../src/runtime/components/SidebarInset.vue'
import { renderEach } from '../component-render'

describe('SidebarInset', () => {
  renderEach(SidebarInset, [
    // Props
    ['with as', { props: { as: 'section' } }],
    ['with breakpoint', { props: { breakpoint: 'md' as const } }],
    ['without transition', { props: { transition: false } }],
    ['with class', { props: { class: 'bg-elevated' } }],
    ['with ui', { props: { ui: { root: 'bg-elevated' } } }],
    // Slots
    ['with default slot', { slots: { default: () => 'Default slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(SidebarInset, {
      slots: {
        default: () => 'Default slot'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
