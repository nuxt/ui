import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import type { Editor } from '@tiptap/vue-3'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import EditorDragHandle from '../../src/runtime/components/EditorDragHandle.vue'

describe('EditorDragHandle', () => {
  const props = { editor: { registerPlugin: vi.fn() } as unknown as Editor }

  renderEach(EditorDragHandle, [
    // Props
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'items-start' } }],
    ['with ui', { props: { ...props, ui: { handle: 'px-4' } } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Default slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(EditorDragHandle, {
      props
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('names the handle button', async () => {
    const wrapper = await mountSuspended(EditorDragHandle, { props })

    expect(wrapper.find('[data-slot="editor-drag-handle-handle"]').attributes('aria-label')).toBe('Drag to move')
  })

  it('lets an aria-label replace the name', async () => {
    const wrapper = await mountSuspended(EditorDragHandle, { props, attrs: { 'aria-label': 'Move block' } })

    expect(wrapper.find('[data-slot="editor-drag-handle-handle"]').attributes('aria-label')).toBe('Move block')
  })
})
