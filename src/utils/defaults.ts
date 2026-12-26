import icons from '../runtime/theme/icons'

export function getDefaultConfig(tailwindPrefix?: string) {
  return {
    icons,
    prefix: tailwindPrefix,
    tv: {
      prefix: tailwindPrefix
    }
  }
}

export const defaultOptions = {
  prefix: 'U',
  fonts: true,
  colorMode: true,
  css: 'tailwindcss' as 'tailwindcss' | 'unocss',
  tailwindPrefix: undefined,
  componentDetection: true,
  eslint: undefined
}
