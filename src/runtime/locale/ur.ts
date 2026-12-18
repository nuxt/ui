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
    blogPost: {
      link: 'پوسٹ کا لنک'
    },
    breadcrumb: {
      label: 'نیویگیشن کا راستہ'
    },
    button: {
      pending: 'لوڈ ہو رہا ہے'
    },
    calendar: {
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
    changelogVersion: {
      link: 'ورژن کا لنک'
    },
    chart: {
      label: 'چارٹ'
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
      label: 'رنگ موڈ',
      light: 'روشن',
      switchToDark: 'تاریک موڈ میں تبدیل کریں',
      switchToLight: 'روشن موڈ میں تبدیل کریں',
      system: 'سسٹم'
    },
    colorPicker: {
      alpha: 'الفا',
      blue: 'نیلا',
      brightness: 'چمک',
      chroma: 'کروما',
      chromaLightness: 'کروما اور ہلکا پن',
      green: 'سبز',
      hue: 'رنگت',
      lightness: 'ہلکا پن',
      red: 'سرخ',
      redGreen: 'سرخ اور سبز',
      saturation: 'سیچوریشن',
      saturationBrightness: 'سیچوریشن اور چمک',
      saturationLightness: 'سیچوریشن اور ہلکا پن'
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
    pageCard: {
      link: 'کارڈ کا لنک'
    },
    pageFeature: {
      link: 'فیچر کا لنک'
    },
    pageToc: {
      title: 'اس صفحے پر'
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
    editorDragHandle: {
      label: 'منتقل کرنے کے لیے گھسیٹیں'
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
    datePicker: {
      clear: 'تاریخ صاف کریں',
      trigger: 'تاریخ منتخب کریں',
      triggerRange: 'تاریخیں منتخب کریں'
    },
    combobox: {
      clear: 'صاف کریں',
      create: '"{label}" بنائیں',
      filterPlaceholder: 'تلاش کریں…',
      loading: 'لوڈ ہو رہا ہے',
      noData: 'کوئی ڈیٹا نہیں',
      noMatch: 'کوئی ملتا جلتا ڈیٹا نہیں ملا',
      remove: '{label} ہٹائیں',
      removed: '{label} ہٹا دیا گیا',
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
      rate: '{length} میں سے {value} کی درجہ بندی کریں',
      rated: '{length} میں سے {value} کی درجہ بندی'
    },
    resizable: {
      resize: 'سائز تبدیل کریں'
    },
    menu: {
      pending: 'لوڈ ہو رہا ہے'
    },
    navigationMenu: {
      more: '{label} کے مزید صفحات'
    },
    listbox: {
      noData: 'کوئی ڈیٹا نہیں'
    },
    localeSelect: {
      label: 'زبان'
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
    passwordInput: {
      show: 'پاس ورڈ دکھائیں'
    },
    pricingTable: {
      caption: 'قیمت کے پلانز کا موازنہ',
      included: 'شامل',
      notIncluded: 'شامل نہیں'
    },
    prose: {
      card: {
        link: 'کارڈ کا لنک'
      },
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
      field: {
        required: 'لازمی'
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
      title: 'نیویگیشن',
      toggle: 'ٹوگل کریں'
    },
    select: {
      clear: 'صاف کریں',
      filterPlaceholder: 'تلاش کریں…',
      loading: 'لوڈ ہو رہا ہے',
      more: '{count} مزید',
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
      region: 'اطلاعات',
      viewport: 'اطلاعات ({hotkey})'
    },
    tree: {
      collapsed: 'سکڑا ہوا',
      expanded: 'پھیلا ہوا',
      loadFailed: '{label} لوڈ نہیں ہو سکا۔',
      loading: 'لوڈ ہو رہا ہے',
      pending: 'لوڈ ہو رہا ہے'
    },
    triggerMenu: {
      loading: 'لوڈ ہو رہا ہے',
      noMatch: 'کوئی ملتا جلتا ڈیٹا نہیں ملا',
      pending: 'لوڈ ہو رہا ہے',
      results: '{count} نتائج'
    }
  }
})
