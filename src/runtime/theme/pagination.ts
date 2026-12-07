import { defineTheme } from '../utils/theme'

export default defineTheme({
  slots: {
    root: '',
    list: 'flex items-center gap-1',
    item: 'flex',
    link: '',
    label: 'min-w-5 text-center',
    first: '',
    previous: '',
    next: '',
    last: '',
    ellipsis: 'pointer-events-none',
    ellipsisIcon: ''
  }
})
