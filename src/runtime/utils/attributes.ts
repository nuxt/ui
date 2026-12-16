import { pick, omit } from './index'

const hoverTriggerAttrs = ['onPointermove', 'onPointerenter', 'onPointerleave', 'data-grace-area-trigger']

/** Keep hover boundaries around the label, and focus, activation and ARIA on the control. */
export function getFormControlAttrs(attrs: Record<string, unknown>, target: 'root' | 'base') {
  return target === 'root' ? pick(attrs, hoverTriggerAttrs) : omit(attrs, ['data-state', ...hoverTriggerAttrs])
}

/** The `aria-*` and `data-*` attributes set on an item, for the element of its row. */
export function getItemAttrs(item: unknown): Record<string, unknown> {
  if (!item || typeof item !== 'object') {
    return {}
  }
  return Object.fromEntries(Object.entries(item).filter(([key]) => key.startsWith('aria-') || key.startsWith('data-')))
}
