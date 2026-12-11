import { describe, it, expect, vi, onTestFinished } from 'vitest'
import { axe } from 'vitest-axe'
import { flushPromises, mount } from '@vue/test-utils'
import { Editor } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import Mention from '@tiptap/extension-mention'
import EditorSuggestionMenu from '../../src/runtime/components/EditorSuggestionMenu.vue'
import EditorMentionMenu from '../../src/runtime/components/EditorMentionMenu.vue'
import EditorEmojiMenu from '../../src/runtime/components/EditorEmojiMenu.vue'

function createEditor(focused = true) {
  const element = document.body.appendChild(document.createElement('div'))
  const editor = new Editor({ element, extensions: [StarterKit, Mention] })
  // happy-dom never focuses a contenteditable, so ProseMirror is told it has the focus
  vi.spyOn(editor.view, 'hasFocus').mockReturnValue(focused)
  onTestFinished(() => {
    editor.destroy()
    element.remove()
  })
  return editor
}

async function mountMenu(component: any, props: Record<string, any>) {
  const wrapper = mount(component, { attachTo: document.body, props })
  onTestFinished(() => wrapper.unmount())
  await flushPromises()
  return wrapper
}

// Types the trigger in the editor, the way the toolbar's buttons do, and waits for the list
async function open(editor: Editor, text: string) {
  editor.commands.focus()
  editor.commands.insertContent(text)
  return vi.waitFor(() => {
    const el = document.querySelector('[role=listbox]')
    expect(el).not.toBeNull()
    return el as HTMLElement
  })
}

function choose(label: string) {
  const item = [...document.querySelectorAll<HTMLElement>('[data-slot="trigger-menu-item"]')].find(item => item.textContent?.includes(label))!
  item.click()
  return flushPromises()
}

describe('EditorSuggestionMenu', () => {
  const items = [[
    { type: 'label' as const, label: 'Style' },
    { kind: 'paragraph' as const, label: 'Paragraph', icon: 'i-lucide-type' },
    { kind: 'heading' as const, level: 1 as const, label: 'Heading 1', icon: 'i-lucide-heading-1' }
  ], [
    { type: 'label' as const, label: 'Insert' },
    { kind: 'horizontalRule' as const, label: 'Divider' },
    { type: 'separator' as const },
    { kind: 'blockquote' as const, label: 'Quote' }
  ]]

  it('renders an accessible listbox', async () => {
    const editor = createEditor()
    await mountMenu(EditorSuggestionMenu, { editor, items })

    const listbox = await open(editor, '/')
    expect(listbox.getAttribute('aria-label')).toBe('Suggestions')

    const groups = listbox.querySelectorAll('[role=group]')
    expect(groups).toHaveLength(3)
    expect([...groups].map(group => document.getElementById(group.getAttribute('aria-labelledby')!)?.textContent?.trim())).toEqual(['Style', 'Insert', undefined])

    expect(await axe(listbox)).toHaveNoViolations()
  })

  it('runs the command of the item in place of the trigger', async () => {
    const editor = createEditor()
    await mountMenu(EditorSuggestionMenu, { editor, items })

    await open(editor, '/')
    // The first item is highlighted, so Enter runs it
    await vi.waitFor(() => expect(document.querySelector('[data-slot="trigger-menu-item"][data-highlighted]')?.textContent).toContain('Paragraph'))
    await choose('Heading 1')

    expect(editor.state.doc.firstChild?.type.name).toBe('heading')
    expect(editor.state.doc.firstChild?.textContent).toBe('')
  })
})

describe('EditorMentionMenu', () => {
  it('inserts a mention node', async () => {
    const editor = createEditor()
    await mountMenu(EditorMentionMenu, { editor, items: [{ id: 'benjamincanac', label: 'Benjamin Canac' }, { label: 'Romain Hamel' }] })

    const listbox = await open(editor, '@')
    expect(listbox.getAttribute('aria-label')).toBe('Mentions')
    await choose('Benjamin Canac')

    const mention = editor.state.doc.firstChild!.firstChild!
    expect(mention.type.name).toBe('mention')
    expect(mention.attrs).toMatchObject({ id: 'benjamincanac', label: 'Benjamin Canac', mentionSuggestionChar: '@' })
  })

  it('emits queryChange', async () => {
    const editor = createEditor()
    const wrapper = await mountMenu(EditorMentionMenu, { editor, items: [{ label: 'Benjamin Canac' }] })

    await open(editor, '@')
    editor.commands.insertContent('ben')
    await vi.waitFor(() => expect(wrapper.emitted('queryChange')?.at(-1)?.[0]).toBe('ben'))
  })
})

describe('EditorEmojiMenu', () => {
  const items = [
    { name: 'smile', emoji: '😄', shortcodes: ['smile'], tags: ['happy'] },
    { name: 'heart', emoji: '❤️', shortcodes: ['heart'], tags: ['love'] }
  ]

  it('matches tags and inserts the emoji', async () => {
    const editor = createEditor()
    await mountMenu(EditorEmojiMenu, { editor, items })

    const listbox = await open(editor, ':')
    expect(listbox.getAttribute('aria-label')).toBe('Emojis')

    editor.commands.insertContent('love')
    await vi.waitFor(() => expect([...document.querySelectorAll('[data-slot="trigger-menu-item"]')].map(item => item.textContent?.trim())).toEqual(['❤️heart']))
    await choose('heart')

    expect(editor.getText()).toBe('❤️')
  })

  it('shows 42 matches at most', async () => {
    const editor = createEditor()
    await mountMenu(EditorEmojiMenu, { editor, items: Array.from({ length: 60 }, (_, index) => ({ name: `face ${index}`, emoji: '😄', shortcodes: [`face_${index}`], tags: [] })) })

    await open(editor, ':')
    await vi.waitFor(() => expect(document.querySelectorAll('[data-slot="trigger-menu-item"]')).toHaveLength(42))
  })
})
