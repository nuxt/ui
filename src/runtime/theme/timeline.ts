import { colorVariant } from './color'
import { defineTheme } from '../utils/theme'

// The status is read from the item around a part: the marker is a `UAvatar`, which gives its attributes to its image
export default defineTheme({
  slots: {
    root: 'flex gap-1.5',
    item: 'relative flex flex-1 gap-3 rounded-md outline-focus focus-visible:outline-(length:--ui-focus-width)',
    container: 'relative flex items-center gap-1.5',
    marker: 'text-muted bg-soft in-data-complete:text-accent-contrast in-data-complete:bg-accent in-data-current:text-accent-contrast in-data-current:bg-accent',
    // The line to the next event: filled once the event is done, and from the current event when the next one is done.
    // The last event has none, also in markup rendered on the server, where UI SDK hasn't set `data-last` yet
    connector: 'flex-1 rounded-full bg-border-strong in-[[data-slot=timeline-item]:last-child]:hidden data-complete:bg-accent data-current:in-[[data-slot=timeline-item]:has(+[data-complete])]:bg-accent',
    wrapper: 'w-full',
    time: 'block text-faint text-xs/5',
    title: 'font-medium text-strong text-sm',
    description: 'text-muted text-wrap text-sm'
  },

  variants: {
    orientation: {
      horizontal: {
        root: 'flex-row w-full',
        item: 'flex-col',
        connector: 'h-0.5',
        wrapper: 'pe-[calc(var(--ui-control-size)/2+(--spacing(2.5)))]'
      },
      vertical: {
        root: 'flex-col',
        container: 'flex-col',
        connector: 'w-0.5',
        wrapper: 'mt-[calc(var(--ui-control-size)/2-(--spacing(2.5)))] pb-[calc(var(--ui-control-size)/2+(--spacing(2.5)))]'
      }
    },

    color: colorVariant({ root: '', marker: '' }),

    size: {
      '4xs': { root: '[--ui-control-size:--spacing(3.5)]' },
      '3xs': { root: '[--ui-control-size:--spacing(4)]' },
      '2xs': { root: '[--ui-control-size:--spacing(5)]' },
      'xs': { root: '[--ui-control-size:--spacing(6)]' },
      'sm': { root: '[--ui-control-size:--spacing(7)]' },
      'md': { root: '[--ui-control-size:--spacing(8)]' },
      'lg': { root: '[--ui-control-size:--spacing(9)]' },
      'xl': { root: '[--ui-control-size:--spacing(10)]' },
      '2xl': { root: '[--ui-control-size:--spacing(11)]' },
      '3xl': { root: '[--ui-control-size:--spacing(12)]' },
      '4xl': { root: '[--ui-control-size:--spacing(13)]' }
    }
  },

  defaultVariants: {
    size: 'md',
    color: 'primary',
    orientation: 'vertical'
  }
})
