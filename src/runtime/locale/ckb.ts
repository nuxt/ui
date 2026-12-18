import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'کوردی',
  code: 'ckb',
  dir: 'rtl',
  messages: {
    alert: {
      close: 'داخستن'
    },
    alertDialog: {
      cancel: 'هەڵوەشاندنەوە',
      confirm: 'بەردەوام بە',
      pending: 'بارکردن'
    },
    authForm: {
      submit: 'بەردەوام بە'
    },
    autocomplete: {
      clear: 'سڕینەوە',
      loading: 'بارکردن',
      noData: 'هیچ داتایەک نییە',
      noMatch: 'هیچ ئەنجامێک نەدۆزرایەوە',
      results: '{count} ئەنجام',
      trigger: 'پیشاندانی هەڵبژاردەکان'
    },
    banner: {
      close: 'داخستن'
    },
    blogPost: {
      link: 'بەستەری بابەت'
    },
    breadcrumb: {
      label: 'ڕێڕەوی پەڕەکان'
    },
    button: {
      pending: 'بارکردن'
    },
    calendar: {
      monthPicker: 'هەڵبژاردنی مانگ',
      nextMonth: 'مانگی داهاتوو',
      nextYear: 'ساڵی داهاتوو',
      prevMonth: 'مانگی پێشوو',
      prevYear: 'ساڵی پێشوو',
      yearPicker: 'هەڵبژاردنی ساڵ'
    },
    carousel: {
      dots: 'سلایدێک هەڵبژێرە بۆ پیشاندان',
      next: 'دواتر',
      prev: 'پێشتر',
      roledescription: 'کارۆسێل',
      slide: 'سلاید',
      slideLabel: '{slide} لە {total}'
    },
    changelogVersion: {
      link: 'بەستەری وەشان'
    },
    chart: {
      label: 'هێڵکاری'
    },
    chatAttachment: {
      uploading: 'بارکردن',
      error: 'بارکردن سەرکەوتوو نەبوو'
    },
    chatMessages: {
      autoScroll: 'بۆ خوارەوە بڕۆ'
    },
    chatPrompt: {
      placeholder: 'نامەکەت لێرە بنوسە…',
      queue: 'نامە ڕیزکراوەکان',
      sendNow: 'ئێستا بنێرە',
      edit: 'دەستکاری',
      remove: 'لابردن'
    },
    chatPromptSubmit: {
      label: 'ناردن',
      reload: 'دووبارە هەوڵبدەرەوە',
      stop: 'وەستاندنی دروستکردن'
    },
    chatReasoning: {
      thinking: 'بیرکردنەوە…',
      thought: 'بیری کردەوە',
      thoughtFor: 'بە ماوەی {duration} بیری کردەوە'
    },
    checkboxGroup: {
      selectAll: 'هەمووی دیاری بکە'
    },
    colorMode: {
      dark: 'تاریک',
      label: 'دۆخی ڕەنگ',
      light: 'ڕووناک',
      switchToDark: 'گۆڕین بۆ دۆخی تاریک',
      switchToLight: 'گۆڕین بۆ دۆخی ڕووناک',
      system: 'سیستەم'
    },
    colorPicker: {
      alpha: 'ئەلفا',
      blue: 'شین',
      brightness: 'درەوشانەوە',
      chroma: 'کرۆما',
      chromaLightness: 'کرۆما و ڕووناکی',
      green: 'سەوز',
      hue: 'ڕەنگ',
      lightness: 'ڕووناکی',
      red: 'سوور',
      redGreen: 'سوور و سەوز',
      saturation: 'تێری',
      saturationBrightness: 'تێری و درەوشانەوە',
      saturationLightness: 'تێری و ڕووناکی'
    },
    command: {
      back: 'گەڕانەوە',
      close: 'داخستن',
      filterPlaceholder: 'فەرمانێک بنووسە یان بگەڕێ…',
      loading: 'بارکردن',
      noData: 'هیچ داتایەک نییە',
      noMatch: 'هیچ ئەنجامێک نەدۆزرایەوە',
      pending: 'بارکردن',
      results: '{count} ئەنجام'
    },
    contentSearch: {
      links: 'بەستەرەکان',
      search: 'ئەنجامەکان',
      theme: 'ڕووکار'
    },
    contentSearchButton: {
      label: 'گەڕان…'
    },
    pageCard: {
      link: 'بەستەری کارت'
    },
    pageFeature: {
      link: 'بەستەری تایبەتمەندی'
    },
    pageToc: {
      title: 'لەم پەڕەیەدا'
    },
    dashboardSearch: {
      theme: 'ڕووکار'
    },
    dashboardSearchButton: {
      label: 'گەڕان…'
    },
    dashboardSidebarCollapse: {
      collapse: 'داخستنی لای تەنیشت',
      expand: 'فراوانکردنی لای تەنیشت'
    },
    dashboardSidebarToggle: {
      close: 'داخستنی لاتەنیشت',
      open: 'کردنەوەی لاتەنیشت'
    },
    drawer: {
      close: 'داخستن',
      pending: 'بارکردن',
      resize: 'گۆڕینی قەبارە'
    },
    editorDragHandle: {
      label: 'ڕایبکێشە بۆ گواستنەوە'
    },
    editorEmojiMenu: {
      label: 'ئیمۆجییەکان'
    },
    editorMentionMenu: {
      label: 'ئاماژەکان'
    },
    editorSuggestionMenu: {
      label: 'پێشنیارەکان'
    },
    error: {
      clear: 'گەڕانەوە بۆ سەرەتا'
    },
    fileInput: {
      removeFile: '{filename} بسڕەوە'
    },
    header: {
      close: 'داخستنی پێڕست',
      open: 'کردنەوەی پێڕست'
    },
    datePicker: {
      clear: 'سڕینەوەی بەروار',
      trigger: 'هەڵبژاردنی بەروار',
      triggerRange: 'هەڵبژاردنی بەروارەکان'
    },
    combobox: {
      clear: 'سڕینەوە',
      create: 'زیادکردنی "{label}"',
      filterPlaceholder: 'گەڕان…',
      loading: 'بارکردن',
      noData: 'هیچ داتایەک نییە',
      noMatch: 'هیچ ئەنجامێک نەدۆزرایەوە',
      remove: 'لابردنی {label}',
      removed: '{label} لابرا',
      results: '{count} ئەنجام',
      selectAll: 'هەمووی دیاری بکە',
      trigger: 'پیشاندانی هەڵبژاردەکان'
    },
    input: {
      clear: 'سڕینەوە'
    },
    numberInput: {
      decrement: 'کەمکردنەوە',
      increment: 'زیادکردن',
      roledescription: 'خانەی ژمارە'
    },
    rating: {
      rate: 'هەڵسەنگاندن بە {value} لە {length}',
      rated: 'هەڵسەنگێنراوە بە {value} لە {length}'
    },
    resizable: {
      resize: 'گۆڕینی قەبارە'
    },
    menu: {
      pending: 'بارکردن'
    },
    navigationMenu: {
      more: 'لاپەڕەی زیاتری {label}'
    },
    listbox: {
      noData: 'هیچ داتایەک نییە'
    },
    localeSelect: {
      label: 'زمان'
    },
    dialog: {
      close: 'داخستن',
      pending: 'بارکردن'
    },
    pagination: {
      first: 'پەڕەی یەکەم',
      label: 'پەڕەبەندی',
      last: 'پەڕەی کۆتایی',
      next: 'پەڕەی دواتر',
      page: 'پەڕە {page}',
      prev: 'پەڕەی پێشوو'
    },
    passwordInput: {
      show: 'پیشاندانی تێپەڕەوشە'
    },
    pricingTable: {
      caption: 'بەراورکردنی پلانی نرخدانان',
      included: 'لەخۆگرتووە',
      notIncluded: 'لەخۆنەگرتووە'
    },
    prose: {
      card: {
        link: 'بەستەری کارت'
      },
      codeCollapse: {
        closeText: 'داخستنی',
        label: '{text} {name}',
        name: 'کۆد',
        openText: 'فراوانکردنی'
      },
      collapsible: {
        closeText: 'شاردنەوەی',
        label: '{text} {name}',
        name: 'تایبەتمەندییەکان',
        openText: 'پیشاندانی'
      },
      field: {
        required: 'پێویستە'
      },
      pre: {
        copy: 'لەبەرگرتنەوەی کۆد'
      },
      prompt: {
        copy: 'لەبەرگرتنەوەی فەرمان',
        openIn: 'کردنەوە لە {name}'
      }
    },
    sidebar: {
      close: 'داخستن',
      title: 'ڕێنیشاندەر',
      toggle: 'گۆڕین'
    },
    select: {
      clear: 'سڕینەوە',
      filterPlaceholder: 'گەڕان…',
      loading: 'بارکردن',
      more: '{count} زیاتر',
      noData: 'هیچ داتایەک نییە',
      noMatch: 'هیچ ئەنجامێک نەدۆزرایەوە',
      results: '{count} ئەنجام',
      selectAll: 'هەمووی دیاری بکە'
    },
    skeleton: {
      label: 'بارکردن'
    },
    slider: {
      max: 'زۆرترین',
      min: 'کەمترین',
      thumb: 'دەستگرە',
      value: 'بەهای {index} لە {total}'
    },
    stepper: {
      announcement: 'هەنگاوی {step} لە {total}',
      label: 'پێشکەوتن'
    },
    table: {
      noData: 'هیچ داتایەک نییە'
    },
    toast: {
      close: 'داخستن'
    },
    toaster: {
      region: 'ئاگادارکردنەوەکان',
      viewport: 'ئاگادارکردنەوەکان ({hotkey})'
    },
    tree: {
      collapsed: 'داخراوە',
      expanded: 'فراوانکراوە',
      loadFailed: 'نەتوانرا {label} باربکرێت.',
      loading: 'بارکردن',
      pending: 'بارکردن'
    },
    triggerMenu: {
      loading: 'بارکردن',
      noMatch: 'هیچ ئەنجامێک نەدۆزرایەوە',
      pending: 'بارکردن',
      results: '{count} ئەنجام'
    }
  }
})
