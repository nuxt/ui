# Editor Layout

Build a rich text editor with toolbars, slash commands, mentions, and drag-and-drop.

## When to use

- Note-taking apps, CMS editors
- Collaborative editing interfaces
- Any rich text editing need (supports JSON, HTML, and Markdown)

## Component tree

```
UEditor
├── UEditorToolbar (fixed / bubble / floating)
├── UEditorDragHandle
├── UEditorSuggestionMenu
├── UEditorMentionMenu
└── UEditorEmojiMenu
```

## Toolbar modes

```vue
<!-- Fixed (default) — always visible at top -->
<UEditorToolbar :editor="editor" />

<!-- Bubble — appears on text selection -->
<UEditorToolbar :editor="editor" layout="bubble" />

<!-- Floating — appears on empty lines -->
<UEditorToolbar :editor="editor" layout="floating" />
```

## Going further

- [Editor](https://ui.nuxt.com/docs/components/editor): content types, handlers, extensions and the menus.
- [Editor guide](https://ui.nuxt.com/templates/editor): a full editor step by step.
