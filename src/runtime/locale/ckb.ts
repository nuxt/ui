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
      hidePassword: 'شاردنەوەی تێپەڕەوشە',
      showPassword: 'پیشاندانی تێپەڕەوشە',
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
    breadcrumb: {
      label: 'ڕێڕەوی پەڕەکان'
    },
    button: {
      pending: 'بارکردن'
    },
    calendar: {
      label: 'بەرواری ڕووداو',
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
      light: 'ڕووناک',
      switchToDark: 'گۆڕین بۆ دۆخی تاریک',
      switchToLight: 'گۆڕین بۆ دۆخی ڕووناک',
      system: 'سیستەم'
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
    pageToc: {
      title: 'لەم پەڕەیەدا'
    },
    dropdownMenu: {
      filterPlaceholder: 'گەڕان…',
      noMatch: 'هیچ ئەنجامێک نەدۆزرایەوە'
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
    dateInput: {
      day: 'ڕۆژ',
      dayPeriod: 'AM/PM',
      empty: 'بەتاڵ',
      era: 'سەردەم',
      hour: 'کاتژمێر',
      minute: 'خولەک',
      month: 'مانگ',
      second: 'چرکە',
      timeZoneName: 'ناوچەی کات',
      year: 'ساڵ'
    },
    combobox: {
      clear: 'سڕینەوە',
      create: 'زیادکردنی "{label}"',
      filterPlaceholder: 'گەڕان…',
      loading: 'بارکردن',
      noData: 'هیچ داتایەک نییە',
      noMatch: 'هیچ ئەنجامێک نەدۆزرایەوە',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'هەڵسەنگاندن بە {value} لە {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'کاتژمێر',
      minute: 'خولەک',
      second: 'چرکە',
      timeZoneName: 'ناوچەی کات'
    },
    menu: {
      pending: 'بارکردن'
    },
    listbox: {
      noData: 'هیچ داتایەک نییە'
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
    otpInput: {
      input: 'کۆدی PIN، پیتی {index} لە {length}'
    },
    pricingTable: {
      caption: 'بەراورکردنی پلانی نرخدانان'
    },
    prose: {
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
      toggle: 'گۆڕین'
    },
    select: {
      clear: 'سڕینەوە',
      filterPlaceholder: 'گەڕان…',
      loading: 'بارکردن',
      more: '{count} more',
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
      label: 'ئاگادارکردنەوە',
      viewport: 'ئاگادارکردنەوەکان ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'بارکردن',
      pending: 'بارکردن'
    }
  }
})
