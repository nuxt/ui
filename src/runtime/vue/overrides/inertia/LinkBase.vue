<script lang="ts">
import type { LinkProps } from '../../../components/Link.vue'

export interface LinkBaseProps {
  as?: string
  type?: string
  disabled?: boolean
  onClick?: ((e: MouseEvent) => void) | Array<((e: MouseEvent) => void)>
  href?: string
  target?: LinkProps['target']
  rel?: LinkProps['rel']
  active?: boolean
  isExternal?: boolean
}
</script>

<script setup lang="ts">
import { Primitive } from '../../../utils/primitive'
import { Link as InertiaLink } from '@inertiajs/vue3'
import { isUnsafeAs } from '../../../utils'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<LinkBaseProps>(), {
  as: 'button',
  type: 'button'
})

function onClickWrapper(e: MouseEvent) {
  if (props.disabled) {
    e.stopPropagation()
    e.preventDefault()
    return
  }

  const results: unknown[] = []

  if (props.onClick) {
    for (const onClick of Array.isArray(props.onClick) ? props.onClick : [props.onClick]) {
      results.push(onClick(e))
    }
  }

  // Returned so Vue routes async handler errors to `onErrorCaptured`
  return Promise.all(results)
}
</script>

<template>
  <InertiaLink
    v-if="!!href && !isExternal && !disabled"
    :href="href"
    v-bind="{
      rel,
      target,
      ...$attrs
    }"
    @click="onClickWrapper"
  >
    <slot />
  </InertiaLink>
  <Primitive
    v-else
    v-bind="href ? {
      'as': 'a',
      'href': disabled ? undefined : href,
      'aria-disabled': disabled ? 'true' : undefined,
      'role': disabled ? 'link' : undefined,
      'tabindex': disabled ? -1 : undefined,
      'rel': rel,
      'target': target,
      ...$attrs
    } : as === 'button' || isUnsafeAs(as) ? {
      as: 'button',
      type,
      disabled,
      ...$attrs
    } : {
      as,
      ...$attrs
    }"
    @click="onClickWrapper"
  >
    <slot />
  </Primitive>
</template>
