import { h } from 'vue'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import { Editor } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import EditorToolbar from '../../src/runtime/components/EditorToolbar.vue'
import type { EditorToolbarItem } from '../../src/runtime/components/EditorToolbar.vue'

describe('EditorToolbar', () => {
  const items: EditorToolbarItem[] = [{
    'icon': 'i-lucide-heading',
    'aria-label': 'Headings',
    'menu': {
      content: { align: 'start' }
    },
    'items': [{
      kind: 'heading',
      level: 1,
      icon: 'i-lucide-heading-1',
      label: 'Heading 1'
    }, {
      kind: 'heading',
      level: 2,
      icon: 'i-lucide-heading-2',
      label: 'Heading 2'
    }, {
      kind: 'heading',
      level: 3,
      icon: 'i-lucide-heading-3',
      label: 'Heading 3'
    }, {
      kind: 'heading',
      level: 4,
      icon: 'i-lucide-heading-4',
      label: 'Heading 4'
    }]
  }, {
    type: 'separator'
  }, {
    'kind': 'mark',
    'mark': 'bold',
    'icon': 'i-lucide-bold',
    'aria-label': 'Bold'
  }, {
    'kind': 'mark',
    'mark': 'italic',
    'icon': 'i-lucide-italic',
    'aria-label': 'Italic'
  }, {
    'kind': 'mark',
    'mark': 'underline',
    'icon': 'i-lucide-underline',
    'aria-label': 'Underline'
  }, {
    'kind': 'mark',
    'mark': 'strike',
    'icon': 'i-lucide-strikethrough',
    'aria-label': 'Strikethrough'
  }, {
    'kind': 'mark',
    'mark': 'code',
    'icon': 'i-lucide-code',
    'aria-label': 'Code'
  }]
  const props = { editor: { registerPlugin: vi.fn() } as unknown as Editor, items }

  renderEach(EditorToolbar, [
    // Props
    ['with as', { props: { ...props, as: 'section' } }],
    ['with layout bubble', { props: { ...props, layout: 'bubble' } }],
    ['with layout floating', { props: { ...props, layout: 'floating' } }],
    ['with class', { props: { ...props, class: 'overflow-x-auto' } }],
    ['with ui', { props: { ...props, ui: { separator: 'bg-default' } } }],
    // Slots
    ['with item slot', { props, slots: { item: () => h('button', { type: 'button' }, 'Item slot') } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(EditorToolbar, {
      props
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('exposes pressed state for formatting buttons as the selection changes', async ({ onTestFinished }) => {
    const editor = new Editor({
      content: '<p>Plain <a href="https://example.com"><strong><em>Styled</em></strong></a></p>',
      extensions: [StarterKit]
    })
    onTestFinished(() => editor.destroy())

    const wrapper = await mountSuspended(EditorToolbar, {
      props: {
        editor,
        items: [
          { kind: 'mark', mark: 'bold', label: 'Bold' },
          { kind: 'mark', mark: 'italic', tooltip: { text: 'Italic' } },
          { kind: 'link', label: 'Link' },
          { kind: 'undo', label: 'Undo' },
          { 'aria-label': 'Link options', 'items': [{ kind: 'link', label: 'Link' }] }
        ]
      }
    })
    onTestFinished(() => wrapper.unmount())

    const [bold, italic, link, undo, menu] = wrapper.findAll('[role=toolbar] button')
    const expectPressed = (states: string[]) => vi.waitFor(() => {
      expect([bold, italic, link].map(button => button!.attributes('aria-pressed'))).toEqual(states)
    })

    editor.commands.setTextSelection({ from: 1, to: 6 })
    await expectPressed(['false', 'false', 'false'])

    editor.commands.setTextSelection({ from: 7, to: 13 })
    await expectPressed(['true', 'true', 'true'])
    expect(undo!.attributes('aria-pressed')).toBeUndefined()
    expect(menu!.attributes('aria-pressed')).toBeUndefined()

    // A toggle is pressed or not: a selection that is partly a link isn't one
    editor.commands.setTextSelection({ from: 1, to: 13 })
    await expectPressed(['false', 'false', 'false'])

    editor.commands.setTextSelection(9)
    editor.commands.unsetMark('link')
    expect(editor.getAttributes('link').href).toBe('https://example.com')
    await expectPressed(['true', 'true', 'false'])
  })

  it('runs the command of a toggle and of a checkbox row', async ({ onTestFinished }) => {
    const editor = new Editor({ content: '<p>Text</p>', extensions: [StarterKit] })
    onTestFinished(() => editor.destroy())
    editor.commands.setTextSelection({ from: 1, to: 5 })

    const wrapper = await mountSuspended(EditorToolbar, {
      props: {
        editor,
        items: [
          { kind: 'mark', mark: 'bold', label: 'Bold' },
          { label: 'Headings', items: [{ kind: 'heading', level: 1, label: 'Heading 1' }, { kind: 'heading', level: 2, label: 'Heading 2' }] }
        ]
      },
      attachTo: document.body
    })
    onTestFinished(() => wrapper.unmount())

    await wrapper.find('[data-slot="toggle"]').trigger('click')
    expect(editor.isActive('bold')).toBe(true)

    await wrapper.find('[data-slot="toolbar-button"]').trigger('click')
    await flushPromises()
    const rows = [...document.body.querySelectorAll<HTMLElement>('[role="menuitemcheckbox"]')]
    expect(rows.map(row => row.getAttribute('aria-checked'))).toEqual(['false', 'false'])

    rows[1]!.click()
    await flushPromises()
    expect(editor.isActive('heading', { level: 2 })).toBe(true)
    // The menu shows the label of its active command
    expect(wrapper.find('[data-slot="toolbar-button"]').text()).toBe('Heading 2')
  })

  it('runs the own onClick of a button, pending while its Promise is', async ({ onTestFinished }) => {
    const editor = new Editor({ content: '<p>Text</p>', extensions: [StarterKit] })
    onTestFinished(() => editor.destroy())

    let resolve!: () => void
    const onClick = vi.fn(() => new Promise<void>((done) => {
      resolve = done
    }))
    const wrapper = await mountSuspended(EditorToolbar, { props: { editor, items: [{ label: 'Save', onClick }] } })

    await wrapper.find('[data-slot="toolbar-button"]').trigger('click')
    await flushPromises()
    expect(onClick).toHaveBeenCalledOnce()
    expect(wrapper.find('[data-slot="toolbar-button"]').attributes('data-pending')).toBe('')

    resolve()
    await flushPromises()
    expect(wrapper.find('[data-slot="toolbar-button"]').attributes('data-pending')).toBeUndefined()
  })

  it('passes orientation and disabled to the toolbar', async ({ onTestFinished }) => {
    const editor = new Editor({ content: '<p>Text</p>', extensions: [StarterKit] })
    onTestFinished(() => editor.destroy())

    const wrapper = await mountSuspended(EditorToolbar, {
      props: { editor, orientation: 'vertical', disabled: true, items: [{ label: 'Save' }] }
    })

    expect(wrapper.find('[role="toolbar"]').attributes('aria-orientation')).toBe('vertical')
    expect(wrapper.find('[data-slot="toolbar-button"]').attributes('aria-disabled')).toBe('true')
  })

  it('wraps the arrow keys unless loop is false', async ({ onTestFinished }) => {
    const editor = new Editor({ content: '<p>Text</p>', extensions: [StarterKit] })
    onTestFinished(() => editor.destroy())

    for (const [loop, expected] of [[undefined, 'First'], [false, 'Last']] as const) {
      const wrapper = await mountSuspended(EditorToolbar, {
        props: { editor, ...(loop === undefined ? {} : { loop }), items: [{ label: 'First' }, { label: 'Last' }] },
        attachTo: document.body
      })
      const buttons = wrapper.findAll('[data-slot="toolbar-button"]')
      ;(buttons[1]!.element as HTMLElement).focus()
      await buttons[1]!.trigger('keydown', { key: 'ArrowRight' })
      expect(document.activeElement?.textContent?.trim()).toBe(expected)
      wrapper.unmount()
    }
  })

  it('disables a menu when every row in it is', async ({ onTestFinished }) => {
    const editor = new Editor({ content: '<p>Text</p>', extensions: [StarterKit], editable: false })
    onTestFinished(() => editor.destroy())

    const wrapper = await mountSuspended(EditorToolbar, {
      props: { editor, items: [{ label: 'Headings', items: [{ kind: 'heading', level: 1, label: 'Heading 1' }] }] }
    })

    expect(wrapper.find('[data-slot="toolbar-button"]').attributes('aria-disabled')).toBe('true')
  })

  describe('accessible name', () => {
    // A tooltip is a pointer-hover affordance only: it never reaches assistive technology,
    // so an icon-only button configured the documented way must still be named.
    it('names icon-only buttons from their tooltip', async () => {
      const wrapper = await mountSuspended(EditorToolbar, {
        props: {
          editor: { registerPlugin: vi.fn() } as unknown as Editor,
          items: [{
            kind: 'mark',
            mark: 'bold',
            icon: 'i-lucide-bold',
            tooltip: { text: 'Bold' }
          }, {
            'kind': 'mark',
            'mark': 'italic',
            'icon': 'i-lucide-italic',
            'tooltip': { text: 'Italic' },
            'aria-label': 'Italic text'
          }, {
            kind: 'mark',
            mark: 'underline',
            icon: 'i-lucide-underline',
            label: 'Underline',
            tooltip: { text: 'Underline' }
          }, {
            kind: 'mark',
            mark: 'strike',
            icon: 'i-lucide-strikethrough'
          }]
        }
      })

      const buttons = wrapper.findAll('[role=toolbar] button')
      expect(buttons).toHaveLength(4)

      expect(buttons[0]!.attributes('aria-label')).toBe('Bold')
      // An author-supplied name wins over the tooltip.
      expect(buttons[1]!.attributes('aria-label')).toBe('Italic text')
      // A visible label already names the button, so it is not relabelled on top of its text.
      expect(buttons[2]!.attributes('aria-label')).toBeUndefined()
      expect(buttons[2]!.text()).toContain('Underline')
      // Nothing to derive a name from.
      expect(buttons[3]!.attributes('aria-label')).toBeUndefined()
    })

    it('names menu triggers from their tooltip', async () => {
      const wrapper = await mountSuspended(EditorToolbar, {
        props: {
          editor: { registerPlugin: vi.fn() } as unknown as Editor,
          items: [{
            icon: 'i-lucide-heading',
            tooltip: { text: 'Headings' },
            items: [{ kind: 'heading', level: 1, icon: 'i-lucide-heading-1', label: 'Heading 1' }]
          }]
        }
      })

      expect(wrapper.find('[role=toolbar] button').attributes('aria-label')).toBe('Headings')
    })
  })
})
