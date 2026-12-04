<script setup lang="ts">
import { SHADE_LADDER, SURFACE_GROUPS } from '../../../utils/theme/engine'
import { keepPanels, paletteShade, toolbarPanelClass } from '../../../utils/theme/studio'

/**
 * The background, text and border shades the page takes from the neutral
 * ramp, and how much of the ink each fill and border takes, one section per
 * group with its own reset.
 */
const props = defineProps<{
  /** Stacked in the mobile menu: the panel takes the trigger's width, like a select. */
  vertical?: boolean
}>()

const { rampChip } = useThemeStudio()
const { sections } = useTokenShades('neutral')
const { sections: opacitySections } = useTokenOpacities()
const { groupDirtyFlags } = useThemeStudioToolbar()
const studioIcons = useStudioIcons()

const groups = SURFACE_GROUPS.map((group) => {
  const groupSections = sections.filter(section => section.group === group.key)
  const groupOpacities = opacitySections.filter(section => section.group === group.key)
  const sliders = [...groupSections, ...groupOpacities].flatMap(section => Object.values(section.sliders))
  return {
    ...group,
    sections: groupSections,
    opacities: groupOpacities,
    dirty: computed(() => sliders.some(slider => slider.dirty.value)),
    reset: () => sliders.forEach(slider => slider.reset())
  }
})

// The shade a neutral token sits on in a mode, as a color
function shadeColor(token: string, mode: 'light' | 'dark') {
  const stop = SHADE_LADDER[sections.find(section => section.token === token)?.sliders[mode].model.value ?? 0]!
  return stop === 'white' || stop === 'black' ? stop : paletteShade(rampChip('neutral'), stop)
}

// What an opacity paints on the page of its mode: the ink mixed on the page color,
// in sRGB like the browser composites the translucent token
const swatches = computed(() => Object.fromEntries(opacitySections.map(section => [section.token, Object.fromEntries((['light', 'dark'] as const).map(mode => [
  mode,
  `color-mix(in srgb, ${shadeColor('--ui-bg-default', mode)}, ${shadeColor('--ui-ink', mode)} ${section.sliders[mode].model.value}%)`
]))])))

const open = ref(false)
const dirty = groupDirtyFlags.surfaces

const content = computed(() => [...toolbarPanelClass(props.vertical), 'divide-y divide-default *:p-3'])
</script>

<template>
  <UPopover v-model:open="open" :content="{ align: 'center', onInteractOutside: keepPanels }" :ui="{ content }">
    <ThemeStudioToolbarTrigger
      label="Surfaces"
      :icon="studioIcons.layers"
      :dirty="dirty"
      :open="open"
      :class="vertical ? 'w-full' : 'w-38'"
      aria-label="Surfaces"
    />

    <template #content>
      <ThemeStudioSection
        v-for="group in groups"
        :key="group.key"
        :label="group.label"
        resettable
        :reset-dirty="group.dirty.value"
        @reset="group.reset"
      >
        <p v-if="group.description" class="text-xs text-muted mb-1">
          {{ group.description }}
        </p>

        <div class="flex flex-col gap-2">
          <ThemeStudioColorShadeGroup
            v-for="section in group.sections"
            :key="section.token"
            :label="section.label"
            :sliders="section.sliders"
            :chip="rampChip(section.ramp)"
          />

          <ThemeStudioColorShadeGroup
            v-for="section in group.opacities"
            :key="section.token"
            :label="section.label"
            :sliders="section.sliders"
            :swatches="swatches[section.token]"
            percent
          />
        </div>
      </ThemeStudioSection>
    </template>
  </UPopover>
</template>
