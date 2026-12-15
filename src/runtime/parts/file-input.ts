import { fileInput } from '@ui-sdk/core/file-input'
import { FileInput as Root, FileInputTrigger as Trigger, FileInputDropzone as Dropzone, FileInputList as List, FileInputItem as Item, FileInputItemRemove as ItemRemove } from '@ui-sdk/vue/file-input'
import theme from '../theme/file-input'
import UButton from '../components/Button.vue'
import { useThemeConfig } from '../composables/useComponentProps'
import { fieldVariants, styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// The remove button: a small neutral ghost button with the close icon, named "Remove <file>" by UI SDK
const itemRemoveDefaults: ButtonDefaults = (slots, attrs) => {
  const appConfig = useThemeConfig()

  return () => ({ color: 'neutral', variant: 'ghost', size: 'xs', ...(slots.default || attrs.label ? {} : { icon: appConfig.ui.icons.close }) })
}

// The trigger: a neutral outline button of the size of the input, which opens the picker
const triggerDefaults: ButtonDefaults = (_slots, _attrs, variants) => () => ({ color: 'neutral', variant: 'outline', size: variants().size })

type Parts = StyledParts<typeof theme, 'fileInput', {
  root: typeof Root
  trigger: typeof Trigger
  dropzone: typeof Dropzone
  list: typeof List
  item: typeof Item
  itemRemove: typeof ItemRemove
}, {}, never, {
  trigger: typeof UButton
  itemRemove: typeof UButton
}>

const parts: Parts = styledParts('fileInput', theme, {
  root: Root,
  trigger: Trigger,
  dropzone: Dropzone,
  list: List,
  item: Item,
  itemRemove: ItemRemove
}, {}, {
  variants: fieldVariants,
  buttons: {
    trigger: [UButton, triggerDefaults],
    itemRemove: [UButton, itemRemoveDefaults]
  },
  primitives: [fileInput],
  // The `trigger` slot is the button UFileInput stretches over its box. The trigger part is a Button of its own
  bound: ['trigger']
})

/**
 * The parts of FileInput with the classes of its theme, to arrange its DOM yourself.
 * `FileInput` is UI SDK's root, with the hidden native input, and takes the variants (`color`, `variant`,
 * `size`, `layout`, `highlight`...), `ui` and `class`. Like `UFileInput`, it takes its size, its error color
 * and its highlight from the Field around it. `FileInputDropzone` is the box. `FileInputList` and `FileInputItem`
 * are UI SDK's, with the same props and slots. `FileInputTrigger`, which opens the picker, and `FileInputItemRemove`
 * are Buttons and take their props. With a `#render` slot they are bound to what you render.
 */
export const FileInput: Parts['root'] = parts.root
export const FileInputTrigger: Parts['trigger'] = parts.trigger
export const FileInputDropzone: Parts['dropzone'] = parts.dropzone
export const FileInputList: Parts['list'] = parts.list
export const FileInputItem: Parts['item'] = parts.item
export const FileInputItemRemove: Parts['itemRemove'] = parts.itemRemove

/** Gives the parts below the calling component the classes of the FileInput theme, for a component of your own around them. */
export const useFileInputParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Trigger: typeof Trigger
  Dropzone: typeof Dropzone
  List: typeof List
  Item: typeof Item
  ItemRemove: typeof ItemRemove
} = { Root, Trigger, Dropzone, List, Item, ItemRemove }

/** `formatFileSize` writes a size like `1.2 MB`, `relativePath` reads the path of a file dropped with its folder. */
export { formatFileSize, relativePath } from '@ui-sdk/vue/file-input'
