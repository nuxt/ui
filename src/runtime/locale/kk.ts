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
      hidePassword: 'Құпия сөзді жасыру',
      showPassword: 'Құпия сөзді көрсету',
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
    breadcrumb: {
      label: 'навигациялық жол'
    },
    button: {
      pending: 'Жүктелуде'
    },
    calendar: {
      label: 'Оқиға күні',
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
      light: 'Ашық',
      switchToDark: 'Қараңғы режимге ауысу',
      switchToLight: 'Ашық режимге ауысу',
      system: 'Жүйе'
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
    pageToc: {
      title: 'Мазмұны'
    },
    dropdownMenu: {
      filterPlaceholder: 'Іздеу…',
      noMatch: 'Сәйкес келетін деректер жоқ'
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
    dateInput: {
      day: 'күн',
      dayPeriod: 'AM/PM',
      empty: 'Бос',
      era: 'дәуір',
      hour: 'сағат',
      minute: 'минут',
      month: 'ай',
      second: 'секунд',
      timeZoneName: 'уақыт белдеуі',
      year: 'жыл'
    },
    combobox: {
      clear: 'Тазалау',
      create: '"{label}" жасау',
      filterPlaceholder: 'Іздеу…',
      loading: 'Жүктелуде',
      noData: 'Деректер жоқ',
      noMatch: 'Сәйкес келетін деректер жоқ',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: '{length} ішінен {value} деп бағалау'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'сағат',
      minute: 'минут',
      second: 'секунд',
      timeZoneName: 'уақыт белдеуі'
    },
    menu: {
      pending: 'Жүктелуде'
    },
    listbox: {
      noData: 'Деректер жоқ'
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
    otpInput: {
      input: 'PIN код, {length} ішінен {index}-таңба'
    },
    pricingTable: {
      caption: 'Баға кестесі'
    },
    prose: {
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
      toggle: 'Ашу/жабу'
    },
    select: {
      clear: 'Тазалау',
      filterPlaceholder: 'Іздеу…',
      loading: 'Жүктелуде',
      more: '{count} more',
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
      label: 'Хабарландыру',
      viewport: 'Хабарландырулар ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Жүктелуде',
      pending: 'Жүктелуде'
    }
  }
})
