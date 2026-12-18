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
    blogPost: {
      link: 'رابط المقال'
    },
    breadcrumb: {
      label: 'مسار التنقل'
    },
    button: {
      pending: 'جارٍ التحميل'
    },
    calendar: {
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
    changelogVersion: {
      link: 'رابط الإصدار'
    },
    chart: {
      label: 'مخطط'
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
      label: 'وضع الألوان',
      light: 'فاتح',
      switchToDark: 'التبديل إلى الوضع الداكن',
      switchToLight: 'التبديل إلى الوضع الفاتح',
      system: 'النظام'
    },
    colorPicker: {
      alpha: 'ألفا',
      blue: 'أزرق',
      brightness: 'السطوع',
      chroma: 'الكروما',
      chromaLightness: 'الكروما والإضاءة',
      green: 'أخضر',
      hue: 'درجة اللون',
      lightness: 'الإضاءة',
      red: 'أحمر',
      redGreen: 'أحمر وأخضر',
      saturation: 'التشبع',
      saturationBrightness: 'التشبع والسطوع',
      saturationLightness: 'التشبع والإضاءة'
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
    pageCard: {
      link: 'رابط البطاقة'
    },
    pageFeature: {
      link: 'رابط الميزة'
    },
    pageToc: {
      title: 'في هذه الصفحة'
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
    editorDragHandle: {
      label: 'اسحب للنقل'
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
    datePicker: {
      clear: 'Clear date',
      trigger: 'Choose date',
      triggerRange: 'Choose dates'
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
      rate: 'تقييم {value} من {length}',
      rated: 'مُقيَّم بـ {value} من {length}'
    },
    resizable: {
      resize: 'تغيير الحجم'
    },
    menu: {
      pending: 'جارٍ التحميل'
    },
    navigationMenu: {
      more: 'المزيد من صفحات {label}'
    },
    listbox: {
      noData: 'لا توجد بيانات'
    },
    localeSelect: {
      label: 'اللغة'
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
    passwordInput: {
      show: 'إظهار كلمة المرور'
    },
    pricingTable: {
      caption: 'مقارنة الخطط السعرية',
      included: 'مضمّن',
      notIncluded: 'غير مضمّن'
    },
    prose: {
      card: {
        link: 'رابط البطاقة'
      },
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
      field: {
        required: 'مطلوب'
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
      title: 'التنقل',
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
      region: 'الإشعارات',
      viewport: 'الإشعارات ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'جارٍ التحميل',
      pending: 'جارٍ التحميل'
    },
    triggerMenu: {
      loading: 'جارٍ التحميل',
      noMatch: 'لا توجد نتائج مطابقة',
      pending: 'جارٍ التحميل',
      results: '{count} نتيجة'
    }
  }
})
