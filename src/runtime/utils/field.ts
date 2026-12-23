import { computed, getCurrentInstance } from 'vue'
import type { ComputedRef } from 'vue'

/**
 * Whether a click in the box of a field is one for the field itself, which
 * then takes the focus: a click on an icon or on plain leading or trailing
 * content. A control or focusable content in the box keeps its own click, and
 * a click that ends a text selection keeps the selection. A click in a field
 * nested in another one is for the inner field alone.
 * @internal
 */
const seen = new WeakSet<MouseEvent>()

export function isFieldClick(event: MouseEvent): boolean {
  if (seen.has(event)) {
    return false
  }
  seen.add(event)

  const box = event.currentTarget as HTMLElement
  const control = (event.target as HTMLElement).closest('input, textarea, select, button, a, label, [tabindex], [contenteditable]')

  if (control && control !== box && box.contains(control)) {
    return false
  }

  return !window.getSelection()?.toString().trim()
}

/**
 * The value to give a UI SDK control. With `v-model` or `model-value` bound, a model set back to
 * `undefined` or `null` is the control's empty value: UI SDK reads `undefined` as a switch to
 * uncontrolled, which keeps the old value on screen. Without a binding, `undefined` stays, so
 * the control holds its own value from `default-value`. `name` is another model, like `expanded`.
 * @internal
 */
export function useModelValue<T, E>(value: () => T | null | undefined, empty: () => E, name = 'modelValue'): ComputedRef<T | E | undefined> {
  const instance = getCurrentInstance()
  const kebab = name.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)

  return computed(() => {
    const current = value()
    const vnodeProps = instance?.vnode.props
    const bound = !!vnodeProps && (name in vnodeProps || kebab in vnodeProps)

    return bound ? (current ?? empty()) : (current ?? undefined)
  })
}
