import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: '',
    // The trigger of the parts, laid out like an accordion's. UCollapsible binds it to what its slot renders
    trigger: 'flex items-center w-full min-w-0 gap-1.5 font-medium text-sm text-start rounded-md outline-focus focus-visible:outline-(length:--ui-focus-width) data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity)',
    // The height is measured by UI SDK while the panel opens or closes, and `auto` once open
    panel: 'h-(--collapsible-panel-height) overflow-y-clip transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none'
  }
})
