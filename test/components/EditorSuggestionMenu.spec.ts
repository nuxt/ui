import { describe, it, expect, vi, onTestFinished } from 'vitest'
import { axe } from 'vitest-axe'
import { flushPromises, mount } from '@vue/test-utils'
import { Editor, Node } from '@tiptap/vue-3'
import type { AnyExtension } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import Mention from '@tiptap/extension-mention'
import EditorSuggestionMenu from '../../src/runtime/components/EditorSuggestionMenu.vue'
import type { EditorSuggestionMenuItem } from '../../src/runtime/components/EditorSuggestionMenu.vue'
import EditorMentionMenu from '../../src/runtime/components/EditorMentionMenu.vue'
import EditorEmojiMenu from '../../src/runtime/components/EditorEmojiMenu.vue'
import { createHandlers } from '../../src/runtime/utils/editor'

function createEditor(focused = true, extensions: AnyExtension[] = []) {
  const element = document.body.appendChild(document.createElement('div'))
  const editor = new Editor({ element, extensions: [StarterKit, Mention, ...extensions] })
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
  const items: EditorSuggestionMenuItem[] = [
    { type: 'group', label: 'Style', items: [
      { kind: 'paragraph', label: 'Paragraph', icon: 'i-lucide-type' },
      { kind: 'heading', level: 1, label: 'Heading 1', icon: 'i-lucide-heading-1' }
    ] },
    { type: 'group', label: 'Insert', items: [
      { kind: 'horizontalRule', label: 'Divider' }
    ] },
    { type: 'separator' },
    { kind: 'blockquote', label: 'Quote' }
  ]

  it('renders an accessible listbox', async () => {
    const editor = createEditor()
    await mountMenu(EditorSuggestionMenu, { editor, items })

    const listbox = await open(editor, '/')
    expect(listbox.getAttribute('aria-label')).toBe('Suggestions')

    const groups = listbox.querySelectorAll('[role=group]')
    expect(groups).toHaveLength(2)
    expect([...groups].map(group => document.getElementById(group.getAttribute('aria-labelledby')!)?.textContent?.trim())).toEqual(['Style', 'Insert'])
    expect(listbox.querySelectorAll('[data-slot="trigger-menu-separator"]')).toHaveLength(1)
    expect(listbox.querySelectorAll('[role=option]')).toHaveLength(4)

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

    // Undo brings the trigger back, like a native field
    editor.commands.undo()
    expect(editor.state.doc.firstChild?.type.name).toBe('paragraph')
    expect(editor.state.doc.firstChild?.textContent).toBe('/')
  })
})

describe('trigger handlers', () => {
  // A button press took the focus: the view only has it back once something focuses it
  function createBlurredEditor() {
    const editor = createEditor(false)
    vi.spyOn(editor.view, 'focus').mockImplementation(() => {
      vi.mocked(editor.view.hasFocus).mockReturnValue(true)
    })
    return editor
  }

  it('opens the suggestion menu from the suggestion handler', async () => {
    const editor = createBlurredEditor()
    await mountMenu(EditorSuggestionMenu, { editor, items: [{ kind: 'paragraph', label: 'Paragraph' }] })

    createHandlers().suggestion.execute(editor).run()
    await vi.waitFor(() => expect(document.querySelector('[role=listbox]')?.getAttribute('aria-label')).toBe('Suggestions'))
  })

  it('opens the mention menu from the mention handler', async () => {
    const editor = createBlurredEditor()
    await mountMenu(EditorMentionMenu, { editor, items: [{ label: 'Benjamin Canac' }] })

    createHandlers().mention.execute(editor).run()
    await vi.waitFor(() => expect(document.querySelector('[role=listbox]')?.getAttribute('aria-label')).toBe('Mentions'))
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

  it('narrows the items as you type', async () => {
    const editor = createEditor()
    await mountMenu(EditorMentionMenu, { editor, items: [{ label: 'Benjamin Canac' }, { label: 'Romain Hamel' }] })

    await open(editor, '@')
    editor.commands.insertContent('rom')
    await vi.waitFor(() => expect([...document.querySelectorAll('[data-slot="trigger-menu-item"]')].map(item => item.textContent?.trim())).toEqual(['Romain Hamel']))
  })

  it('keeps a query with spaces open with spaces', async () => {
    const editor = createEditor()
    await mountMenu(EditorMentionMenu, { editor, spaces: true, items: [{ label: 'Benjamin Canac' }, { label: 'Romain Hamel' }] })

    await open(editor, '@')
    editor.commands.insertContent('benjamin c')
    await vi.waitFor(() => expect([...document.querySelectorAll('[data-slot="trigger-menu-item"]')].map(item => item.textContent?.trim())).toEqual(['Benjamin Canac']))
  })

  it('renders groups and separators', async () => {
    const editor = createEditor()
    await mountMenu(EditorMentionMenu, { editor, items: [
      { type: 'group', label: 'People', items: [{ label: 'Benjamin Canac' }, { id: 7, label: 'Romain Hamel' }] },
      { type: 'separator' },
      { label: 'Nuxt team' }
    ] })

    const listbox = await open(editor, '@')
    const groups = listbox.querySelectorAll('[role=group]')
    expect([...groups].map(group => document.getElementById(group.getAttribute('aria-labelledby')!)?.textContent?.trim())).toEqual(['People'])
    expect(listbox.querySelectorAll('[data-slot="trigger-menu-separator"]')).toHaveLength(1)
    expect(listbox.querySelectorAll('[role=option]')).toHaveLength(3)

    await choose('Romain Hamel')
    expect(editor.state.doc.firstChild!.firstChild!.attrs).toMatchObject({ id: '7', label: 'Romain Hamel' })
  })

  it('announces loading', async () => {
    const editor = createEditor()
    await mountMenu(EditorMentionMenu, { editor, loading: true, items: [{ label: 'Benjamin Canac' }] })

    await open(editor, '@')
    await vi.waitFor(() => expect([...document.querySelectorAll('[role=status]')].map(status => status.textContent?.trim())).toContain('Loading'))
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

  it('inserts a custom emoji as an emoji node by name', async () => {
    // The shape of Tiptap's Emoji extension node
    const EmojiNode = Node.create({
      name: 'emoji',
      inline: true,
      group: 'inline',
      addAttributes: () => ({ name: { default: null } }),
      renderHTML: ({ node }) => ['span', { 'data-type': 'emoji', 'data-name': node.attrs.name }]
    })
    const editor = createEditor(true, [EmojiNode])
    await mountMenu(EditorEmojiMenu, { editor, items: [{ name: 'octocat', shortcodes: ['octocat'], tags: [] }] })

    await open(editor, ':')
    await choose('octocat')

    const emoji = editor.state.doc.firstChild!.firstChild!
    expect(emoji.type.name).toBe('emoji')
    expect(emoji.attrs).toEqual({ name: 'octocat' })
  })

  it('inserts the shortcode of a custom emoji without the Emoji extension', async () => {
    const editor = createEditor()
    await mountMenu(EditorEmojiMenu, { editor, items: [{ name: 'octocat', shortcodes: ['octocat'], tags: [] }] })

    await open(editor, ':')
    await choose('octocat')

    expect(editor.getText()).toBe(':octocat: ')
  })

  it('shows 42 matches at most', async () => {
    const editor = createEditor()
    await mountMenu(EditorEmojiMenu, { editor, items: Array.from({ length: 60 }, (_, index) => ({ name: `face ${index}`, emoji: '😄', shortcodes: [`face_${index}`], tags: [] })) })

    await open(editor, ':')
    await vi.waitFor(() => expect(document.querySelectorAll('[data-slot="trigger-menu-item"]')).toHaveLength(42))
  })
})
