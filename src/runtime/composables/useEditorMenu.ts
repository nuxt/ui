import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import type { Editor } from '@tiptap/vue-3'
import type { Node as ProseMirrorNode } from '@tiptap/pm/model'
import type { Transaction } from '@tiptap/pm/state'
import { TextSelection } from '@tiptap/pm/state'
import { closeHistory } from '@tiptap/pm/history'
import type { EditorChange, TextEditorAdapter, TokenInsert } from '@ui-sdk/vue/trigger-menu'

// A leaf reads as one character so offsets stay ProseMirror positions: a hard break is a new line, a mention or an image is a token
function leafText(node: ProseMirrorNode) {
  return node.type.name === 'hardBreak' ? '\n' : '￼'
}

/**
 * The Tiptap editor as UI SDK's `TextEditorAdapter`, for a `TriggerMenu` to read and write it.
 * An offset is a ProseMirror position. The text before the caret stops at its block, which reads as
 * the start of a line, so a trigger at the start of a paragraph matches.
 */
export function editorAdapter(editor: Editor): TextEditorAdapter {
  const view = () => editor.isDestroyed ? undefined : editor.view
  // Our own edits are a program's, never the user's, so they never open a menu
  let programmatic = false

  function dispatch(tr: Transaction) {
    programmatic = true
    try {
      view()?.dispatch(tr)
    } finally {
      programmatic = false
    }
  }

  return {
    get element() {
      return view()?.dom
    },
    tokens: true,
    textBefore(length) {
      if (!view()?.hasFocus()) {
        return null
      }

      const { $head, empty } = editor.state.selection
      if (!empty || !$head.parent.inlineContent) {
        return null
      }

      const start = $head.start()
      const from = Math.max(start, $head.pos - length)
      const text = editor.state.doc.textBetween(from, $head.pos, '\n', leafText)

      // The start of a block is the start of a line
      return from === start && from > 0 ? { text: `\n${text}`, offset: from - 1 } : { text, offset: from }
    },
    selection() {
      if (!view()?.hasFocus()) {
        return null
      }

      const { from, to } = editor.state.selection
      return { start: from, end: to }
    },
    rectAt(offset) {
      const current = view()
      if (!current) {
        return null
      }

      const pos = Math.min(Math.max(offset, 0), editor.state.doc.content.size)
      try {
        const { left, right, top, bottom } = current.coordsAtPos(pos)
        return { x: left, y: top, width: right - left, height: bottom - top }
      } catch {
        return null
      }
    },
    replace(range, content) {
      const { schema } = editor.state
      const tr = editor.state.tr

      if (typeof content === 'string') {
        tr.insertText(content, range.start, range.end)
      } else {
        const token = content as TokenInsert
        const type = schema.nodes[token.type]

        if (type) {
          const node = type.create({ id: token.value, label: token.label, ...token.data })
          tr.replaceWith(range.start, range.end, [node, schema.text(' ')])
          tr.setSelection(TextSelection.create(tr.doc, range.start + node.nodeSize + 1))
        } else {
          // An editor without this kind of node gets the text it reads as
          tr.insertText(`${token.label} `, range.start, range.end)
        }
      }

      // One undoable step, apart from the typing before it
      dispatch(closeHistory(tr).scrollIntoView())
      view()?.focus()
    },
    subscribe(listener) {
      const emit = (change: EditorChange) => listener(change)

      function onTransaction({ transaction }: { transaction: Transaction }) {
        if (transaction.docChanged) {
          const user = !programmatic && !!view()?.hasFocus() && !transaction.getMeta('y-sync$') && !transaction.getMeta('preventUpdate')

          transaction.mapping.maps.forEach((map, index) => {
            const doc = transaction.docs[index + 1] ?? transaction.doc
            map.forEach((oldStart, oldEnd, newStart, newEnd) => {
              emit({ type: 'input', range: { start: oldStart, end: oldEnd }, inserted: doc.textBetween(newStart, newEnd, '\n', leafText), user })
            })
          })
        }

        if (transaction.docChanged || transaction.selectionSet) {
          emit({ type: 'selection' })
        }
      }

      const onFocus = () => emit({ type: 'selection' })
      const onCompositionStart = () => emit({ type: 'compositionstart' })
      const onCompositionEnd = () => emit({ type: 'compositionend' })

      editor.on('transaction', onTransaction)
      editor.on('focus', onFocus)
      editor.on('blur', onFocus)
      const dom = view()?.dom
      dom?.addEventListener('compositionstart', onCompositionStart)
      dom?.addEventListener('compositionend', onCompositionEnd)

      return () => {
        editor.off('transaction', onTransaction)
        editor.off('focus', onFocus)
        editor.off('blur', onFocus)
        dom?.removeEventListener('compositionstart', onCompositionStart)
        dom?.removeEventListener('compositionend', onCompositionEnd)
      }
    },
    composing() {
      return !!view()?.composing
    }
  }
}

/**
 * The adapter of an editor that may come later, like the one `UEditor` hands its default slot.
 */
export function useEditorMenu(editor: MaybeRefOrGetter<Editor | undefined>) {
  return computed(() => {
    const current = toValue(editor)
    return current && !current.isDestroyed ? editorAdapter(current) : undefined
  })
}
