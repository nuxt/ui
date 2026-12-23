import { describe, expect, it, onTestFinished, vi } from 'vitest'
import { Editor } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import Mention from '@tiptap/extension-mention'
import type { EditorChange } from '@ui-sdk/vue/trigger-menu'
import { editorAdapter } from '../../src/runtime/composables/useEditorMenu'

function createEditor(content = '<p>Hello</p>', focused = true) {
  const element = document.body.appendChild(document.createElement('div'))
  const editor = new Editor({ element, content, extensions: [StarterKit, Mention] })
  // happy-dom never focuses a contenteditable, so ProseMirror is told it has the focus
  vi.spyOn(editor.view, 'hasFocus').mockReturnValue(focused)
  onTestFinished(() => {
    editor.destroy()
    element.remove()
  })
  return editor
}

describe('editorAdapter', () => {
  it('reads nothing while unfocused', () => {
    const adapter = editorAdapter(createEditor('<p>Hello</p>', false))
    expect(adapter.textBefore(10)).toBeNull()
    expect(adapter.selection()).toBeNull()
  })

  it('reads the text before the caret, from the start of its block as a new line', () => {
    const editor = createEditor('<p>First</p><p>Hello</p>')
    const adapter = editorAdapter(editor)
    editor.commands.focus('end')

    const caret = editor.state.selection.head
    expect(adapter.selection()).toEqual({ start: caret, end: caret })
    // The second paragraph starts at 8: its text is "Hello", and the block start reads as a new line
    expect(adapter.textBefore(50)).toEqual({ text: '\nHello', offset: 7 })
    expect(adapter.textBefore(3)).toEqual({ text: 'llo', offset: caret - 3 })
  })

  it('reads a mention as one character', () => {
    const editor = createEditor('<p>Hi <span data-type="mention" data-id="ben" data-label="Benjamin"></span> there</p>')
    const adapter = editorAdapter(editor)
    editor.commands.focus('end')

    expect(adapter.textBefore(50)?.text).toBe('\nHi ￼ there')
  })

  it('replaces a range with text as one undo step', () => {
    const editor = createEditor('<p>Hi :smi</p>')
    const adapter = editorAdapter(editor)
    editor.commands.focus('end')

    const end = editor.state.selection.head
    adapter.replace({ start: end - 4, end }, '😄')
    expect(editor.getText()).toBe('Hi 😄')
    expect(editor.state.selection.head).toBe(end - 4 + '😄'.length)
  })

  it('replaces a range with a mention node and a space', () => {
    const editor = createEditor('<p>Hi @ben</p>')
    const adapter = editorAdapter(editor)
    editor.commands.focus('end')

    const end = editor.state.selection.head
    adapter.replace({ start: end - 4, end }, { type: 'mention', value: 'benjamin', label: 'Benjamin', data: { mentionSuggestionChar: '@' } })

    const mention = editor.state.doc.firstChild!.child(1)
    expect(mention.type.name).toBe('mention')
    expect(mention.attrs).toMatchObject({ id: 'benjamin', label: 'Benjamin', mentionSuggestionChar: '@' })
    expect(editor.getText()).toBe('Hi @Benjamin ')
  })

  it('falls back to the label for a token the schema has no node for', () => {
    const editor = createEditor('<p>#gen</p>')
    const adapter = editorAdapter(editor)
    editor.commands.focus('end')

    const end = editor.state.selection.head
    adapter.replace({ start: end - 4, end }, { type: 'channel', value: 'general', label: '#general' })
    expect(editor.getText()).toBe('#general ')
  })

  it('reports edits, and its own as a program\'s', () => {
    const editor = createEditor('<p></p>')
    const adapter = editorAdapter(editor)
    const changes: EditorChange[] = []
    onTestFinished(adapter.subscribe(change => changes.push(change)))

    editor.commands.focus()
    editor.commands.insertContent('@')
    expect(changes.find(change => change.type === 'input')).toMatchObject({ type: 'input', inserted: '@', range: { start: 1, end: 1 }, user: true })

    changes.length = 0
    adapter.replace({ start: 1, end: 2 }, 'x')
    expect(changes.find(change => change.type === 'input')).toMatchObject({ inserted: 'x', user: false })
    expect(changes.some(change => change.type === 'selection')).toBe(true)
  })

  it('stops reporting once cleaned up', () => {
    const editor = createEditor('<p></p>')
    const adapter = editorAdapter(editor)
    const changes: EditorChange[] = []
    adapter.subscribe(change => changes.push(change))()

    editor.commands.focus()
    editor.commands.insertContent('@')
    expect(changes).toEqual([])
  })
})
