<script lang="ts">
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../../types/tv'
import theme from '../../theme/prose/img'

type ProseImg = ComponentConfig<typeof theme, AppConfig, 'img', 'ui.prose'>

export interface ProseImgProps {
  src: string
  alt: string
  width?: string | number
  height?: string | number
  class?: any
  /**
   * Zoom image on click
   * @defaultValue true
   */
  zoom?: boolean
  ui?: ProseImg['slots']
}
</script>

<script setup lang="ts">
import { ref, computed, nextTick, useAttrs, useId } from 'vue'
import { dialog } from '@ui-sdk/core/dialog'
import { Dialog, DialogTrigger, DialogBackdrop, DialogContent, DialogClose } from '@ui-sdk/vue/dialog'
import { useEventListener, createReusableTemplate } from '@vueuse/core'
import { useRuntimeConfig } from '#imports'
import ImageComponent, { useImage } from '#build/ui-image-component'
import { useComponentProps, useComponentOverrides } from '../../composables/useComponentProps'
import { useLocale } from '../../composables/useLocale'
import { omitObjectAttrs, resolveBaseURL } from '../../utils'
import { tv } from '../../utils/tv'
import { usePartClasses } from '../../utils/parts'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ProseImgProps>(), {
  zoom: true
})

const props = useComponentProps('prose.img', _props, theme)

const overrides = useComponentOverrides((ui: ProseImg['AppConfig']['ui']) => ui.prose?.img)

const { t } = useLocale()

// The image, with the props of the trigger it renders when it zooms
const [DefineImageTemplate, ReuseImageTemplate] = createReusableTemplate<{ trigger?: Record<string, unknown> }>({
  props: {
    trigger: { type: Object, required: false }
  }
})

const open = ref(false)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  zoom: props.zoom,
  open: open.value,
  width: !!props.width
}))

// The parts of the zoom dialog take the classes of their theme slot from here, not from a dialog around the image
usePartClasses([dialog], () => ui.value, () => props.ui, { only: ['backdrop', 'content', 'close'] })

const attrs = useAttrs()
const image = useImage?.()

const refinedSrc = computed(() => {
  const provider = (attrs.provider as string | undefined) || image?.options.provider
  return provider === 'ipx' || provider === 'ipxStatic' ? props.src : resolveBaseURL(props.src, useRuntimeConfig().app.baseURL)
})

// The name is only set while the zoom transition runs, so the image doesn't take part in page view transitions
const transitionName = `ui-prose-img-${useId().replace(/[^\w-]/g, '')}`
const transitioning = ref(false)

const transitionStyle = computed(() => transitioning.value ? { viewTransitionName: transitionName, viewTransitionClass: 'ui-prose-img' } : undefined)

// A request made while the zoom runs is applied once it ends, another transition would clear the name under it
let pending: boolean | undefined

async function setOpen(value: boolean) {
  if (transitioning.value) {
    pending = value
    return
  }

  if (value === open.value) {
    return
  }

  if (!document.startViewTransition) {
    open.value = value
    return
  }

  const reset = () => {
    transitioning.value = false

    if (pending !== undefined) {
      const next = pending
      pending = undefined
      setOpen(next)
    }
  }

  transitioning.value = true
  await nextTick()

  document.startViewTransition(async () => {
    open.value = value
    await nextTick()
  }).finished.then(reset, reset)
}

// The zoomed image sits beside the page, which keeps scrolling: a scroll closes it
if (props.zoom) {
  useEventListener(window, 'scroll', () => {
    setOpen(false)
  }, { passive: true })
}
</script>

<template>
  <DefineImageTemplate v-slot="{ trigger }">
    <component
      :is="ImageComponent"
      :src="refinedSrc"
      :alt="props.alt"
      :width="props.width"
      :height="props.height"
      v-bind="{ ...omitObjectAttrs($attrs), ...trigger }"
      :style="open ? undefined : transitionStyle"
      :class="ui.root({ class: [props.ui?.root, props.class] })"
    />
  </DefineImageTemplate>

  <Dialog v-if="props.zoom" :open="open" :modal="false" @update:open="setOpen">
    <DialogTrigger>
      <template #render="{ props: partProps }">
        <ReuseImageTemplate :trigger="partProps" />
      </template>
    </DialogTrigger>

    <DialogBackdrop />

    <!-- The image can't take focus, so focus stays where the press left it once the zoom closes. The zoom renders in place, so the press that closes it is cancelled here, or a link around the image would follow it -->
    <DialogContent final-focus="none" @click.stop.prevent>
      <DialogClose :aria-label="t('dialog.close')">
        <component
          :is="ImageComponent"
          :src="refinedSrc"
          :alt="props.alt"
          v-bind="omitObjectAttrs($attrs)"
          :style="transitionStyle"
          :class="ui.zoomedImage({ class: props.ui?.zoomedImage })"
        />
      </DialogClose>
    </DialogContent>
  </Dialog>

  <ReuseImageTemplate v-else />
</template>
