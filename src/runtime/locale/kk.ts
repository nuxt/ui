import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Қазақша',
  code: 'kk',
  messages: {
    alert: {
      close: 'Жабу'
    },
    alertDialog: {
      cancel: 'Бас тарту',
      confirm: 'Жалғастыру',
      pending: 'Жүктелуде'
    },
    authForm: {
      submit: 'Жалғастыру'
    },
    autocomplete: {
      clear: 'Тазалау',
      loading: 'Жүктелуде',
      noData: 'Деректер жоқ',
      noMatch: 'Сәйкес келетін деректер жоқ',
      results: '{count} нәтиже',
      trigger: 'Нұсқаларды көрсету'
    },
    banner: {
      close: 'Жабу'
    },
    blogPost: {
      link: 'Жазба сілтемесі'
    },
    breadcrumb: {
      label: 'навигациялық жол'
    },
    button: {
      pending: 'Жүктелуде'
    },
    calendar: {
      monthPicker: 'Айды таңдау',
      nextMonth: 'Келесі ай',
      nextYear: 'Келесі жыл',
      prevMonth: 'Алдыңғы ай',
      prevYear: 'Алдыңғы жыл',
      yearPicker: 'Жылды таңдау'
    },
    carousel: {
      dots: 'Көрсету үшін слайдты таңдаңыз',
      next: 'Келесі',
      prev: 'Алдыңғы',
      roledescription: 'карусель',
      slide: 'слайд',
      slideLabel: '{slide} / {total}'
    },
    changelogVersion: {
      link: 'Нұсқа сілтемесі'
    },
    chart: {
      label: 'Диаграмма'
    },
    chatAttachment: {
      uploading: 'Жүктелуде',
      error: 'Жүктеу сәтсіз аяқталды'
    },
    chatMessages: {
      autoScroll: 'Төмен айналдыру'
    },
    chatPrompt: {
      placeholder: 'Хабар енгізіңіз…',
      queue: 'Кезектегі хабарламалар',
      sendNow: 'Қазір жіберу',
      edit: 'Өңдеу',
      remove: 'Жою'
    },
    chatPromptSubmit: {
      label: 'Жіберу',
      reload: 'Қайталау',
      stop: 'Генерацияны тоқтату'
    },
    chatReasoning: {
      thinking: 'Ойлануда…',
      thought: 'Ойланды',
      thoughtFor: '{duration} ойланды'
    },
    checkboxGroup: {
      selectAll: 'Барлығын таңдау'
    },
    colorMode: {
      dark: 'Қараңғы',
      label: 'Түс режимі',
      light: 'Ашық',
      switchToDark: 'Қараңғы режимге ауысу',
      switchToLight: 'Ашық режимге ауысу',
      system: 'Жүйе'
    },
    colorPicker: {
      alpha: 'Альфа',
      blue: 'Көк',
      brightness: 'Жарықтық',
      chroma: 'Хрома',
      chromaLightness: 'Хрома және ашықтық',
      green: 'Жасыл',
      hue: 'Реңк',
      lightness: 'Ашықтық',
      red: 'Қызыл',
      redGreen: 'Қызыл және жасыл',
      saturation: 'Қанықтық',
      saturationBrightness: 'Қанықтық және жарықтық',
      saturationLightness: 'Қанықтық және ашықтық'
    },
    command: {
      back: 'Артқа',
      close: 'Жабу',
      filterPlaceholder: 'Команда енгізіңіз немесе іздеңіз…',
      loading: 'Жүктелуде',
      noData: 'Деректер жоқ',
      noMatch: 'Сәйкес келетін деректер жоқ',
      pending: 'Жүктелуде',
      results: '{count} нәтиже'
    },
    contentSearch: {
      links: 'Сілтемелер',
      search: 'Нәтижелер',
      theme: 'Тақырып'
    },
    contentSearchButton: {
      label: 'Іздеу…'
    },
    pageCard: {
      link: 'Карта сілтемесі'
    },
    pageFeature: {
      link: 'Мүмкіндік сілтемесі'
    },
    pageToc: {
      title: 'Мазмұны'
    },
    dashboardSearch: {
      theme: 'Тақырып'
    },
    dashboardSearchButton: {
      label: 'Іздеу…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Жию',
      expand: 'Кеңейту'
    },
    dashboardSidebarToggle: {
      close: 'Жабу',
      open: 'Ашу'
    },
    drawer: {
      close: 'Жабу',
      pending: 'Жүктелуде',
      resize: 'Өлшемін өзгерту'
    },
    editorDragHandle: {
      label: 'Жылжыту үшін сүйреңіз'
    },
    editorEmojiMenu: {
      label: 'Эмодзилер'
    },
    editorMentionMenu: {
      label: 'Белгілеулер'
    },
    editorSuggestionMenu: {
      label: 'Ұсыныстар'
    },
    error: {
      clear: 'Басты бетке оралу'
    },
    fileInput: {
      removeFile: '{filename} жою'
    },
    header: {
      close: 'Жабу',
      open: 'Ашу'
    },
    datePicker: {
      clear: 'Күнді тазалау',
      trigger: 'Күнді таңдау',
      triggerRange: 'Күндерді таңдау'
    },
    combobox: {
      clear: 'Тазалау',
      create: '"{label}" жасау',
      filterPlaceholder: 'Іздеу…',
      loading: 'Жүктелуде',
      noData: 'Деректер жоқ',
      noMatch: 'Сәйкес келетін деректер жоқ',
      remove: '{label} жою',
      removed: '{label} жойылды',
      results: '{count} нәтиже',
      selectAll: 'Барлығын таңдау',
      trigger: 'Нұсқаларды көрсету'
    },
    input: {
      clear: 'Тазалау'
    },
    numberInput: {
      decrement: 'Азайту',
      increment: 'Арттыру',
      roledescription: 'сандық өріс'
    },
    rating: {
      rate: '{length} ішінен {value} деп бағалау',
      rated: '{length} ішінен {value} деп бағаланған'
    },
    resizable: {
      resize: 'Өлшемін өзгерту'
    },
    menu: {
      pending: 'Жүктелуде'
    },
    navigationMenu: {
      more: '{label}: басқа беттер'
    },
    listbox: {
      noData: 'Деректер жоқ'
    },
    localeSelect: {
      label: 'Тіл'
    },
    dialog: {
      close: 'Жабу',
      pending: 'Жүктелуде'
    },
    pagination: {
      first: 'Бірінші бет',
      label: 'беттеу',
      last: 'Соңғы бет',
      next: 'Келесі бет',
      page: '{page}-бет',
      prev: 'Алдыңғы бет'
    },
    passwordInput: {
      show: 'Құпия сөзді көрсету'
    },
    pricingTable: {
      caption: 'Баға кестесі',
      included: 'Кіреді',
      notIncluded: 'Кірмейді'
    },
    prose: {
      card: {
        link: 'Карта сілтемесі'
      },
      codeCollapse: {
        closeText: 'жиыру',
        label: '{name} {text}',
        name: 'Кодты',
        openText: 'кеңейту'
      },
      collapsible: {
        closeText: 'жасыру',
        label: '{name} {text}',
        name: 'Қасиеттерді',
        openText: 'көрсету'
      },
      field: {
        required: 'міндетті'
      },
      pre: {
        copy: 'Кодты алмасу буферіне көшіру'
      },
      prompt: {
        copy: 'Сұранысты көшіру',
        openIn: '{name} ішінде ашу'
      }
    },
    sidebar: {
      close: 'Жабу',
      title: 'Навигация',
      toggle: 'Ашу/жабу'
    },
    select: {
      clear: 'Тазалау',
      filterPlaceholder: 'Іздеу…',
      loading: 'Жүктелуде',
      more: 'тағы {count}',
      noData: 'Деректер жоқ',
      noMatch: 'Сәйкес келетін деректер жоқ',
      results: '{count} нәтиже',
      selectAll: 'Барлығын таңдау'
    },
    skeleton: {
      label: 'жүктелуде'
    },
    slider: {
      max: 'Максимум',
      min: 'Минимум',
      thumb: 'Жүгірткі',
      value: '{total} ішінен {index}-мән'
    },
    stepper: {
      announcement: '{total} ішінен {step}-қадам',
      label: 'прогресс'
    },
    table: {
      noData: 'Деректер жоқ'
    },
    toast: {
      close: 'Жабу'
    },
    toaster: {
      region: 'Хабарландырулар',
      viewport: 'Хабарландырулар ({hotkey})'
    },
    tree: {
      collapsed: 'Жиылған',
      expanded: 'Кеңейтілген',
      loadFailed: '{label} жүктелмеді.',
      loading: 'Жүктелуде',
      pending: 'Жүктелуде'
    },
    triggerMenu: {
      loading: 'Жүктелуде',
      noMatch: 'Сәйкес келетін деректер жоқ',
      pending: 'Жүктелуде',
      results: '{count} нәтиже'
    }
  }
})
