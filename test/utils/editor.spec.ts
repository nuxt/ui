import { describe, it, expect, onTestFinished } from 'vitest'
import { Editor } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import { mapEditorItems } from '../../src/runtime/utils/editor'

function createEditor(content: string) {
  const editor = new Editor({ content, extensions: [StarterKit] })
  onTestFinished(() => editor.destroy())
  return editor
}

describe('mapEditorItems', () => {
  it('maps a kind with a state to a checkbox row', () => {
    const editor = createEditor('<h2>Title</h2>')
    editor.commands.setTextSelection(2)

    const [group] = mapEditorItems(editor, [{
      type: 'group',
      label: 'Turn into',
      items: [
        { kind: 'heading', level: 1, label: 'Heading 1' },
        { kind: 'heading', level: 2, label: 'Heading 2' }
      ]
    }])

    expect(group.items.map((row: any) => [row.type, row.value, row.checked])).toEqual([
      ['checkbox', 'heading-1', false],
      ['checkbox', 'heading-2', true]
    ])

    group.items[0].onCheckedChange(true)
    expect(editor.isActive('heading', { level: 1 })).toBe(true)
  })

  it('maps any other kind to an action row', () => {
    const editor = createEditor('<p>Text</p>')

    const [row] = mapEditorItems(editor, [{ kind: 'clearFormatting', label: 'Reset formatting' }])

    expect(row.type).toBeUndefined()
    expect(row.checked).toBeUndefined()
    expect(row.active).toBeUndefined()
    expect(typeof row.onSelect).toBe('function')
  })

  it('keeps separators and rows without a kind', () => {
    const editor = createEditor('<p>Text</p>')

    expect(mapEditorItems(editor, [{ type: 'separator' }, { label: 'Copy' }])).toEqual([{ type: 'separator' }, { label: 'Copy' }])
  })
})
