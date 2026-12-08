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
      hidePassword: 'پنهان کردن رمز عبور',
      showPassword: 'نمایش رمز عبور',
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
    breadcrumb: {
      label: 'مسیر ناوبری'
    },
    button: {
      pending: 'در حال بارگذاری'
    },
    calendar: {
      label: 'تاریخ رویداد',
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
      light: 'روشن',
      switchToDark: 'تغییر به حالت تیره',
      switchToLight: 'تغییر به حالت روشن',
      system: 'سیستم'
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
    pageToc: {
      title: 'در این صفحه'
    },
    dropdownMenu: {
      filterPlaceholder: 'جستجو…',
      noMatch: 'داده‌ای یافت نشد'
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
    dateInput: {
      day: 'روز',
      dayPeriod: 'ق.ظ/ب.ظ',
      empty: 'خالی',
      era: 'دوره',
      hour: 'ساعت',
      minute: 'دقیقه',
      month: 'ماه',
      second: 'ثانیه',
      timeZoneName: 'منطقه زمانی',
      year: 'سال'
    },
    combobox: {
      clear: 'پاک کردن',
      create: 'ایجاد "{label}"',
      filterPlaceholder: 'جستجو…',
      loading: 'در حال بارگذاری',
      noData: 'داده‌ای موجود نیست',
      noMatch: 'داده‌ای یافت نشد',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'امتیاز {value} از {length}'
    },
    timeInput: {
      dayPeriod: 'ق.ظ/ب.ظ',
      hour: 'ساعت',
      minute: 'دقیقه',
      second: 'ثانیه',
      timeZoneName: 'منطقه زمانی'
    },
    menu: {
      pending: 'در حال بارگذاری'
    },
    listbox: {
      noData: 'داده‌ای موجود نیست'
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
    otpInput: {
      input: 'کد PIN، نویسه {index} از {length}'
    },
    pricingTable: {
      caption: 'مقایسه طرح قیمت'
    },
    prose: {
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
      toggle: 'تغییر وضعیت'
    },
    select: {
      clear: 'پاک کردن',
      filterPlaceholder: 'جستجو…',
      loading: 'در حال بارگذاری',
      more: '{count} more',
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
      label: 'اعلان',
      viewport: 'اعلان‌ها ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'در حال بارگذاری',
      pending: 'در حال بارگذاری'
    }
  }
})
