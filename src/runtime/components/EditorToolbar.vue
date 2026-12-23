<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { Editor } from '@tiptap/vue-3'
import type { BubbleMenuPluginProps } from '@tiptap/extension-bubble-menu'
import type { FloatingMenuPluginProps } from '@tiptap/extension-floating-menu'
import theme from '../theme/editor-toolbar'
import type { ButtonProps } from './Button.vue'
import type { MenuItem, MenuActionItem, MenuGroup, MenuSubmenu } from './Menu.vue'
import type { ToolbarProps, ToolbarButtonItem, ToolbarMenuItem, ToolbarSeparator } from './Toolbar.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { EditorItem, EditorCustomHandlers } from '../types/editor'
import type { DynamicSlots, MergeTypes, AriaDataAttributes, LooseItem } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type EditorToolbar = ComponentConfig<typeof theme, AppConfig, 'editorToolbar'>

// An editor command, with the extra arguments a custom handler reads
type EditorCommand<H extends EditorCustomHandlers> = EditorItem<H> & { [key: string]: unknown }

/** A button that runs an editor command. The kinds with a state, like `mark` or `heading`, are toggles. */
export type EditorToolbarCommandItem<H extends EditorCustomHandlers = EditorCustomHandlers> = Omit<ToolbarButtonItem, LinkPropsKeys | 'type' | 'onClick'> & EditorCommand<H>

/** A row of a menu: one of UI SDK's `MenuData` entries, or an action that runs an editor command. */
export type EditorToolbarMenuChildItem<H extends EditorCustomHandlers = EditorCustomHandlers>
  = | MenuItem
    | (Omit<MenuActionItem, 'type'> & EditorCommand<H>)
    | (Omit<MenuGroup, 'items'> & { items: EditorToolbarMenuChildItem<H>[] })
    | (Omit<MenuSubmenu, 'items'> & { items: EditorToolbarMenuChildItem<H>[] })

/** A button that opens a menu. It shows the icon and the label of its active command. */
export type EditorToolbarMenuItem<H extends EditorCustomHandlers = EditorCustomHandlers> = Omit<ToolbarMenuItem, 'items'> & {
  items: EditorToolbarMenuChildItem<H>[]
}

export type EditorToolbarControlItem<H extends EditorCustomHandlers = EditorCustomHandlers>
  = | ToolbarButtonItem
    | EditorToolbarCommandItem<H>
    | EditorToolbarMenuItem<H>

export interface EditorToolbarGroup<H extends EditorCustomHandlers = EditorCustomHandlers> extends AriaDataAttributes {
  type: 'group'
  /** The name of the group, read by screen readers. */
  label?: string
  /** Disables every control in the group. */
  disabled?: boolean
  items: LooseItem<EditorToolbarControlItem<H>>[]
  class?: any
}

/** A control, a group of controls or a separator. */
export type EditorToolbarItem<H extends EditorCustomHandlers = EditorCustomHandlers>
  = LooseItem<EditorToolbarControlItem<H> | EditorToolbarGroup<H> | ToolbarSeparator>

type EditorToolbarBaseProps<T extends readonly EditorToolbarItem[] = EditorToolbarItem[]> = {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  /**
   * The color of the toolbar controls.
   * @defaultValue 'neutral'
   */
  color?: ButtonProps['color']
  /**
   * The variant of the toolbar controls.
   * @defaultValue 'ghost'
   */
  variant?: ButtonProps['variant']
  /**
   * The color of the active toolbar control.
   * @defaultValue 'primary'
   */
  activeColor?: ButtonProps['color']
  /**
   * The variant of the active toolbar control.
   * @defaultValue 'soft'
   */
  activeVariant?: ButtonProps['variant']
  /**
   * The size of the toolbar controls.
   * @defaultValue 'sm'
   */
  size?: ButtonProps['size']
  /**
   * The direction of the toolbar, which picks the arrow keys that move between its controls.
   * @defaultValue 'horizontal'
   */
  orientation?: ToolbarProps['orientation']
  /**
   * Whether the arrow keys wrap from the last control to the first.
   * @defaultValue true
   */
  loop?: boolean
  /**
   * Disables every control. They stay focusable, so the toolbar keeps its tab stop.
   * @defaultValue false
   */
  disabled?: boolean
  /** The controls: commands with a `kind`, buttons, menus (with `items`), `{ type: 'group' }` and `{ type: 'separator' }`. */
  items?: T
  editor: Editor
  class?: any
  ui?: EditorToolbar['slots']
}

export type EditorToolbarProps<T extends readonly EditorToolbarItem[] = EditorToolbarItem[]>
  = | (EditorToolbarBaseProps<T> & { layout?: 'fixed' })
    | (EditorToolbarBaseProps<T> & Partial<Omit<BubbleMenuPluginProps, 'editor' | 'element'>> & {
      layout?: 'bubble'
    })
    | (EditorToolbarBaseProps<T> & Partial<Omit<FloatingMenuPluginProps, 'editor' | 'element'>> & {
      layout?: 'floating'
    })

// The controls of the toolbar, at any depth: what the item slots receive
type ControlOf<I> = I extends { type: 'separator' } ? never
  : I extends { type: 'group', items: readonly (infer N)[] } ? ControlOf<N>
    : I

type SlotPropsProps = {
  index: number
  isActive: (item: EditorToolbarControlItem) => boolean
  isDisabled: (item: EditorToolbarControlItem) => boolean
  onClick: (e: MouseEvent, item: EditorToolbarControlItem) => void
}
type SlotProps<T> = (props: { item: T } & SlotPropsProps) => VNode[]

export type EditorToolbarSlots<
  A extends readonly EditorToolbarItem[] = EditorToolbarItem[],
  T extends object = Extract<ControlOf<A[number]>, object>
> = {
  item?: SlotProps<T>
} & DynamicSlots<MergeTypes<T>, undefined, SlotPropsProps>

</script>

<script setup lang="ts" generic="T extends readonly EditorToolbarItem[]">
import { computed, inject } from 'vue'
import { defu } from 'defu'
import { BubbleMenu, FloatingMenu } from '@tiptap/vue-3/menus'
import { reactiveOmit } from '@vueuse/core'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps, useForwardAssignedProps } from '../composables/useForwardProps'
import { Primitive } from '../utils/primitive'
import { omit } from '../utils'
import { createHandlers, editorToggleKinds } from '../utils/editor'
import { tv } from '../utils/tv'
import UToolbar from './Toolbar.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<EditorToolbarProps<T>>(), {
  layout: 'fixed',
  color: 'neutral',
  variant: 'ghost',
  activeColor: 'primary',
  activeVariant: 'soft',
  size: 'sm'
})
const slots = defineSlots<EditorToolbarSlots<T>>()

const props = useComponentProps<EditorToolbarProps<T>>('editorToolbar', _props, theme)

const overrides = useComponentOverrides((ui: EditorToolbar['AppConfig']['ui']) => ui.editorToolbar)

const handlers = inject('editorHandlers', computed(() => createHandlers()))

const Component = computed(() => {
  return ({
    bubble: BubbleMenu,
    floating: FloatingMenu,
    fixed: 'template'
  }[props.layout!])
})

const rootProps = useForwardProps(reactiveOmit(props, 'as', 'color', 'variant', 'activeColor', 'activeVariant', 'size', 'orientation', 'loop', 'disabled', 'items', 'layout', 'editor', 'class', 'ui'))

// Only the options set on the toolbar, so an absent `loop` keeps UI SDK's default
const toolbarProps = useForwardAssignedProps(computed(() => ({ orientation: props.orientation, loop: props.loop, disabled: props.disabled })))

const options = computed(() => defu((props as any).options, {
  offset: 8,
  shift: { padding: 8 }
}))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  layout: props.layout
}))

// The kinds whose command has a state, rendered as toggles: pressed while the selection has it
const toggleKinds = editorToggleKinds

// The fields of an editor command, which aren't the button's
const commandKeys = ['kind', 'mark', 'align', 'level', 'href', 'src', 'pos'] as const

function isActive(item: EditorToolbarControlItem): boolean {
  if (!props.editor?.isEditable) {
    return false
  }

  if ('items' in item && Array.isArray(item.items)) {
    return commandsOf(item.items).some(child => isActive(child))
  }

  if (!isCommand(item)) {
    return (item as ToolbarButtonItem).active ?? false
  }

  return handlers?.value?.[item.kind]?.isActive(props.editor, item as any) || false
}

function isDisabled(item: EditorToolbarControlItem): boolean {
  if (!props.editor?.isEditable) {
    return true
  }

  // A menu is disabled when every row in it is
  if ('items' in item && Array.isArray(item.items)) {
    const rows = rowsOf(item.items)
    return !rows.length || rows.every(row => typeof row === 'object' && (isCommand(row) ? isDisabled(row) : !!(row as { disabled?: boolean }).disabled))
  }

  if (!isCommand(item)) {
    return item.disabled ?? false
  }

  const handler = handlers?.value?.[item.kind]
  if (!handler) {
    return false
  }

  return handler.isDisabled?.(props.editor, item) || !handler.canExecute(props.editor, item)
}

// Runs the command of an item, or its own `onClick`
function onClick(e: MouseEvent, item: EditorToolbarControlItem) {
  if (!props.editor?.isEditable || isDisabled(item)) {
    return
  }

  if (!isCommand(item)) {
    const onClick = (item as ToolbarButtonItem).onClick
    for (const handler of Array.isArray(onClick) ? onClick : [onClick]) {
      handler?.(e, { source: 'programmatic' })
    }
    return
  }

  handlers?.value?.[item.kind]?.execute(props.editor, item).run()
}

function run(item: EditorToolbarControlItem) {
  onClick(new MouseEvent('click'), item)
}

function isCommand(item: unknown): item is EditorToolbarCommandItem {
  return !!item && typeof item === 'object' && 'kind' in item
}

// The commands of a menu, through its groups and submenus
function commandsOf(items: readonly EditorToolbarMenuChildItem[]): EditorToolbarControlItem[] {
  return items.flatMap(child => isCommand(child) ? [child] : typeof child === 'object' && 'items' in child && child.type !== 'radio-group' ? commandsOf(child.items as EditorToolbarMenuChildItem[]) : [])
}

// The rows of a menu, through its groups: what can be chosen
function rowsOf(items: readonly EditorToolbarMenuChildItem[]): EditorToolbarMenuChildItem[] {
  return items.flatMap((child) => {
    const type = typeof child === 'object' ? (child as { type?: string }).type : undefined
    if (type === 'separator') {
      return []
    }
    return type === 'group' || type === 'radio-group' ? rowsOf((child as { items: EditorToolbarMenuChildItem[] }).items) : [child]
  })
}

// A menu row: a command with a state is a checkbox, checked while the selection has it, any other command an action
function toMenuItem(child: EditorToolbarMenuChildItem): MenuItem {
  if (typeof child === 'string') {
    return child
  }

  if (!isCommand(child)) {
    return 'items' in child && (child.type === 'group' || child.type === 'submenu')
      ? { ...child, items: (child.items as EditorToolbarMenuChildItem[]).map(toMenuItem) } as MenuItem
      : child as MenuItem
  }

  const command = child as EditorToolbarCommandItem & Omit<MenuActionItem, 'type'>
  const row = omit(command as any, commandKeys as any) as Record<string, any>
  if (toggleKinds.includes(command.kind as string)) {
    return {
      ...row,
      type: 'checkbox',
      value: command.value ?? [command.kind, (command as any).mark, (command as any).level, (command as any).align].filter(part => part !== undefined).join('-'),
      label: command.label ?? '',
      checked: isActive(command),
      disabled: isDisabled(command),
      closeOnSelect: command.closeOnSelect ?? true,
      onCheckedChange: () => run(command)
    }
  }

  return {
    ...row,
    disabled: isDisabled(command),
    onSelect: (e: Event) => onClick(e as MouseEvent, command)
  } as MenuActionItem
}

// The command a menu stands for: the first one the selection has
function activeCommand(items: readonly EditorToolbarMenuChildItem[]) {
  return commandsOf(items).find(child => isActive(child)) as EditorToolbarCommandItem | undefined
}

// The toolbar's items, and the item each control stands for, which the slots receive
const sources = new WeakMap<object, EditorToolbarControlItem>()

function toControl(item: EditorToolbarControlItem): Record<string, any> {
  let control: Record<string, any>

  if ('items' in item && Array.isArray(item.items)) {
    const active = activeCommand(item.items)
    control = {
      ...item,
      ...(active?.icon ? { icon: active.icon } : {}),
      ...(active?.label && item.label !== undefined ? { label: active.label } : {}),
      active: isActive(item),
      disabled: isDisabled(item),
      items: item.items.map(toMenuItem)
    }
  } else if (isCommand(item)) {
    const button = omit(item as any, commandKeys as any)
    control = toggleKinds.includes(item.kind as string)
      ? { ...button, type: 'toggle', pressed: isActive(item), disabled: isDisabled(item), onPressedChange: () => run(item) }
      : { ...button, active: isActive(item), disabled: isDisabled(item), onClick: (e: MouseEvent) => onClick(e, item) }
  } else {
    // A button keeps its own `onClick`, so it gets how it was pressed and a returned Promise keeps it pending
    control = { ...item, disabled: isDisabled(item) }
  }

  sources.set(control, item)
  return control
}

const controls = computed(() => ((props.items ?? []) as readonly EditorToolbarItem[]).map((item) => {
  const type = (item as { type?: string }).type
  if (type === 'separator') {
    return item
  }
  if (type === 'group') {
    return { ...item, items: (item as EditorToolbarGroup).items.map(toControl) }
  }
  return toControl(item as EditorToolbarControlItem)
}))

const slotNames = computed(() => Object.keys(slots) as Array<keyof EditorToolbarSlots<T>>)
</script>

<template>
  <Primitive
    :as="Component"
    v-bind="Component !== 'template' ? {
      'editor': props.editor,
      'tabindex': -1,
      'data-slot': 'editor-toolbar-menu',
      'class': ui.menu({ class: props.ui?.menu }),
      ...rootProps,
      options
    } : {}"
  >
    <UToolbar
      :as="props.as"
      :items="controls"
      :color="props.color"
      :variant="props.variant"
      :active-color="props.activeColor"
      :active-variant="props.activeVariant"
      :size="props.size"
      data-slot="editor-toolbar"
      v-bind="{ ...toolbarProps, ...$attrs }"
      :class="ui.root({ class: [props.ui?.root, props.class] })"
      :ui="{ group: ui.group({ class: props.ui?.group }), separator: ui.separator({ class: props.ui?.separator }) }"
    >
      <template v-for="name in slotNames" #[name]="{ item, index }">
        <slot
          :name="(name as keyof EditorToolbarSlots<T>)"
          :item="(sources.get(item) ?? item) as any"
          :index="index"
          :is-active="isActive"
          :is-disabled="isDisabled"
          :on-click="onClick"
        />
      </template>
    </UToolbar>
  </Primitive>
</template>
