import { pick, omit } from './index'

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
