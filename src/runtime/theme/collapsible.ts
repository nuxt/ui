import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: '',
    // The height is measured by UI SDK while the panel opens or closes, and `auto` once open
    panel: 'h-(--collapsible-panel-height) overflow-y-clip transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none'
  }
})
