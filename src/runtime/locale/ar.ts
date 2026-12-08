import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'العربية',
  code: 'ar',
  dir: 'rtl',
  messages: {
    alert: {
      close: 'إغلاق'
    },
    alertDialog: {
      cancel: 'إلغاء',
      confirm: 'متابعة',
      pending: 'جارٍ التحميل'
    },
    authForm: {
      hidePassword: 'إخفاء كلمة المرور',
      showPassword: 'إظهار كلمة المرور',
      submit: 'متابعة'
    },
    autocomplete: {
      clear: 'مسح',
      loading: 'جارٍ التحميل',
      noData: 'لا توجد بيانات',
      noMatch: 'لا توجد نتائج مطابقة',
      results: '{count} نتيجة',
      trigger: 'إظهار الخيارات'
    },
    banner: {
      close: 'إغلاق'
    },
    breadcrumb: {
      label: 'مسار التنقل'
    },
    button: {
      pending: 'جارٍ التحميل'
    },
    calendar: {
      label: 'تاريخ الحدث',
      monthPicker: 'منتقي الشهر',
      nextMonth: 'الشهر المقبل',
      nextYear: 'السنة المقبلة',
      prevMonth: 'الشهر السابق',
      prevYear: 'السنة السابقة',
      yearPicker: 'منتقي السنة'
    },
    carousel: {
      dots: 'اختر الشريحة المراد عرضها',
      next: 'التالي',
      prev: 'السابق',
      roledescription: 'عرض شرائح',
      slide: 'شريحة',
      slideLabel: '{slide} من {total}'
    },
    chatAttachment: {
      uploading: 'جارٍ الرفع',
      error: 'فشل الرفع'
    },
    chatMessages: {
      autoScroll: 'التمرير إلى الأسفل'
    },
    chatPrompt: {
      placeholder: 'اكتب رسالتك هنا…',
      queue: 'الرسائل في قائمة الانتظار',
      sendNow: 'إرسال الآن',
      edit: 'تعديل',
      remove: 'إزالة'
    },
    chatPromptSubmit: {
      label: 'إرسال',
      reload: 'إعادة المحاولة',
      stop: 'إيقاف التوليد'
    },
    chatReasoning: {
      thinking: 'يفكّر…',
      thought: 'فكّر',
      thoughtFor: 'فكّر لمدة {duration}'
    },
    checkboxGroup: {
      selectAll: 'تحديد الكل'
    },
    colorMode: {
      dark: 'داكن',
      light: 'فاتح',
      switchToDark: 'التبديل إلى الوضع الداكن',
      switchToLight: 'التبديل إلى الوضع الفاتح',
      system: 'النظام'
    },
    command: {
      back: 'رجوع',
      close: 'إغلاق',
      filterPlaceholder: 'اكتب أمرًا أو ابحث…',
      loading: 'جارٍ التحميل',
      noData: 'لا توجد بيانات',
      noMatch: 'لا توجد نتائج مطابقة',
      pending: 'جارٍ التحميل',
      results: '{count} نتيجة'
    },
    contentSearch: {
      links: 'الروابط',
      search: 'النتائج',
      theme: 'السمة'
    },
    contentSearchButton: {
      label: 'بحث…'
    },
    pageToc: {
      title: 'في هذه الصفحة'
    },
    dropdownMenu: {
      filterPlaceholder: 'بحث…',
      noMatch: 'لا توجد نتائج مطابقة'
    },
    dashboardSearch: {
      theme: 'السمة'
    },
    dashboardSearchButton: {
      label: 'بحث…'
    },
    dashboardSidebarCollapse: {
      collapse: 'طي الشريط الجانبي',
      expand: 'توسيع الشريط الجانبي'
    },
    dashboardSidebarToggle: {
      close: 'إغلاق الشريط الجانبي',
      open: 'فتح الشريط الجانبي'
    },
    drawer: {
      close: 'إغلاق',
      pending: 'جارٍ التحميل',
      resize: 'تغيير الحجم'
    },
    editorEmojiMenu: {
      label: 'الرموز التعبيرية'
    },
    editorMentionMenu: {
      label: 'الإشارات'
    },
    editorSuggestionMenu: {
      label: 'الاقتراحات'
    },
    error: {
      clear: 'العودة إلى الصفحة الرئيسية'
    },
    fileInput: {
      removeFile: 'إزالة {filename}'
    },
    header: {
      close: 'إغلاق القائمة',
      open: 'فتح القائمة'
    },
    dateInput: {
      day: 'اليوم',
      dayPeriod: 'ص/م',
      empty: 'فارغ',
      era: 'العصر',
      hour: 'الساعة',
      minute: 'الدقيقة',
      month: 'الشهر',
      second: 'الثانية',
      timeZoneName: 'المنطقة الزمنية',
      year: 'السنة'
    },
    combobox: {
      clear: 'مسح',
      create: 'إنشاء "{label}"',
      filterPlaceholder: 'بحث…',
      loading: 'جارٍ التحميل',
      noData: 'لا توجد بيانات',
      noMatch: 'لا توجد نتائج مطابقة',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} نتيجة',
      selectAll: 'تحديد الكل',
      trigger: 'إظهار الخيارات'
    },
    input: {
      clear: 'مسح'
    },
    numberInput: {
      decrement: 'تقليل',
      increment: 'زيادة',
      roledescription: 'حقل رقمي'
    },
    rating: {
      rate: 'تقييم {value} من {length}'
    },
    timeInput: {
      dayPeriod: 'ص/م',
      hour: 'الساعة',
      minute: 'الدقيقة',
      second: 'الثانية',
      timeZoneName: 'المنطقة الزمنية'
    },
    menu: {
      pending: 'جارٍ التحميل'
    },
    listbox: {
      noData: 'لا توجد بيانات'
    },
    dialog: {
      close: 'إغلاق',
      pending: 'جارٍ التحميل'
    },
    pagination: {
      first: 'الصفحة الأولى',
      label: 'ترقيم الصفحات',
      last: 'الصفحة الأخيرة',
      next: 'الصفحة التالية',
      page: 'الصفحة {page}',
      prev: 'الصفحة السابقة'
    },
    otpInput: {
      input: 'رمز PIN، الخانة {index} من {length}'
    },
    pricingTable: {
      caption: 'مقارنة الخطط السعرية'
    },
    prose: {
      codeCollapse: {
        closeText: 'طي',
        label: '{text} {name}',
        name: 'الكود',
        openText: 'توسيع'
      },
      collapsible: {
        closeText: 'إخفاء',
        label: '{text} {name}',
        name: 'الخصائص',
        openText: 'إظهار'
      },
      pre: {
        copy: 'نسخ الكود إلى الحافظة'
      },
      prompt: {
        copy: 'نسخ التعليمات',
        openIn: 'فتح في {name}'
      }
    },
    sidebar: {
      close: 'إغلاق',
      toggle: 'تبديل'
    },
    select: {
      clear: 'مسح',
      filterPlaceholder: 'بحث…',
      loading: 'جارٍ التحميل',
      more: '{count} more',
      noData: 'لا توجد بيانات',
      noMatch: 'لا توجد نتائج مطابقة',
      results: '{count} نتيجة',
      selectAll: 'تحديد الكل'
    },
    skeleton: {
      label: 'جارٍ التحميل'
    },
    slider: {
      max: 'الحد الأقصى',
      min: 'الحد الأدنى',
      thumb: 'مقبض',
      value: 'القيمة {index} من {total}'
    },
    stepper: {
      announcement: 'الخطوة {step} من {total}',
      label: 'التقدم'
    },
    table: {
      noData: 'لا توجد بيانات'
    },
    toast: {
      close: 'إغلاق'
    },
    toaster: {
      label: 'إشعار',
      viewport: 'الإشعارات ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'جارٍ التحميل',
      pending: 'جارٍ التحميل'
    }
  }
})
