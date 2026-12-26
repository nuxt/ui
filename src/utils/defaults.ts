import icons from '../runtime/theme/icons'

export function getDefaultConfig(classPrefix?: string) {
  return {
    icons,
    prefix: classPrefix,
    tv: {
      prefix: classPrefix
    }
  }
}

export const defaultOptions = {
  prefix: 'U',
  fonts: true,
  colorMode: true,
  css: 'tailwindcss' as 'tailwindcss' | 'unocss',
  classPrefix: undefined,
  componentDetection: true,
  eslint: undefined
}
