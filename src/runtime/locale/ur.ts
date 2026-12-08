import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'اردو',
  code: 'ur',
  dir: 'rtl',
  messages: {
    alert: {
      close: 'بند کریں'
    },
    alertDialog: {
      cancel: 'منسوخ کریں',
      confirm: 'جاری رکھیں',
      pending: 'لوڈ ہو رہا ہے'
    },
    authForm: {
      hidePassword: 'پاس ورڈ چھپائیں',
      showPassword: 'پاس ورڈ دکھائیں',
      submit: 'جاری رکھیں'
    },
    autocomplete: {
      clear: 'صاف کریں',
      loading: 'لوڈ ہو رہا ہے',
      noData: 'کوئی ڈیٹا نہیں',
      noMatch: 'کوئی ملتا جلتا ڈیٹا نہیں ملا',
      results: '{count} نتائج',
      trigger: 'اختیارات دکھائیں'
    },
    banner: {
      close: 'بند کریں'
    },
    breadcrumb: {
      label: 'نیویگیشن کا راستہ'
    },
    button: {
      pending: 'لوڈ ہو رہا ہے'
    },
    calendar: {
      label: 'تقریب کی تاریخ',
      monthPicker: 'مہینے کا انتخاب',
      nextMonth: 'اگلا مہینہ',
      nextYear: 'اگلا سال',
      prevMonth: 'پچھلا مہینہ',
      prevYear: 'پچھلا سال',
      yearPicker: 'سال کا انتخاب'
    },
    carousel: {
      dots: 'دکھانے کے لیے سلائیڈ منتخب کریں',
      next: 'اگلا',
      prev: 'پچھلا',
      roledescription: 'کیروسل',
      slide: 'سلائیڈ',
      slideLabel: '{total} میں سے {slide}'
    },
    chatAttachment: {
      uploading: 'اپ لوڈ ہو رہا ہے',
      error: 'اپ لوڈ ناکام ہو گیا'
    },
    chatMessages: {
      autoScroll: 'نیچے سکرول کریں'
    },
    chatPrompt: {
      placeholder: 'یہاں اپنا پیغام لکھیں…',
      queue: 'قطار میں پیغامات',
      sendNow: 'ابھی بھیجیں',
      edit: 'ترمیم کریں',
      remove: 'ہٹائیں'
    },
    chatPromptSubmit: {
      label: 'پیغام بھیجیں',
      reload: 'دوبارہ کوشش کریں',
      stop: 'تخلیق روکیں'
    },
    chatReasoning: {
      thinking: 'سوچ رہا ہے…',
      thought: 'سوچا',
      thoughtFor: '{duration} سوچا'
    },
    checkboxGroup: {
      selectAll: 'سب منتخب کریں'
    },
    colorMode: {
      dark: 'تاریک',
      light: 'روشن',
      switchToDark: 'تاریک موڈ میں تبدیل کریں',
      switchToLight: 'روشن موڈ میں تبدیل کریں',
      system: 'سسٹم'
    },
    command: {
      back: 'واپس',
      close: 'بند کریں',
      filterPlaceholder: 'کمانڈ ٹائپ کریں یا تلاش کریں…',
      loading: 'لوڈ ہو رہا ہے',
      noData: 'کوئی ڈیٹا نہیں',
      noMatch: 'کوئی ملتا جلتا ڈیٹا نہیں ملا',
      pending: 'لوڈ ہو رہا ہے',
      results: '{count} نتائج'
    },
    contentSearch: {
      links: 'لنکس',
      search: 'نتائج',
      theme: 'تھیم'
    },
    contentSearchButton: {
      label: 'تلاش کریں…'
    },
    pageToc: {
      title: 'اس صفحے پر'
    },
    dropdownMenu: {
      filterPlaceholder: 'تلاش کریں…',
      noMatch: 'کوئی ملتا جلتا ڈیٹا نہیں ملا'
    },
    dashboardSearch: {
      theme: 'تھیم'
    },
    dashboardSearchButton: {
      label: 'تلاش کریں…'
    },
    dashboardSidebarCollapse: {
      collapse: 'سائیڈ بار کو سکیڑیں',
      expand: 'سائیڈ بار کو پھیلائیں'
    },
    dashboardSidebarToggle: {
      close: 'سائیڈ بار بند کریں',
      open: 'سائیڈ بار کھولیں'
    },
    drawer: {
      close: 'بند کریں',
      pending: 'لوڈ ہو رہا ہے',
      resize: 'سائز تبدیل کریں'
    },
    editorEmojiMenu: {
      label: 'ایموجیز'
    },
    editorMentionMenu: {
      label: 'تذکرے'
    },
    editorSuggestionMenu: {
      label: 'تجاویز'
    },
    error: {
      clear: 'ہوم پیج پر واپس جائیں'
    },
    fileInput: {
      removeFile: '{filename} ہٹائیں'
    },
    header: {
      close: 'مینو بند کریں',
      open: 'مینو کھولیں'
    },
    dateInput: {
      day: 'دن',
      dayPeriod: 'AM/PM',
      empty: 'خالی',
      era: 'دور',
      hour: 'گھنٹہ',
      minute: 'منٹ',
      month: 'مہینہ',
      second: 'سیکنڈ',
      timeZoneName: 'ٹائم زون',
      year: 'سال'
    },
    combobox: {
      clear: 'صاف کریں',
      create: '"{label}" بنائیں',
      filterPlaceholder: 'تلاش کریں…',
      loading: 'لوڈ ہو رہا ہے',
      noData: 'کوئی ڈیٹا نہیں',
      noMatch: 'کوئی ملتا جلتا ڈیٹا نہیں ملا',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} نتائج',
      selectAll: 'سب منتخب کریں',
      trigger: 'اختیارات دکھائیں'
    },
    input: {
      clear: 'صاف کریں'
    },
    numberInput: {
      decrement: 'کمی',
      increment: 'اضافہ',
      roledescription: 'عددی فیلڈ'
    },
    rating: {
      rate: '{length} میں سے {value} کی درجہ بندی کریں'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'گھنٹہ',
      minute: 'منٹ',
      second: 'سیکنڈ',
      timeZoneName: 'ٹائم زون'
    },
    menu: {
      pending: 'لوڈ ہو رہا ہے'
    },
    listbox: {
      noData: 'کوئی ڈیٹا نہیں'
    },
    dialog: {
      close: 'بند کریں',
      pending: 'لوڈ ہو رہا ہے'
    },
    pagination: {
      first: 'پہلا صفحہ',
      label: 'صفحہ بندی',
      last: 'آخری صفحہ',
      next: 'اگلا صفحہ',
      page: 'صفحہ {page}',
      prev: 'پچھلا صفحہ'
    },
    otpInput: {
      input: 'PIN کوڈ، {length} میں سے حرف {index}'
    },
    pricingTable: {
      caption: 'قیمت کے پلانز کا موازنہ'
    },
    prose: {
      codeCollapse: {
        closeText: 'سکیڑیں',
        label: '{name} {text}',
        name: 'کوڈ',
        openText: 'پھیلائیں'
      },
      collapsible: {
        closeText: 'چھپائیں',
        label: '{name} {text}',
        name: 'خصوصیات',
        openText: 'دکھائیں'
      },
      pre: {
        copy: 'کوڈ کاپی کریں'
      },
      prompt: {
        copy: 'پرامپٹ کاپی کریں',
        openIn: '{name} میں کھولیں'
      }
    },
    sidebar: {
      close: 'بند کریں',
      toggle: 'ٹوگل کریں'
    },
    select: {
      clear: 'صاف کریں',
      filterPlaceholder: 'تلاش کریں…',
      loading: 'لوڈ ہو رہا ہے',
      more: '{count} more',
      noData: 'کوئی ڈیٹا نہیں',
      noMatch: 'کوئی ملتا جلتا ڈیٹا نہیں ملا',
      results: '{count} نتائج',
      selectAll: 'سب منتخب کریں'
    },
    skeleton: {
      label: 'لوڈ ہو رہا ہے'
    },
    slider: {
      max: 'زیادہ سے زیادہ',
      min: 'کم سے کم',
      thumb: 'ہینڈل',
      value: '{total} میں سے قدر {index}'
    },
    stepper: {
      announcement: '{total} میں سے مرحلہ {step}',
      label: 'پیش رفت'
    },
    table: {
      noData: 'کوئی ڈیٹا نہیں'
    },
    toast: {
      close: 'بند کریں'
    },
    toaster: {
      label: 'اطلاع',
      viewport: 'اطلاعات ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'لوڈ ہو رہا ہے',
      pending: 'لوڈ ہو رہا ہے'
    }
  }
})
