import type { ButtonProps } from '../components/Button.vue'
import { linkKeys } from './link-keys'
import { getItemAttrs } from './attributes'

// Every prop of `UButton` that isn't a link prop. The `Record` fails to typecheck when Button gains or loses one
const ownKeys: Record<Exclude<keyof ButtonProps, typeof linkKeys[number]>, true> = {
  label: true,
  name: true,
  autofocus: true,
  color: true,
  activeColor: true,
  variant: true,
  activeVariant: true,
  size: true,
  square: true,
  block: true,
  loadingAuto: true,
  icon: true,
  avatar: true,
  leading: true,
  leadingIcon: true,
  trailing: true,
  trailingIcon: true,
  loading: true,
  loadingIcon: true,
  focusableWhenDisabled: true,
  pendingAnnouncement: true,
  debug: true,
  class: true,
  ui: true
}

const buttonKeySet = new Set<string>([...linkKeys, ...Object.keys(ownKeys)])

/**
 * The props of `UButton` set on an item, and its `aria-*` and `data-*` attributes, without the keys in `omit`.
 * The other fields of the item, like the custom ones of `TMeta`, don't reach the button's element.
 */
export function getItemButtonProps(item: Record<string, any>, omit: readonly string[] = []): Record<string, any> {
  const props: Record<string, any> = {}
  for (const key of Object.keys(item)) {
    if (buttonKeySet.has(key) && !omit.includes(key)) {
      props[key] = item[key]
    }
  }
  return { ...props, ...getItemAttrs(item) }
}
