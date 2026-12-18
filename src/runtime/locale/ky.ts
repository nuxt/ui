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
    blogPost: {
      link: 'Пост шилтемеси'
    },
    breadcrumb: {
      label: 'навигациялык жол'
    },
    button: {
      pending: 'Жүктөлүүдө'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Версия шилтемеси'
    },
    chart: {
      label: 'Диаграмма'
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
      label: 'Түс режими',
      light: 'Жарык',
      switchToDark: 'Караңгы режимге өтүү',
      switchToLight: 'Жарык режимге өтүү',
      system: 'Система'
    },
    colorPicker: {
      alpha: 'Альфа',
      blue: 'Көк',
      brightness: 'Жарыктык',
      chroma: 'Хрома',
      chromaLightness: 'Хрома жана ачыктык',
      green: 'Жашыл',
      hue: 'Түс өңү',
      lightness: 'Ачыктык',
      red: 'Кызыл',
      redGreen: 'Кызыл жана жашыл',
      saturation: 'Каныктык',
      saturationBrightness: 'Каныктык жана жарыктык',
      saturationLightness: 'Каныктык жана ачыктык'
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
    pageCard: {
      link: 'Карта шилтемеси'
    },
    pageFeature: {
      link: 'Мүмкүнчүлүк шилтемеси'
    },
    pageToc: {
      title: 'Бул бетте'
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
    editorDragHandle: {
      label: 'Жылдыруу үчүн сүйрөңүз'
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
    datePicker: {
      clear: 'Күндү тазалоо',
      trigger: 'Күндү тандоо',
      triggerRange: 'Күндөрдү тандоо'
    },
    combobox: {
      clear: 'Тазалоо',
      create: '"{label}" жасоо',
      filterPlaceholder: 'Издөө…',
      loading: 'Жүктөлүүдө',
      noData: 'Маалымат жок',
      noMatch: 'Эч нерсе табылган жок',
      remove: '{label} өчүрүү',
      removed: '{label} өчүрүлдү',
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
      rate: '{length} ичинен {value} деп баалоо',
      rated: '{length} ичинен {value} деп бааланган'
    },
    resizable: {
      resize: 'Өлчөмүн өзгөртүү'
    },
    menu: {
      pending: 'Жүктөлүүдө'
    },
    navigationMenu: {
      more: '{label}: дагы барактар'
    },
    listbox: {
      noData: 'Маалымат жок'
    },
    localeSelect: {
      label: 'Тил'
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
    passwordInput: {
      show: 'Сырсөздү көрсөтүү'
    },
    pricingTable: {
      caption: 'Баалардын салыштыруу таблицасы',
      included: 'Кирет',
      notIncluded: 'Кирбейт'
    },
    prose: {
      card: {
        link: 'Карта шилтемеси'
      },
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
      field: {
        required: 'милдеттүү'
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
      title: 'Навигация',
      toggle: 'Ачуу/жабуу'
    },
    select: {
      clear: 'Тазалоо',
      filterPlaceholder: 'Издөө…',
      loading: 'Жүктөлүүдө',
      more: 'дагы {count}',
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
      region: 'Билдирмелер',
      viewport: 'Билдирмелер ({hotkey})'
    },
    tree: {
      collapsed: 'Жыйналган',
      expanded: 'Кеңейтилген',
      loadFailed: '{label} жүктөлгөн жок.',
      loading: 'Жүктөлүүдө',
      pending: 'Жүктөлүүдө'
    },
    triggerMenu: {
      loading: 'Жүктөлүүдө',
      noMatch: 'Эч нерсе табылган жок',
      pending: 'Жүктөлүүдө',
      results: '{count} жыйынтык'
    }
  }
})
