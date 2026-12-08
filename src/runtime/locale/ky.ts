import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Кыргызча',
  code: 'ky',
  messages: {
    alert: {
      close: 'Жабуу'
    },
    alertDialog: {
      cancel: 'Жокко чыгаруу',
      confirm: 'Улантуу',
      pending: 'Жүктөлүүдө'
    },
    authForm: {
      hidePassword: 'Сырсөздү жашыруу',
      showPassword: 'Сырсөздү көрсөтүү',
      submit: 'Улантуу'
    },
    autocomplete: {
      clear: 'Тазалоо',
      loading: 'Жүктөлүүдө',
      noData: 'Маалымат жок',
      noMatch: 'Эч нерсе табылган жок',
      results: '{count} жыйынтык',
      trigger: 'Варианттарды көрсөтүү'
    },
    banner: {
      close: 'Жабуу'
    },
    breadcrumb: {
      label: 'навигациялык жол'
    },
    button: {
      pending: 'Жүктөлүүдө'
    },
    calendar: {
      label: 'Иш-чаранын күнү',
      monthPicker: 'Айды тандоо',
      nextMonth: 'Кийинки ай',
      nextYear: 'Кийинки жыл',
      prevMonth: 'Алдыңкы ай',
      prevYear: 'Алдыңкы жыл',
      yearPicker: 'Жылды тандоо'
    },
    carousel: {
      dots: 'Көрсөтүү үчүн слайдды тандаңыз',
      next: 'Кийинки',
      prev: 'Алдыңкы',
      roledescription: 'карусель',
      slide: 'слайд',
      slideLabel: '{slide} / {total}'
    },
    chatAttachment: {
      uploading: 'Жүктөлүүдө',
      error: 'Жүктөө ишке ашкан жок'
    },
    chatMessages: {
      autoScroll: 'Ылдый жылдыруу'
    },
    chatPrompt: {
      placeholder: 'Бул жерге билдирүүңүздү жазыңыз…',
      queue: 'Кезектеги билдирүүлөр',
      sendNow: 'Азыр жөнөтүү',
      edit: 'Түзөтүү',
      remove: 'Өчүрүү'
    },
    chatPromptSubmit: {
      label: 'Билдирүү жөнөтүү',
      reload: 'Кайра аракет кылуу',
      stop: 'Генерацияны токтотуу'
    },
    chatReasoning: {
      thinking: 'Ойлонууда…',
      thought: 'Ойлонду',
      thoughtFor: '{duration} ойлонду'
    },
    checkboxGroup: {
      selectAll: 'Баарын тандоо'
    },
    colorMode: {
      dark: 'Караңгы',
      light: 'Жарык',
      switchToDark: 'Караңгы режимге өтүү',
      switchToLight: 'Жарык режимге өтүү',
      system: 'Система'
    },
    command: {
      back: 'Артка',
      close: 'Жабуу',
      filterPlaceholder: 'Буйрук киргизиңиз же издеңиз…',
      loading: 'Жүктөлүүдө',
      noData: 'Маалымат жок',
      noMatch: 'Эч нерсе табылган жок',
      pending: 'Жүктөлүүдө',
      results: '{count} жыйынтык'
    },
    contentSearch: {
      links: 'Шилтемелер',
      search: 'Жыйынтыктар',
      theme: 'Тема'
    },
    contentSearchButton: {
      label: 'Издөө…'
    },
    pageToc: {
      title: 'Бул бетте'
    },
    dropdownMenu: {
      filterPlaceholder: 'Издөө…',
      noMatch: 'Эч нерсе табылган жок'
    },
    dashboardSearch: {
      theme: 'Тема'
    },
    dashboardSearchButton: {
      label: 'Издөө…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Каптал тилкесин жыйноо',
      expand: 'Каптал тилкесин кеңейтүү'
    },
    dashboardSidebarToggle: {
      close: 'Каптал тилкесин жабуу',
      open: 'Каптал тилкесин ачуу'
    },
    drawer: {
      close: 'Жабуу',
      pending: 'Жүктөлүүдө',
      resize: 'Өлчөмүн өзгөртүү'
    },
    editorEmojiMenu: {
      label: 'Эмодзилер'
    },
    editorMentionMenu: {
      label: 'Белгилөөлөр'
    },
    editorSuggestionMenu: {
      label: 'Сунуштар'
    },
    error: {
      clear: 'Башкы бетке кайтуу'
    },
    fileInput: {
      removeFile: '{filename} өчүрүү'
    },
    header: {
      close: 'Менюну жабуу',
      open: 'Менюну ачуу'
    },
    dateInput: {
      day: 'күн',
      dayPeriod: 'AM/PM',
      empty: 'Бош',
      era: 'заман',
      hour: 'саат',
      minute: 'мүнөт',
      month: 'ай',
      second: 'секунд',
      timeZoneName: 'убакыт алкагы',
      year: 'жыл'
    },
    combobox: {
      clear: 'Тазалоо',
      create: '"{label}" жасоо',
      filterPlaceholder: 'Издөө…',
      loading: 'Жүктөлүүдө',
      noData: 'Маалымат жок',
      noMatch: 'Эч нерсе табылган жок',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} жыйынтык',
      selectAll: 'Баарын тандоо',
      trigger: 'Варианттарды көрсөтүү'
    },
    input: {
      clear: 'Тазалоо'
    },
    numberInput: {
      decrement: 'Азайтуу',
      increment: 'Кошуу',
      roledescription: 'сандык талаа'
    },
    rating: {
      rate: '{length} ичинен {value} деп баалоо'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'саат',
      minute: 'мүнөт',
      second: 'секунд',
      timeZoneName: 'убакыт алкагы'
    },
    menu: {
      pending: 'Жүктөлүүдө'
    },
    listbox: {
      noData: 'Маалымат жок'
    },
    dialog: {
      close: 'Жабуу',
      pending: 'Жүктөлүүдө'
    },
    pagination: {
      first: 'Биринчи бет',
      label: 'беттөө',
      last: 'Акыркы бет',
      next: 'Кийинки бет',
      page: '{page}-бет',
      prev: 'Алдыңкы бет'
    },
    otpInput: {
      input: 'PIN код, {length} ичинен {index}-белги'
    },
    pricingTable: {
      caption: 'Баалардын салыштыруу таблицасы'
    },
    prose: {
      codeCollapse: {
        closeText: 'жыйноо',
        label: '{name} {text}',
        name: 'Кодду',
        openText: 'кеңейтүү'
      },
      collapsible: {
        closeText: 'жашыруу',
        label: '{name} {text}',
        name: 'Касиеттерди',
        openText: 'көрсөтүү'
      },
      pre: {
        copy: 'Кодду алмашуу буферине көчүрүү'
      },
      prompt: {
        copy: 'Суроону көчүрүү',
        openIn: '{name} ичинде ачуу'
      }
    },
    sidebar: {
      close: 'Жабуу',
      toggle: 'Ачуу/жабуу'
    },
    select: {
      clear: 'Тазалоо',
      filterPlaceholder: 'Издөө…',
      loading: 'Жүктөлүүдө',
      more: '{count} more',
      noData: 'Маалымат жок',
      noMatch: 'Эч нерсе табылган жок',
      results: '{count} жыйынтык',
      selectAll: 'Баарын тандоо'
    },
    skeleton: {
      label: 'жүктөлүүдө'
    },
    slider: {
      max: 'Максимум',
      min: 'Минимум',
      thumb: 'Сыдырма',
      value: '{total} ичинен {index}-маани'
    },
    stepper: {
      announcement: '{total} ичинен {step}-кадам',
      label: 'прогресс'
    },
    table: {
      noData: 'Маалымат жок'
    },
    toast: {
      close: 'Жабуу'
    },
    toaster: {
      label: 'Билдирме',
      viewport: 'Билдирмелер ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Жүктөлүүдө',
      pending: 'Жүктөлүүдө'
    }
  }
})
