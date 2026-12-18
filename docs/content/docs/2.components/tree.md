---
description: A tree view to display and interact with hierarchical data.
category: data
keywords:
  - file tree
  - hierarchy
  - folder tree
  - treeview
links:
  - label: Tree
    icon: i-custom-ui-sdk
    to: https://ui-sdk.dev/docs/vue/components/tree
  - label: GitHub
    icon: i-simple-icons-github
    to: https://github.com/nuxt/ui/blob/v5/src/runtime/components/Tree.vue
---

## Usage

Use the Tree component to display a hierarchical structure of items.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  defaultExpanded: ['app', 'app/components']
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

::note
Give the Tree an `aria-label` or `aria-labelledby` attribute to name it. Every attribute lands on the root element.
::

::tip
The Tree has one tab stop. :kbd{value="tab"} enters at the current item, the selected item or the first item. :kbd{value="arrowup"} and :kbd{value="arrowdown"} move between the items that show, :kbd{value="arrowright"} expands a branch then enters it, :kbd{value="arrowleft"} collapses it then goes to its parent. With :kbd{value="alt"}, :kbd{value="arrowright"} and :kbd{value="arrowleft"} expand or collapse a branch and all its descendants. :kbd{value="home"} and :kbd{value="end"} move to the first and last items, :kbd{value="*"} expands the branches beside the focused item and typing moves to the next item whose label starts with the text. In right-to-left text, left and right swap.
::

### Items

Use the `items` prop as an array of objects with the following properties:

- `value: string`{lang="ts-type"}
- `label?: string`{lang="ts-type"}
- `icon?: string`{lang="ts-type"}
- [`trailingIcon?: string`{lang="ts-type"}](#trailing-icon)
- [`disabled?: boolean`{lang="ts-type"}](#disabled)
- `children?: TreeItem[]`{lang="ts-type"}
- [`keepMounted?: boolean`{lang="ts-type"}](#keep-mounted)
- [`hiddenUntilFound?: boolean`{lang="ts-type"}](#hidden-until-found)
- [`slot?: string`{lang="ts-type"}](#with-custom-slot)
- `class?: any`{lang="ts-type"}
- `ui?: { item?: ClassNameValue, label?: ClassNameValue, checkbox?: ClassNameValue, itemIcon?: ClassNameValue, itemText?: ClassNameValue, itemTrailing?: ClassNameValue, itemTrailingIcon?: ClassNameValue, indicator?: ClassNameValue, group?: ClassNameValue }`{lang="ts-type"}

The `data-*` attributes of an item, like `data-testid`, go to the element its `class` goes to, its label. Its other `aria-*` attributes go to its `treeitem`, the element that takes the focus. Its `aria-label` stays on the label, which names the `treeitem`.

You can pass any property from the [Link](/docs/components/link#api) component such as `to`, `target`, etc. to [render an item as a link](#with-links).

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  defaultExpanded: ['app', 'app/components']
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

::tip
The `value` of an item identifies it in the selection, the expanded branches and the checked items. It is a string, unique in the whole tree: a path such as `app/components/Card.vue` works well. An item with `children`, even empty, is a branch.
::

### Paths

Use the `paths` prop instead of `items` to build a file tree from a list of paths. Folders become branches and come before files, a path ending in `/` is an empty folder. The `value` of each item is its path.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - paths
  - defaultExpanded
props:
  paths:
    - 'app/app.vue'
    - 'app/pages/index.vue'
    - 'app/pages/about.vue'
    - 'public/'
    - 'nuxt.config.ts'
    - 'package.json'
  defaultExpanded: ['app', 'app/pages']
  class: 'w-60'
---
::

### Mode

Use the `mode` prop to choose how many items can be selected: `single` by default, `multiple` for several, or `none` for a tree that only navigates or runs actions.

With `multiple`, a press with :kbd{value="mod"} toggles one item, :kbd{value="shift"} extends a range from the last item chosen, and :kbd{value="mod"} :kbd{value="A"} selects the items that show.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  mode: multiple
  defaultExpanded: ['app', 'app/components']
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

::tip
With `multiple`, :kbd{value="mod"} + click toggles an item, :kbd{value="shift"} + click and :kbd{value="shift"} + :kbd{value="arrowdown"} extend a range, and :kbd{value="mod"} + :kbd{value="a"} selects the items that show.
::

### Activation

Use the `activation` prop to select the focused item as the arrow keys move, with `automatic`. With `manual`, the default, :kbd{value="enter"}, :kbd{value="space"} or a press selects it.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  activation: automatic
  defaultExpanded: ['app', 'app/components']
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

### Expand on Press

Pressing a branch expands or collapses it. Set the `expand-on-press` prop to `false` to only select it, the chevron and the arrow keys still expand it.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  expandOnPress: false
  defaultExpanded: ['app', 'app/components']
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

### Checkable

Use the `checkable` prop to show a checkbox on each item, a checked state apart from the selection. :kbd{value="space"} checks the focused item. Checking a branch checks everything in it, and a partly checked branch shows a mixed state.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  checkable: true
  mode: none
  defaultChecked: ['app/composables/useAuth.ts']
  defaultExpanded: ['app', 'app/composables']
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

Use the `check-strategy` prop to choose what `v-model:checked` lists:

| Strategy | Values |
| ---- | ---- |
| `leaf`{lang="ts-type"} | The checked leaves. This is the default. |
| `trunk`{lang="ts-type"} | The outermost fully checked items. |
| `branch`{lang="ts-type"} | Every fully checked item. |
| `independent`{lang="ts-type"} | Each item on its own, without cascading. |

### Nested

Use the `nested` prop to render the items as a flat list, each row indented by its level, instead of each branch inside its group. Defaults to `true`.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  nested: false
  defaultExpanded: ['app', 'app/components']
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

::note{to="#with-drag-and-drop"}
Flat, the rows are siblings in the DOM, which a drag and drop library can reorder. Screen readers still hear the hierarchy.
::

### Keep Mounted

A collapsed branch removes its children from the DOM. Use the `keep-mounted` prop to keep them, hidden. The `keepMounted` field of an item overrides it for its children.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  keepMounted: true
  defaultExpanded: []
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

### Hidden Until Found

Use the `hidden-until-found` prop to keep collapsed branches in the DOM with `hidden="until-found"`. The browser's find in page then matches the hidden items and expands their branches. The `hiddenUntilFound` field of an item overrides it for its children.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  hiddenUntilFound: true
  defaultExpanded: []
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

### Color

Use the `color` prop to change the color of the selected item.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  color: neutral
  defaultValue: 'app/components/Card.vue'
  defaultExpanded: ['app', 'app/components']
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

### Size

Use the `size` prop to change the size of the Tree.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  size: xl
  defaultExpanded: ['app', 'app/components']
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

### Trailing Icon

Use the `trailing-icon` prop to customize the [Icon](/docs/components/icon) that expands a branch. Defaults to `i-lucide-chevron-down`. The `trailingIcon` of an item takes precedence.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  trailingIcon: 'i-lucide-arrow-down'
  defaultExpanded: ['app', 'app/components']
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize this icon globally in your `app.config.ts` under `ui.icons.chevronDown` key.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize this icon globally in your `vite.config.ts` under `icons.chevronDown` key.
:::
::

### Expanded Icon

Use the `expanded-icon` and `collapsed-icon` props to customize the icon of a branch without its own `icon`, when it is expanded or collapsed. Defaults to `i-lucide-folder-open` and `i-lucide-folder` respectively.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  expandedIcon: 'i-lucide-book-open'
  collapsedIcon: 'i-lucide-book'
  defaultExpanded: ['app', 'app/components']
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

::framework-only
#nuxt
:::tip{to="/docs/getting-started/integrations/icons/nuxt#theme"}
You can customize these icons globally in your `app.config.ts` under `ui.icons.folder` and `ui.icons.folderOpen` keys.
:::

#vue
:::tip{to="/docs/getting-started/integrations/icons/vue#theme"}
You can customize these icons globally in your `vite.config.ts` under `icons.folder` and `icons.folderOpen` keys.
:::
::

### Disabled

Use the `disabled` prop to disable the whole Tree, or the `disabled` property of an item. A disabled item can't be selected, checked, expanded or run, and stays focusable so screen readers find it. Set the `focusable-when-disabled` prop to `false` to skip it. A disabled `<fieldset>` around the Tree disables it too.

::component-code
---
collapse: true
hide:
  - class
ignore:
  - items
  - defaultExpanded
external:
  - items
externalTypes:
  - TreeItem[]
props:
  disabled: true
  defaultExpanded: ['app', 'app/components']
  items:
    - value: app
      label: 'app/'
      children:
        - value: app/composables
          label: 'composables/'
          children:
            - value: app/composables/useAuth.ts
              label: 'useAuth.ts'
              icon: 'i-vscode-icons-file-type-typescript'
            - value: app/composables/useUser.ts
              label: 'useUser.ts'
              icon: 'i-vscode-icons-file-type-typescript'
        - value: app/components
          label: 'components/'
          children:
            - value: app/components/Card.vue
              label: 'Card.vue'
              icon: 'i-vscode-icons-file-type-vue'
            - value: app/components/Button.vue
              label: 'Button.vue'
              icon: 'i-vscode-icons-file-type-vue'
    - value: app.vue
      label: 'app.vue'
      icon: 'i-vscode-icons-file-type-vue'
    - value: nuxt.config.ts
      label: 'nuxt.config.ts'
      icon: 'i-vscode-icons-file-type-nuxt'
  class: 'w-60'
---
::

## Examples

### Control selected item(s)

You can control the selected item by using the `default-value` prop or the `v-model` directive with the `value` of the item, a string. Use `null` to select nothing. With `mode="multiple"`, it is an array.

::component-example
---
name: 'tree-model-value-example'
collapse: true
props:
  class: 'w-60'
---
::

### Control expanded items

You can control the expanded branches by using the `default-expanded` prop or the `v-model:expanded` directive, with the `value` of each branch.

::component-example
---
name: 'tree-expanded-example'
collapse: true
props:
  class: 'w-60'
---
::

### Cancel a change

The `value-change`, `expanded-change` and `checked-change` events receive the new value and its `details`. Call `details.cancel()` to reject the change, the `v-model` then keeps its value.

::component-example
---
name: 'tree-value-change-example'
collapse: true
props:
  class: 'w-60'
---
::

### With checkboxes

Use the `v-model:checked` directive with the `checkable` prop to read the checked items. This example sets `mode="none"`, so the items are only checked.

::component-example
---
name: 'tree-checkable-example'
collapse: true
props:
  class: 'w-60'
---
::

### With an action

Selection and activation are separate. This example uses `activation="automatic"` so arrow keys select a file, then `@action` opens it. Return a promise from the action handler to show a pending state while it opens. The `source` of its second argument says how the item was chosen, like `keyboard`.

::component-example
---
name: 'tree-action-example'
collapse: true
props:
  class: 'w-60'
---
::

### With links

Give the items a `to` or `href` property to render their rows as links. Use `mode="none"` for a navigation tree, and the `current` prop with the `value` of the current page: it gets `aria-current="page"` and the first tab stop, and its ancestors expand.

::component-example
---
name: 'tree-links-example'
collapse: true
props:
  class: 'w-60'
---
::

### With loading children

Give a branch an empty `children` array and use the `load-children` prop to load them the first time it expands. The branch shows a spinner, then expands once the promise resolves. A rejection shows a retry icon, and the next expand tries again. Use the `signal` to cancel the request.

::component-example
---
name: 'tree-load-children-example'
collapse: true
props:
  class: 'w-60'
---
::

::tip
Screen readers hear when a branch expands, collapses, loads or fails to load. Use the `announcement` and `pending-announcement` props to change what they hear.
::

### With virtualization

Use the `virtualize` prop to render only the rows in view, for large trees. It takes a boolean or an object with options like `{ overscan: 4, estimate: () => 32 }`. Rows aren't measured: `estimate` gives the height of a row from its index, the one of the `size` by default. The index is the position of the row among the visible rows, the ones of the expanded branches, not in `items`. The list is laid out again when the number of rows or the `estimate` function changes. Rows are windowed by UI SDK's [`createVirtualizer`](https://ui-sdk.dev/docs/core/behaviors/create-virtualizer), which follows the scroll position and the size of the list.

::warning
When virtualization is enabled, the rows are flat, as with the `nested` prop set to `false`.
::

::component-example
---
prettier: true
name: 'tree-virtualize-example'
props:
  class: 'w-60'
---
::

### With drag and drop

Use the [`useSortable`](https://vueuse.org/integrations/useSortable/) composable from [`@vueuse/integrations`](https://vueuse.org/integrations/README.html) to reorder the items. Set the `nested` prop to `false`, so every row is a sibling Sortable can move.

::component-example
---
prettier: true
collapse: true
name: 'tree-drag-and-drop-example'
---
::

### With custom slot

Use the `slot` property to customize a specific item.

You will have access to the following slots:

- `#{{ item.slot }}`{lang="ts-type"}
- `#{{ item.slot }}-leading`{lang="ts-type"}
- `#{{ item.slot }}-label`{lang="ts-type"}
- `#{{ item.slot }}-trailing`{lang="ts-type"}

::component-example
---
name: 'tree-custom-slot-example'
collapse: true
props:
  class: 'w-60'
---
::

::tip
The item slots receive the `item` and its state: `expanded`, `selected`, `checked`, `disabled`, `branch`, `level`, `current`, `loading`, `failed` and `pending`.
::

### With custom fields

Type the extra fields of your items with `TreeItem<TMeta>`{lang="ts-type"}. They reach the item slots typed, through `item`.

```vue
<script setup lang="ts">
import type { TreeItem } from '@nuxt/ui'

const items: TreeItem<{ size: number }>[] = [
  { value: 'app.vue', label: 'app.vue', size: 1240 },
  { value: 'nuxt.config.ts', label: 'nuxt.config.ts', size: 312 }
]
</script>

<template>
  <UTree :items="items" aria-label="Files">
    <template #item-trailing="{ item }">
      <span class="text-xs text-muted">{{ item.size }} B</span>
    </template>
  </UTree>
</template>
```

### With a controller

Every Tree has a controller, exposed through a template ref, to expand, collapse, select, check or focus items from anywhere. `reveal(value)` expands the ancestors of an item, scrolls it into view and focuses it.

::component-example
---
name: 'tree-expose-example'
collapse: true
props:
  class: 'w-72'
---
::

::tip
You can also pass your own `createTreeController()` to the `controller` prop, to share it.
::

## Parts

The Tree renders its items from `items`. To arrange the DOM yourself, import its parts from `@nuxt/ui/tree`. Each one comes with the classes of the Tree theme, and takes the props, slots and events of the [UI SDK part](https://ui-sdk.dev/docs/vue/components/tree) it wraps. Pass the `items` to `Tree` too, so the keyboard and the controller know the whole hierarchy.

::component-example
---
collapse: true
name: 'tree-parts-example'
---
::

| Part | Renders |
| ---- | ---- |
| `Tree`{lang="ts-type"} | A `div`. Takes `color`, `size`, `nested`, `virtualize`, `ui` and `class`. |
| `TreeItem`{lang="ts-type"} | A `div`, UI SDK's `TreeItem`, with its `value`. It holds the focus and the group of its children. |
| `TreeItemLabel`{lang="ts-type"} | A `span`, UI SDK's `TreeItemLabel`: the row. |
| `TreeItemIndicator`{lang="ts-type"} | A `span`, UI SDK's `TreeItemIndicator`. Pressing it expands the branch. |
| `TreeItemCheckbox`{lang="ts-type"} | A `span`, UI SDK's `TreeItemCheckbox`. |
| `TreeGroup`{lang="ts-type"} | A `div`, UI SDK's `TreeGroup`: the children of a branch. |
| `TreeItemText`{lang="ts-type"}, `TreeItemTrailing`{lang="ts-type"} | A `span` of the theme, for layout. |
| `TreeItemIcon`{lang="ts-type"}, `TreeItemTrailingIcon`{lang="ts-type"} | An [Icon](/docs/components/icon). |

::note
The module also exports `unstyled`, the same parts without a class, and `unstyled.Items`, which renders the `items` of its root with bare parts.
::

::tip
It also exports UI SDK's helpers for trees as data: `treeFromPaths`, `visibleTreeRows`, `treeCheckedStates` and `toggleTreeChecked`. Use `visibleTreeRows` to list the rows that show, for your own virtualizer or a flat drag and drop.
::

## API

### Props

:component-props

### Slots

:component-slots

### Emits

:component-emits

The `value-change`, `expanded-change` and `checked-change` events receive the new value and its `details`: the `reason`, the DOM `event`, the `source` and a `cancel()` function.

| Reason | When |
| ---- | ---- |
| `item-press`{lang="ts-type"} | An item or its checkbox was pressed, or :kbd{value="space"} checked it. |
| `trigger-press`{lang="ts-type"} | The chevron of a branch was pressed. |
| `list-navigation`{lang="ts-type"} | The keyboard moved the selection or expanded a branch. |
| `find-in-page`{lang="ts-type"} | The browser's find in page expanded a branch. |
| `imperative`{lang="ts-type"} | The controller. |

### Expose

When accessing the component via a template ref, you can use the following:

| Name | Type |
| ---- | ---- |
| `controller`{lang="ts-type"} | `TreeController`{lang="ts-type"}, with `expand(value)`, `collapse(value)`, `toggle(value)`, `expandAll()`, `collapseAll()`, `setExpanded(values)`, `setValue(value)`, `setChecked(values)`, `reveal(value)`, `focus(value)` and their getters |

## Theme

:component-theme

The parts of the Tree carry state attributes to style them from the `ui` prop:

| Part | Attributes |
| --- | --- |
| `item`, `label`, `indicator` | `data-level`, `data-branch`, `data-expanded`, `data-selected`, `data-current`, `data-disabled`, `data-loading`, `data-failed`, `data-pending` |
| `checkbox` | `data-checked`, `data-unchecked`, `data-indeterminate`, `data-disabled` |
| `group` | `data-open`, `data-closed`, `data-starting-style`, `data-ending-style` |

Every item sets `--tree-level`, its depth from 1, and a group sets `--tree-group-height`, its height while it opens and closes.

## Changelog

:component-changelog
