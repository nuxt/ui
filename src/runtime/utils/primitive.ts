// Adapted from Reka UI's `Primitive` and `Slot` (MIT, https://github.com/unovue/reka-ui)
import type { Component, VNode } from 'vue'
import { Comment, Fragment, Text, cloneVNode, createTextVNode, defineComponent, getCurrentInstance, h, isVNode, mergeProps, toRaw } from 'vue'

const SELF_CLOSING_TAGS = ['area', 'img', 'input']
const NATIVE_DISABLED_TAGS = ['button', 'input', 'select', 'textarea', 'fieldset', 'option', 'optgroup']
const TAG_NAME = /^[a-z][\w.-]*$/i
const BLOCKED_TAG = /^(?:script|iframe|frame|frameset|object|embed|applet|base|link|meta|noscript)$/i
const CUSTOM_ELEMENT_ONLY_CHAR = /[_.]/

function hasTemplate(value: any): boolean {
  return !!value && typeof value === 'object' && (!!value.template || hasTemplate(value.extends) || (Array.isArray(value.mixins) && value.mixins.some(hasTemplate)))
}

// A template-only object, a VNode or a built-in would compile or render markup it carries
function isTemplateObject(value: any): boolean {
  if (!value || typeof value !== 'object') {
    return false
  }
  if (typeof value.render === 'function' || typeof value.ssrRender === 'function' || typeof value.setup === 'function') {
    return false
  }
  if ((value.__v_isVNode || value.__isTeleport || value.__isSuspense || value.__isKeepAlive || Object.hasOwn(value, '__v_raw')) && !Object.values(value).some(item => typeof item === 'function')) {
    return true
  }
  return hasTemplate(value)
}

function isSafeTag(value: string) {
  if (!TAG_NAME.test(value) || BLOCKED_TAG.test(value)) {
    return false
  }
  return value.includes('-') || !CUSTOM_ELEMENT_ONLY_CHAR.test(value)
}

function isUnsafeAs(value: unknown) {
  return typeof value === 'string' ? !isSafeTag(value) : isTemplateObject(value)
}

let warnedTags: Set<string> | undefined
let warnedObjects: WeakSet<object> | undefined

function warnUnsafeAs(value: unknown) {
  if (typeof value === 'string') {
    warnedTags ??= new Set()
    if (warnedTags.has(value)) {
      return
    }
    warnedTags.add(value)
    console.warn(`[@nuxt/ui] Primitive: ignored unsafe \`as\` value ${JSON.stringify(value)} and rendered a \`div\` instead. Use a plain tag name that doesn't run or load code (not \`script\`, \`iframe\`, \`object\`, …).`)
  } else if (value && typeof value === 'object') {
    warnedObjects ??= new WeakSet()
    if (warnedObjects.has(value)) {
      return
    }
    warnedObjects.add(value)
    console.warn('[@nuxt/ui] Primitive: ignored an `as` object without its own `render` or `setup` function (a template-only object, a VNode or a built-in) and rendered a `div` instead. Pass a compiled component.', value)
  }
}

function isPlainTag(tag: unknown): tag is string {
  return typeof tag === 'string' && !tag.includes('-')
}

// Only form controls support `disabled`, any other plain tag exposes it with `aria-disabled`
function ariaDisabledAttr(tag: unknown, props: Record<string, any>) {
  const disabled = props.disabled
  return disabled != null && disabled !== false && props['aria-disabled'] === undefined && props.ariaDisabled === undefined && isPlainTag(tag) && tag !== 'template' && !NATIVE_DISABLED_TAGS.includes(tag) ? 'true' : undefined
}

// A forwarded `<slot>` can hold raw strings in its fragment, they render as text
function flattenFragments(children: unknown[] | undefined): VNode[] {
  if (!children) {
    return []
  }
  return children.flatMap((child) => {
    if (!isVNode(child)) {
      return child == null || typeof child === 'boolean' ? [] : [createTextVNode(String(child))]
    }
    return child.type === Fragment ? flattenFragments(child.children as unknown[]) : [child]
  })
}

// Whether slot content holds an element to bind to, rather than only text
export function hasElement(nodes: unknown[] | undefined): boolean {
  return flattenFragments(nodes).some(node => node.type !== Comment && node.type !== Text)
}

/**
 * Joins `aria-describedby` id lists, without repeats: the element's own ids first, then the ones a part gives it,
 * like UI SDK joins a control's with its field's. A trigger keeps its own description next to its tooltip's.
 */
export function joinDescribedBy(...lists: unknown[]): string | undefined {
  const ids = new Set(lists.flatMap(list => typeof list === 'string' ? list.split(/\s+/).filter(Boolean) : []))
  return ids.size ? [...ids].join(' ') : undefined
}

// Merges `attrs` into the first non-comment node of the default slot
function renderSlotChild(attrs: Record<string, any>, slots: Record<string, any>) {
  if (!slots.default) {
    return null
  }
  const children = flattenFragments(slots.default())
  const index = children.findIndex(child => child.type !== Comment)
  if (index === -1) {
    return children
  }
  const child = children[index]!
  const merged = child.props ? mergeProps(attrs, child.props) : attrs
  if (merged !== attrs) {
    delete merged.ref
    if (attrs['aria-describedby'] && child.props!['aria-describedby']) {
      merged['aria-describedby'] = joinDescribedBy(child.props!['aria-describedby'], attrs['aria-describedby'])
    }
  }
  const cloned = cloneVNode({ ...child, props: {} }, merged)
  if (cloned.props!.disabled === false && isPlainTag(cloned.type)) {
    cloned.props!.disabled = undefined
  }
  const ariaDisabled = ariaDisabledAttr(cloned.type, cloned.props!)
  if (ariaDisabled) {
    cloned.props!['aria-disabled'] = ariaDisabled
  }
  if (children.length === 1) {
    return cloned
  }
  children[index] = cloned
  return children
}

export const Slot = defineComponent({
  name: 'PrimitiveSlot',
  inheritAttrs: false,
  setup() {
    const { attrs, slots } = getCurrentInstance()!
    return () => renderSlotChild(attrs, slots)
  }
})

export const Primitive = defineComponent({
  name: 'Primitive',
  inheritAttrs: false,
  props: {
    asChild: {
      type: Boolean,
      default: false
    },
    as: {
      type: [String, Object],
      default: 'div'
    }
  },
  setup(props) {
    const { attrs, slots } = getCurrentInstance()!
    const rawProps = toRaw(props)
    const asTag = rawProps.asChild ? 'template' : rawProps.as

    if (typeof asTag === 'string' && SELF_CLOSING_TAGS.includes(asTag)) {
      return () => h(asTag, attrs)
    }

    if (asTag !== 'template') {
      return () => {
        const unsafe = isUnsafeAs(rawProps.as)
        if (import.meta.dev && unsafe) {
          warnUnsafeAs(rawProps.as)
        }
        const tag = (unsafe ? 'div' : rawProps.as) as string | Component
        const ariaDisabled = ariaDisabledAttr(tag, attrs)
        return h(tag, ariaDisabled ? { ...attrs, 'aria-disabled': ariaDisabled } : attrs, { default: slots.default })
      }
    }

    return () => renderSlotChild(attrs, slots)
  }
})
