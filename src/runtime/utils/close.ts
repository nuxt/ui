import type { ActionDetails } from '@ui-sdk/core'
import type { ButtonProps } from '../components/Button.vue'
import type { LinkPropsKeys } from '../components/Link.vue'

type CloseButton = boolean | Omit<ButtonProps, LinkPropsKeys> | undefined

/**
 * A close button's `onClick` as the `action` of a dialog's Close part: a returned Promise keeps the overlay open
 * and the part pending, a rejection keeps it open with the part's `error`. Without one, the part closes on its own.
 */
export function closeAction(button: CloseButton) {
  const onClick = typeof button === 'object' ? button.onClick : undefined
  if (!onClick) {
    return undefined
  }
  const handlers = Array.isArray(onClick) ? onClick : [onClick]
  return (event: Event | undefined, details: ActionDetails) => Promise.all(handlers.map(handler => handler(event as MouseEvent, details)))
}

/** The props of a close button without its `onClick`, which runs as the part's `action` instead. */
export function closeButtonProps(button: CloseButton) {
  if (typeof button !== 'object') {
    return {}
  }
  const { onClick: _onClick, ...rest } = button
  return rest
}
