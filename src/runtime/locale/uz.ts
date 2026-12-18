import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Oʻzbek',
  code: 'uz',
  messages: {
    alert: {
      close: 'Yopish'
    },
    alertDialog: {
      cancel: 'Bekor qilish',
      confirm: 'Davom etish',
      pending: 'Yuklanmoqda'
    },
    authForm: {
      submit: 'Davom etish'
    },
    autocomplete: {
      clear: 'Tozalash',
      loading: 'Yuklanmoqda',
      noData: 'Maʼlumot yoʻq',
      noMatch: 'Mos keluvchi natija topilmadi',
      results: '{count} ta natija',
      trigger: 'Variantlarni koʻrsatish'
    },
    banner: {
      close: 'Yopish'
    },
    blogPost: {
      link: 'Post havolasi'
    },
    breadcrumb: {
      label: 'navigatsiya zanjiri'
    },
    button: {
      pending: 'Yuklanmoqda'
    },
    calendar: {
      monthPicker: 'Oy tanlash',
      nextMonth: 'Keyingi oy',
      nextYear: 'Keyingi yil',
      prevMonth: 'Oldingi oy',
      prevYear: 'Oldingi yil',
      yearPicker: 'Yil tanlash'
    },
    carousel: {
      dots: 'Koʻrsatish uchun slaydni tanlang',
      next: 'Oldinga',
      prev: 'Ortga',
      roledescription: 'karusel',
      slide: 'slayd',
      slideLabel: '{slide} / {total}'
    },
    changelogVersion: {
      link: 'Versiya havolasi'
    },
    chart: {
      label: 'Diagramma'
    },
    chatAttachment: {
      uploading: 'Yuklanmoqda',
      error: 'Yuklab boʻlmadi'
    },
    chatMessages: {
      autoScroll: 'Pastga oʻtish'
    },
    chatPrompt: {
      placeholder: 'Bu yerda savolingizni yozing…',
      queue: 'Navbatdagi xabarlar',
      sendNow: 'Hozir yuborish',
      edit: 'Tahrirlash',
      remove: 'Oʻchirish'
    },
    chatPromptSubmit: {
      label: 'Joʻnatish',
      reload: 'Qayta urinish',
      stop: 'Generatsiyani toʻxtatish'
    },
    chatReasoning: {
      thinking: 'Oʻylayapti…',
      thought: 'Oʻyladi',
      thoughtFor: '{duration} davomida oʻyladi'
    },
    checkboxGroup: {
      selectAll: 'Hammasini tanlash'
    },
    colorMode: {
      dark: 'Qorongʻi',
      label: 'Rang rejimi',
      light: 'Yorugʻ',
      switchToDark: 'Qorongʻi rejimga oʻtish',
      switchToLight: 'Yorugʻ rejimga oʻtish',
      system: 'Tizim'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Koʻk',
      brightness: 'Yorqinlik',
      chroma: 'Xroma',
      chromaLightness: 'Xroma va yorugʻlik',
      green: 'Yashil',
      hue: 'Tus',
      lightness: 'Yorugʻlik',
      red: 'Qizil',
      redGreen: 'Qizil va yashil',
      saturation: 'Toʻyinganlik',
      saturationBrightness: 'Toʻyinganlik va yorqinlik',
      saturationLightness: 'Toʻyinganlik va yorugʻlik'
    },
    command: {
      back: 'Orqaga',
      close: 'Yopish',
      filterPlaceholder: 'Buyruq kiriting yoki qidiring…',
      loading: 'Yuklanmoqda',
      noData: 'Maʼlumot yoʻq',
      noMatch: 'Mos keluvchi natija topilmadi',
      pending: 'Yuklanmoqda',
      results: '{count} ta natija'
    },
    contentSearch: {
      links: 'Havolalar',
      search: 'Natijalar',
      theme: 'Mavzu'
    },
    contentSearchButton: {
      label: 'Qidirish…'
    },
    pageCard: {
      link: 'Karta havolasi'
    },
    pageFeature: {
      link: 'Imkoniyat havolasi'
    },
    pageToc: {
      title: 'Ushbu sahifada'
    },
    dashboardSearch: {
      theme: 'Mavzu'
    },
    dashboardSearchButton: {
      label: 'Qidirish…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Yon panelni yigʻish',
      expand: 'Yon panelni kengaytirish'
    },
    dashboardSidebarToggle: {
      close: 'Yon panelni yopish',
      open: 'Yon panelni ochish'
    },
    drawer: {
      close: 'Yopish',
      pending: 'Yuklanmoqda',
      resize: 'Oʻlchamini oʻzgartirish'
    },
    editorDragHandle: {
      label: 'Koʻchirish uchun torting'
    },
    editorEmojiMenu: {
      label: 'Emojilar'
    },
    editorMentionMenu: {
      label: 'Tilga olishlar'
    },
    editorSuggestionMenu: {
      label: 'Takliflar'
    },
    error: {
      clear: 'Bosh sahifaga qaytish'
    },
    fileInput: {
      removeFile: '{filename}ni oʻchirish'
    },
    header: {
      close: 'Menyuni yopish',
      open: 'Menyuni ochish'
    },
    datePicker: {
      clear: 'Sanani tozalash',
      trigger: 'Sanani tanlash',
      triggerRange: 'Sanalarni tanlash'
    },
    combobox: {
      clear: 'Tozalash',
      create: '"{label}" yaratish',
      filterPlaceholder: 'Qidirish…',
      loading: 'Yuklanmoqda',
      noData: 'Maʼlumot yoʻq',
      noMatch: 'Mos keluvchi natija topilmadi',
      remove: '{label}ni oʻchirish',
      removed: '{label} oʻchirildi',
      results: '{count} ta natija',
      selectAll: 'Hammasini tanlash',
      trigger: 'Variantlarni koʻrsatish'
    },
    input: {
      clear: 'Tozalash'
    },
    numberInput: {
      decrement: 'Kamaytirish',
      increment: 'Oshirish',
      roledescription: 'raqamli maydon'
    },
    rating: {
      rate: '{length} balldan {value} baho qoʻyish',
      rated: '{length} balldan {value} baho qoʻyilgan'
    },
    resizable: {
      resize: 'Oʻlchamini oʻzgartirish'
    },
    menu: {
      pending: 'Yuklanmoqda'
    },
    navigationMenu: {
      more: '{label}: boshqa sahifalar'
    },
    listbox: {
      noData: 'Maʼlumot yoʻq'
    },
    localeSelect: {
      label: 'Til'
    },
    dialog: {
      close: 'Yopish',
      pending: 'Yuklanmoqda'
    },
    pagination: {
      first: 'Birinchi sahifa',
      label: 'sahifalash',
      last: 'Oxirgi sahifa',
      next: 'Keyingi sahifa',
      page: '{page}-sahifa',
      prev: 'Oldingi sahifa'
    },
    passwordInput: {
      show: 'Parolni koʻrsatish'
    },
    pricingTable: {
      caption: 'Tarif rejalarini taqqoslash',
      included: 'Kiritilgan',
      notIncluded: 'Kiritilmagan'
    },
    prose: {
      card: {
        link: 'Karta havolasi'
      },
      codeCollapse: {
        closeText: 'yigʻish',
        label: '{name} {text}',
        name: 'Kodni',
        openText: 'kengaytirish'
      },
      collapsible: {
        closeText: 'yashirish',
        label: '{name} {text}',
        name: 'Xususiyatlarni',
        openText: 'koʻrsatish'
      },
      field: {
        required: 'majburiy'
      },
      pre: {
        copy: 'Kodni buferga nusxalash'
      },
      prompt: {
        copy: 'Soʻrovni nusxalash',
        openIn: '{name}da ochish'
      }
    },
    sidebar: {
      close: 'Yopish',
      title: 'Navigatsiya',
      toggle: 'Almashtirish'
    },
    select: {
      clear: 'Tozalash',
      filterPlaceholder: 'Qidirish…',
      loading: 'Yuklanmoqda',
      more: 'yana {count}',
      noData: 'Maʼlumot yoʻq',
      noMatch: 'Mos keluvchi natija topilmadi',
      results: '{count} ta natija',
      selectAll: 'Hammasini tanlash'
    },
    skeleton: {
      label: 'yuklanmoqda'
    },
    slider: {
      max: 'Maksimum',
      min: 'Minimum',
      thumb: 'Surgich',
      value: '{index}-qiymat, jami {total}'
    },
    stepper: {
      announcement: '{step}-qadam, jami {total}',
      label: 'jarayon'
    },
    table: {
      noData: 'Maʼlumot yoʻq'
    },
    toast: {
      close: 'Yopish'
    },
    toaster: {
      region: 'Bildirishnomalar',
      viewport: 'Bildirishnomalar ({hotkey})'
    },
    tree: {
      collapsed: 'Yigʻilgan',
      expanded: 'Kengaytirilgan',
      loadFailed: '{label} yuklanmadi.',
      loading: 'Yuklanmoqda',
      pending: 'Yuklanmoqda'
    },
    triggerMenu: {
      loading: 'Yuklanmoqda',
      noMatch: 'Mos keluvchi natija topilmadi',
      pending: 'Yuklanmoqda',
      results: '{count} ta natija'
    }
  }
})
