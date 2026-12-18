import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'فارسی',
  code: 'fa-IR',
  dir: 'rtl',
  messages: {
    alert: {
      close: 'بستن'
    },
    alertDialog: {
      cancel: 'لغو',
      confirm: 'ادامه',
      pending: 'در حال بارگذاری'
    },
    authForm: {
      submit: 'ادامه'
    },
    autocomplete: {
      clear: 'پاک کردن',
      loading: 'در حال بارگذاری',
      noData: 'داده‌ای موجود نیست',
      noMatch: 'داده‌ای یافت نشد',
      results: '{count} نتیجه',
      trigger: 'نمایش گزینه‌ها'
    },
    banner: {
      close: 'بستن'
    },
    blogPost: {
      link: 'پیوند پست'
    },
    breadcrumb: {
      label: 'مسیر ناوبری'
    },
    button: {
      pending: 'در حال بارگذاری'
    },
    calendar: {
      monthPicker: 'انتخابگر ماه',
      nextMonth: 'ماه آینده',
      nextYear: 'سال آینده',
      prevMonth: 'ماه گذشته',
      prevYear: 'سال گذشته',
      yearPicker: 'انتخابگر سال'
    },
    carousel: {
      dots: 'اسلاید مورد نظر برای نمایش را انتخاب کنید',
      next: 'بعدی',
      prev: 'قبلی',
      roledescription: 'کاروسل',
      slide: 'اسلاید',
      slideLabel: '{slide} از {total}'
    },
    changelogVersion: {
      link: 'پیوند نسخه'
    },
    chart: {
      label: 'نمودار'
    },
    chatAttachment: {
      uploading: 'در حال بارگذاری',
      error: 'بارگذاری ناموفق بود'
    },
    chatMessages: {
      autoScroll: 'پیمایش به پایین'
    },
    chatPrompt: {
      placeholder: 'اینجا پیام خود را بنویسید…',
      queue: 'پیام‌های در صف',
      sendNow: 'ارسال فوری',
      edit: 'ویرایش',
      remove: 'حذف'
    },
    chatPromptSubmit: {
      label: 'ارسال',
      reload: 'تلاش دوباره',
      stop: 'توقف تولید'
    },
    chatReasoning: {
      thinking: 'در حال فکر کردن…',
      thought: 'فکر کرد',
      thoughtFor: 'به مدت {duration} فکر کرد'
    },
    checkboxGroup: {
      selectAll: 'انتخاب همه'
    },
    colorMode: {
      dark: 'تیره',
      label: 'حالت رنگ',
      light: 'روشن',
      switchToDark: 'تغییر به حالت تیره',
      switchToLight: 'تغییر به حالت روشن',
      system: 'سیستم'
    },
    colorPicker: {
      alpha: 'آلفا',
      blue: 'آبی',
      brightness: 'درخشندگی',
      chroma: 'کروما',
      chromaLightness: 'کروما و روشنایی',
      green: 'سبز',
      hue: 'فام',
      lightness: 'روشنایی',
      red: 'قرمز',
      redGreen: 'قرمز و سبز',
      saturation: 'اشباع',
      saturationBrightness: 'اشباع و درخشندگی',
      saturationLightness: 'اشباع و روشنایی'
    },
    command: {
      back: 'بازگشت',
      close: 'بستن',
      filterPlaceholder: 'یک دستور وارد کنید یا جستجو کنید…',
      loading: 'در حال بارگذاری',
      noData: 'داده‌ای موجود نیست',
      noMatch: 'داده‌ای یافت نشد',
      pending: 'در حال بارگذاری',
      results: '{count} نتیجه'
    },
    contentSearch: {
      links: 'پیوندها',
      search: 'نتایج',
      theme: 'تم'
    },
    contentSearchButton: {
      label: 'جستجو…'
    },
    pageCard: {
      link: 'پیوند کارت'
    },
    pageFeature: {
      link: 'پیوند ویژگی'
    },
    pageToc: {
      title: 'در این صفحه'
    },
    dashboardSearch: {
      theme: 'تم'
    },
    dashboardSearchButton: {
      label: 'جستجو…'
    },
    dashboardSidebarCollapse: {
      collapse: 'جمع کردن نوار کناری',
      expand: 'گسترش نوار کناری'
    },
    dashboardSidebarToggle: {
      close: 'بستن نوار کناری',
      open: 'باز کردن نوار کناری'
    },
    drawer: {
      close: 'بستن',
      pending: 'در حال بارگذاری',
      resize: 'تغییر اندازه'
    },
    editorDragHandle: {
      label: 'برای جابه‌جایی بکشید'
    },
    editorEmojiMenu: {
      label: 'ایموجی‌ها'
    },
    editorMentionMenu: {
      label: 'اشاره‌ها'
    },
    editorSuggestionMenu: {
      label: 'پیشنهادها'
    },
    error: {
      clear: 'بازگشت به صفحه اصلی'
    },
    fileInput: {
      removeFile: 'حذف {filename}'
    },
    header: {
      close: 'بستن منو',
      open: 'باز کردن منو'
    },
    datePicker: {
      clear: 'پاک کردن تاریخ',
      trigger: 'انتخاب تاریخ',
      triggerRange: 'انتخاب تاریخ‌ها'
    },
    combobox: {
      clear: 'پاک کردن',
      create: 'ایجاد "{label}"',
      filterPlaceholder: 'جستجو…',
      loading: 'در حال بارگذاری',
      noData: 'داده‌ای موجود نیست',
      noMatch: 'داده‌ای یافت نشد',
      remove: 'حذف {label}',
      removed: '{label} حذف شد',
      results: '{count} نتیجه',
      selectAll: 'انتخاب همه',
      trigger: 'نمایش گزینه‌ها'
    },
    input: {
      clear: 'پاک کردن'
    },
    numberInput: {
      decrement: 'کاهش',
      increment: 'افزایش',
      roledescription: 'فیلد عددی'
    },
    rating: {
      rate: 'امتیاز {value} از {length}',
      rated: 'امتیاز داده شده {value} از {length}'
    },
    resizable: {
      resize: 'تغییر اندازه'
    },
    menu: {
      pending: 'در حال بارگذاری'
    },
    navigationMenu: {
      more: 'صفحه‌های بیشتر {label}'
    },
    listbox: {
      noData: 'داده‌ای موجود نیست'
    },
    localeSelect: {
      label: 'زبان'
    },
    dialog: {
      close: 'بستن',
      pending: 'در حال بارگذاری'
    },
    pagination: {
      first: 'صفحه‌ی اول',
      label: 'صفحه‌بندی',
      last: 'صفحه‌ی آخر',
      next: 'صفحه‌ی بعد',
      page: 'صفحه‌ی {page}',
      prev: 'صفحه‌ی قبلی'
    },
    passwordInput: {
      show: 'نمایش رمز عبور'
    },
    pricingTable: {
      caption: 'مقایسه طرح قیمت',
      included: 'شامل',
      notIncluded: 'شامل نیست'
    },
    prose: {
      card: {
        link: 'پیوند کارت'
      },
      codeCollapse: {
        closeText: 'جمع کردن',
        label: '{text} {name}',
        name: 'کد',
        openText: 'گسترش'
      },
      collapsible: {
        closeText: 'پنهان کردن',
        label: '{text} {name}',
        name: 'ویژگی‌ها',
        openText: 'نمایش'
      },
      field: {
        required: 'الزامی'
      },
      pre: {
        copy: 'کپی کد در کلیپ‌بورد'
      },
      prompt: {
        copy: 'کپی دستور',
        openIn: 'باز کردن در {name}'
      }
    },
    sidebar: {
      close: 'بستن',
      title: 'ناوبری',
      toggle: 'تغییر وضعیت'
    },
    select: {
      clear: 'پاک کردن',
      filterPlaceholder: 'جستجو…',
      loading: 'در حال بارگذاری',
      more: '{count} مورد دیگر',
      noData: 'داده‌ای موجود نیست',
      noMatch: 'داده‌ای یافت نشد',
      results: '{count} نتیجه',
      selectAll: 'انتخاب همه'
    },
    skeleton: {
      label: 'در حال بارگذاری'
    },
    slider: {
      max: 'حداکثر',
      min: 'حداقل',
      thumb: 'دستگیره',
      value: 'مقدار {index} از {total}'
    },
    stepper: {
      announcement: 'مرحله‌ی {step} از {total}',
      label: 'پیشرفت'
    },
    table: {
      noData: 'داده‌ای موجود نیست'
    },
    toast: {
      close: 'بستن'
    },
    toaster: {
      region: 'اعلان‌ها',
      viewport: 'اعلان‌ها ({hotkey})'
    },
    tree: {
      collapsed: 'جمع‌شده',
      expanded: 'گسترش‌یافته',
      loadFailed: 'بارگذاری {label} ناموفق بود.',
      loading: 'در حال بارگذاری',
      pending: 'در حال بارگذاری'
    },
    triggerMenu: {
      loading: 'در حال بارگذاری',
      noMatch: 'داده‌ای یافت نشد',
      pending: 'در حال بارگذاری',
      results: '{count} نتیجه'
    }
  }
})
