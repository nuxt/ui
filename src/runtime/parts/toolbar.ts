import { toolbar } from '@ui-sdk/core/toolbar'
import { Toolbar as Root, ToolbarButton as Button, ToolbarLink as Link, ToolbarInput as Input, ToolbarGroup as Group, ToolbarSeparator as Separator } from '@ui-sdk/vue/toolbar'
import theme from '../theme/toolbar'
import UButton from '../components/Button.vue'
import type { ButtonDefaults, StyledParts } from '../utils/parts'
import { styledParts } from '../utils/parts'

// A control of the toolbar: a neutral ghost button, like the items of `UToolbar`
const buttonDefaults: ButtonDefaults = () => () => ({
  color: 'neutral',
  variant: 'ghost'
})

type Parts = StyledParts<typeof theme, 'toolbar', {
  root: typeof Root
  button: typeof Button
  link: typeof Link
  input: typeof Input
  group: typeof Group
  separator: typeof Separator
}, {}, 'root', {
  button: typeof UButton
  link: typeof UButton
}>

const parts: Parts = styledParts('toolbar', theme, {
  root: Root,
  button: Button,
  link: Link,
  input: Input,
  group: Group,
  separator: Separator
}, {}, {
  as: { primitive: toolbar, parts: ['root'] },
  buttons: {
    button: [UButton, buttonDefaults],
    link: [UButton, buttonDefaults]
  },
  primitives: [toolbar]
})

/**
 * The parts of Toolbar with the classes of its theme, to arrange its DOM yourself.
 * `Toolbar` is UI SDK's toolbar and takes the variants (`orientation`), `ui`, `class` and `as`.
 * `ToolbarButton` and `ToolbarLink` are UI SDK's, bound to a Button: they take its props.
 * With a `#render` slot they are bound to what you render, like a `MenuTrigger` or a `SelectTrigger`.
 * `ToolbarInput` is UI SDK's field, without a class: render a field through it with `#render`.
 * `ToolbarGroup` and `ToolbarSeparator` take their class from the theme.
 */
export const Toolbar: Parts['root'] = parts.root
export const ToolbarButton: Parts['button'] = parts.button
export const ToolbarLink: Parts['link'] = parts.link
export const ToolbarInput: Parts['input'] = parts.input
export const ToolbarGroup: Parts['group'] = parts.group
export const ToolbarSeparator: Parts['separator'] = parts.separator

/** Gives the parts below the calling component the classes of the Toolbar theme, for a component of your own around them. */
export const useToolbarParts: Parts['use'] = parts.use

export { createToolbarController } from '@ui-sdk/vue/toolbar'

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Button: typeof Button
  Link: typeof Link
  Input: typeof Input
  Group: typeof Group
  Separator: typeof Separator
} = { Root, Button, Link, Input, Group, Separator }
