import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: '',
    list: 'flex items-center gap-1',
    item: 'flex',
    link: '',
    label: 'min-w-5 text-center',
    // The step icons point the LTR way, mirrored in right-to-left text
    first: 'rtl:*:data-[slot=button-leading-icon]:-scale-x-100',
    previous: 'rtl:*:data-[slot=button-leading-icon]:-scale-x-100',
    next: 'rtl:*:data-[slot=button-leading-icon]:-scale-x-100',
    last: 'rtl:*:data-[slot=button-leading-icon]:-scale-x-100',
    ellipsis: 'pointer-events-none',
    ellipsisIcon: ''
  }
})
