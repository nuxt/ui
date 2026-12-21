import { defineTheme } from '../../utils/theme'

export default defineTheme({
  slots: {
    root: 'relative group my-(--ui-prose-flow)',
    // The anchor name stays inside its list, so each indicator only looks through its own tabs
    list: 'relative flex items-center gap-1 border border-default dark:border-strong bg-default border-b-0 rounded-t-md overflow-x-auto p-1.5 pe-10 [anchor-scope:--code-group-tab]',
    // UI SDK measures the selected tab into `--active-tab-*` in the browser. Until then, on a page rendered
    // on the server, the indicator is anchored to that tab in CSS
    indicator: 'absolute inset-y-1.5 [position-anchor:--code-group-tab] left-(--active-tab-left,anchor(left)) w-(--active-tab-width,anchor-size(width)) transition-[left,width] duration-200 ease-out data-[activation-direction=none]:transition-none motion-reduce:transition-none bg-soft rounded-md shadow-xs',
    tab: 'relative inline-flex items-center gap-1.5 text-default data-selected:text-strong data-selected:[anchor-name:--code-group-tab] hover:bg-tint px-2 py-1 text-xs/5 rounded-md data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) outline-focus focus-visible:outline-(length:--ui-focus-width) transition-colors',
    tabIcon: 'size-3.5 shrink-0',
    label: 'truncate',
    // The code block inside lays out from the root, so its copy button sits in the tab list
    panel: '*:my-0! *:static!'
  }
})
