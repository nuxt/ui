import { pick, omit } from './index'

type MaybeArray<T> = T | T[]

const hoverTriggerAttrs = ['onPointermove', 'onPointerenter', 'onPointerleave', 'data-grace-area-trigger']

/** Keep hover boundaries around the label, and focus, activation and ARIA on the control. */
export function getFormControlAttrs(attrs: Record<string, unknown>, target: 'root' | 'base') {
  return target === 'root' ? pick(attrs, hoverTriggerAttrs) : omit(attrs, ['data-state', ...hoverTriggerAttrs])
}

/**
 * The `aria-*` and `data-*` attributes set on an item, for the element of its row.
 * `only` keeps one kind, for a row whose `aria-*` belong on the control inside it, like a radio.
 */
export function getItemAttrs(item: unknown, only?: 'aria' | 'data'): Record<string, unknown> {
  if (!item || typeof item !== 'object') {
    return {}
  }
  const prefixes = only ? [`${only}-`] : ['aria-', 'data-']
  return Object.fromEntries(Object.entries(item).filter(([key]) => prefixes.some(prefix => key.startsWith(prefix))))
}

/**
 * The `aria-*` and `data-*` attributes of an item and its `onClick`, for a row that isn't a link: a link gets its `onClick` from `pickLinkProps`.
 * A row that can't run stays pressable for the browser, so its `onClick` checks `aria-disabled`.
 */
export function getActionAttrs(item: unknown): Record<string, unknown> {
  const onClick = (item as { onClick?: MaybeArray<(event: MouseEvent) => unknown> } | undefined)?.onClick
  if (!onClick) {
    return getItemAttrs(item)
  }
  return {
    ...getItemAttrs(item),
    onClick: (event: MouseEvent) => {
      if ((event.currentTarget as HTMLElement | null)?.getAttribute('aria-disabled') === 'true') {
        return
      }
      // Returned so Vue routes async handler errors to `onErrorCaptured`
      return Promise.all([onClick].flat().map(handler => handler(event)))
    }
  }
}
