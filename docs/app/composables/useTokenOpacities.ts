import { TOKEN_OPACITY_TARGETS } from '../utils/theme/engine/types'

/**
 * Per-mode percent sliders for how much of shade 400 of `neutral` each fill
 * and border takes. The Surfaces panel sets them beside the shades, the same way.
 */
export function useTokenOpacities() {
  const { style, setStyle, baselineDoc } = useThemeStudio()

  /** The active preset's own opacities, what a row reset restores. */
  const baselineOpacities = computed(() => baselineDoc.value.style?.tokenOpacities ?? {})

  // Like the shades: only the touched mode is written, and reset restores the
  // BASELINE preset's value or deletes the entry when the preset made no choice.
  function control(token: string, defaults: { light: number, dark: number }, target: 'light' | 'dark') {
    const baseline = computed(() => baselineOpacities.value[token]?.[target])
    const model = computed({
      get: () => style.value.tokenOpacities?.[token]?.[target] ?? defaults[target],
      set: (value: number) => {
        // Back on the library default with no preset choice: no override, like
        // the export, so the theme isn't dirty while nothing would be written
        if (baseline.value === undefined && value === defaults[target]) return reset()
        setStyle({
          tokenOpacities: {
            ...style.value.tokenOpacities,
            [token]: { ...style.value.tokenOpacities?.[token], [target]: value }
          }
        })
      }
    })
    const dirty = computed(() => style.value.tokenOpacities?.[token]?.[target] !== baseline.value)
    function reset() {
      const entry: { light?: number, dark?: number } = { ...style.value.tokenOpacities?.[token] }
      if (baseline.value !== undefined) entry[target] = baseline.value
      else Reflect.deleteProperty(entry, target)
      const tokenOpacities = { ...style.value.tokenOpacities }
      if (Object.keys(entry).length) tokenOpacities[token] = entry
      else Reflect.deleteProperty(tokenOpacities, token)
      setStyle({ tokenOpacities })
    }
    return { model, dirty, reset }
  }

  const sections = TOKEN_OPACITY_TARGETS.map(target => ({
    ...target,
    sliders: {
      light: control(target.token, target.defaults, 'light'),
      dark: control(target.token, target.defaults, 'dark')
    }
  }))

  return { sections }
}
