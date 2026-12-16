import { defineTheme } from '../utils/theme'

// UI SDK positions the thumbs inline, at the start of their point: each one is centered on it here.
// The area and the sliders are drawn by the gradients UI SDK writes in `--color-area-background`
// and `--color-slider-background`, or by the area's canvas where no gradient can
// UI SDK draws the hue at the color's saturation and lightness, one flat bar on black or a gray.
// In `hsv` and `hsl` the hue strip is drawn at full saturation instead, from red at 0° to red at 360°.
const hue = 'data-[channel=hue]:data-[orientation=vertical]:bg-[linear-gradient(to_top,red,yellow,lime,cyan,blue,magenta,red)] data-[channel=hue]:data-[orientation=horizontal]:bg-[linear-gradient(to_right,red,yellow,lime,cyan,blue,magenta,red)] data-[channel=hue]:data-[orientation=horizontal]:rtl:bg-[linear-gradient(to_left,red,yellow,lime,cyan,blue,magenta,red)]'

export default defineTheme({
  slots: {
    root: 'flex gap-4 data-disabled:opacity-(--ui-disabled-opacity)',
    area: 'shrink-0 rounded-md bg-(image:--color-area-background)',
    areaCanvas: 'rounded-md',
    areaThumb: 'size-4 -translate-1/2 rtl:translate-x-1/2 rounded-full ring-2 ring-white cursor-pointer data-disabled:cursor-not-allowed data-readonly:cursor-default outline-accent-focus focus-visible:outline-(length:--ui-focus-width)',
    // The alpha channel is drawn over a checkerboard, so its transparent end shows as such
    slider: 'shrink-0 rounded-md bg-(image:--color-slider-background) data-[orientation=horizontal]:h-2 data-[orientation=vertical]:w-2 data-[channel=alpha]:[background:var(--color-slider-background),repeating-conic-gradient(var(--ui-bg-strong)_0_25%,var(--ui-bg-default)_0_50%)_0_0/8px_8px]',
    sliderThumb: 'size-4 rounded-full bg-(--color-picker-color) ring-2 ring-white cursor-pointer data-disabled:cursor-not-allowed data-readonly:cursor-default outline-accent-focus focus-visible:outline-(length:--ui-focus-width) data-[orientation=horizontal]:top-1/2 data-[orientation=horizontal]:-translate-1/2 data-[orientation=horizontal]:rtl:translate-x-1/2 data-[orientation=vertical]:inset-s-1/2 data-[orientation=vertical]:-translate-x-1/2 data-[orientation=vertical]:rtl:translate-x-1/2 data-[orientation=vertical]:translate-y-1/2',
    swatch: 'shrink-0 size-8 rounded-md bg-(--color-picker-color) ring ring-inset ring-default',
    swatches: 'flex flex-wrap gap-1.5',
    // The text input, an outline field of the picker's size
    input: 'min-w-0 rounded-md bg-default ring ring-inset ring-strong text-strong placeholder:text-faint px-(--ui-control-px) py-(--ui-control-py) outline-accent-focus focus-visible:outline-(length:--ui-focus-width) focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-(--ui-disabled-opacity) transition-colors',
    // A number input for one channel, the text input's look at a fixed width
    channelInput: 'w-16 min-w-0 rounded-md bg-default ring ring-inset ring-strong text-strong placeholder:text-faint px-(--ui-control-px) py-(--ui-control-py) outline-accent-focus focus-visible:outline-(length:--ui-focus-width) focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-(--ui-disabled-opacity) transition-colors tabular-nums',
    // A Button, styled by it
    eyeDropper: '',
    swatchItem: 'size-6 rounded-md bg-(--color-picker-color) ring ring-inset ring-default cursor-pointer data-selected:outline-2 data-selected:outline-offset-2 data-selected:outline-default data-disabled:cursor-not-allowed data-readonly:cursor-default outline-accent-focus focus-visible:outline-(length:--ui-focus-width)'
  },
  variants: {
    space: {
      hsv: { slider: hue },
      hsl: { slider: hue },
      srgb: '',
      oklch: ''
    },
    size: {
      xs: {
        input: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:calc(var(--ui-control-py-xs)-var(--ui-control-text-step,0px)/2)] text-[calc(var(--ui-control-text-xs)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-xs--line-height)+var(--ui-control-text-step,0px))]',
        channelInput: '[--ui-control-px:var(--ui-control-px-xs)] [--ui-control-py:calc(var(--ui-control-py-xs)-var(--ui-control-text-step,0px)/2)] text-[calc(var(--ui-control-text-xs)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-xs--line-height)+var(--ui-control-text-step,0px))]',
        area: 'size-38',
        slider: 'data-[orientation=vertical]:h-38'
      },
      sm: {
        input: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:calc(var(--ui-control-py-sm)-var(--ui-control-text-step,0px)/2)] text-[calc(var(--ui-control-text-sm)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-sm--line-height)+var(--ui-control-text-step,0px))]',
        channelInput: '[--ui-control-px:var(--ui-control-px-sm)] [--ui-control-py:calc(var(--ui-control-py-sm)-var(--ui-control-text-step,0px)/2)] text-[calc(var(--ui-control-text-sm)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-sm--line-height)+var(--ui-control-text-step,0px))]',
        area: 'size-40',
        slider: 'data-[orientation=vertical]:h-40'
      },
      md: {
        input: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:calc(var(--ui-control-py-md)-var(--ui-control-text-step,0px)/2)] text-[calc(var(--ui-control-text-md)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-md--line-height)+var(--ui-control-text-step,0px))]',
        channelInput: '[--ui-control-px:var(--ui-control-px-md)] [--ui-control-py:calc(var(--ui-control-py-md)-var(--ui-control-text-step,0px)/2)] text-[calc(var(--ui-control-text-md)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-md--line-height)+var(--ui-control-text-step,0px))]',
        area: 'size-42',
        slider: 'data-[orientation=vertical]:h-42'
      },
      lg: {
        input: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:calc(var(--ui-control-py-lg)-var(--ui-control-text-step,0px)/2)] text-[calc(var(--ui-control-text-lg)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-lg--line-height)+var(--ui-control-text-step,0px))]',
        channelInput: '[--ui-control-px:var(--ui-control-px-lg)] [--ui-control-py:calc(var(--ui-control-py-lg)-var(--ui-control-text-step,0px)/2)] text-[calc(var(--ui-control-text-lg)+var(--ui-control-text-step,0px))]/[calc(var(--ui-control-text-lg--line-height)+var(--ui-control-text-step,0px))]',
        area: 'size-44',
        slider: 'data-[orientation=vertical]:h-44'
      },
      xl: {
        input: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)',
        channelInput: '[--ui-control-px:var(--ui-control-px-xl)] [--ui-control-py:var(--ui-control-py-xl)] text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)',
        area: 'size-46',
        slider: 'data-[orientation=vertical]:h-46'
      }
    }
  },
  defaultVariants: {
    space: 'hsv',
    size: 'md'
  }
})
