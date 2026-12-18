import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Тоҷикӣ',
  code: 'tg',
  messages: {
    alert: {
      close: 'Бастан'
    },
    alertDialog: {
      cancel: 'Бекор кардан',
      confirm: 'Идома додан',
      pending: 'Боргирӣ'
    },
    authForm: {
      submit: 'Идома додан'
    },
    autocomplete: {
      clear: 'Тоза кардан',
      loading: 'Боргирӣ',
      noData: 'Маълумот нест',
      noMatch: 'Маълумоти мувофиқ ёфт нашуд',
      results: '{count} натиҷа',
      trigger: 'Нишон додани имконот'
    },
    banner: {
      close: 'Бастан'
    },
    blogPost: {
      link: 'Пайванди навишта'
    },
    breadcrumb: {
      label: 'занҷираи навигатсия'
    },
    button: {
      pending: 'Боргирӣ'
    },
    calendar: {
      monthPicker: 'Интихоби моҳ',
      nextMonth: 'Моҳи оянда',
      nextYear: 'Соли оянда',
      prevMonth: 'Моҳи гузашта',
      prevYear: 'Соли гузашта',
      yearPicker: 'Интихоби сол'
    },
    carousel: {
      dots: 'Слайдро барои намоиш интихоб кунед',
      next: 'Баъдӣ',
      prev: 'Қаблӣ',
      roledescription: 'карусел',
      slide: 'слайд',
      slideLabel: '{slide} аз {total}'
    },
    changelogVersion: {
      link: 'Пайванди версия'
    },
    chart: {
      label: 'Диаграмма'
    },
    chatAttachment: {
      uploading: 'Боргузорӣ',
      error: 'Боргузорӣ ноком шуд'
    },
    chatMessages: {
      autoScroll: 'Ба поён ҳаракат додан'
    },
    chatPrompt: {
      placeholder: 'Паём ворид кунед…',
      queue: 'Паёмҳо дар навбат',
      sendNow: 'Ҳозир фиристодан',
      edit: 'Таҳрир',
      remove: 'Хориҷ кардан'
    },
    chatPromptSubmit: {
      label: 'Фиристодан',
      reload: 'Аз нав кӯшиш кардан',
      stop: 'Қатъ кардани эҷод'
    },
    chatReasoning: {
      thinking: 'Фикр мекунад…',
      thought: 'Фикр кард',
      thoughtFor: '{duration} фикр кард'
    },
    checkboxGroup: {
      selectAll: 'Интихоби ҳама'
    },
    colorMode: {
      dark: 'Торик',
      label: 'Реҷаи ранг',
      light: 'Рӯшно',
      switchToDark: 'Гузариш ба ҳолати торик',
      switchToLight: 'Гузариш ба ҳолати рӯшно',
      system: 'Система'
    },
    colorPicker: {
      alpha: 'Алфа',
      blue: 'Кабуд',
      brightness: 'Дурахшонӣ',
      chroma: 'Хрома',
      chromaLightness: 'Хрома ва равшанӣ',
      green: 'Сабз',
      hue: 'Тобиш',
      lightness: 'Равшанӣ',
      red: 'Сурх',
      redGreen: 'Сурх ва сабз',
      saturation: 'Серӣ',
      saturationBrightness: 'Серӣ ва дурахшонӣ',
      saturationLightness: 'Серӣ ва равшанӣ'
    },
    command: {
      back: 'Бозгашт',
      close: 'Бастан',
      filterPlaceholder: 'Фармонро нависед ё ҷустуҷӯ кунед…',
      loading: 'Боргирӣ',
      noData: 'Маълумот нест',
      noMatch: 'Маълумоти мувофиқ ёфт нашуд',
      pending: 'Боргирӣ',
      results: '{count} натиҷа'
    },
    contentSearch: {
      links: 'Пайвандҳо',
      search: 'Натиҷаҳо',
      theme: 'Мавзӯъ'
    },
    contentSearchButton: {
      label: 'Ҷустуҷӯ…'
    },
    pageCard: {
      link: 'Пайванди корт'
    },
    pageFeature: {
      link: 'Пайванди хусусият'
    },
    pageToc: {
      title: 'Мундариҷа'
    },
    dashboardSearch: {
      theme: 'Мавзӯъ'
    },
    dashboardSearchButton: {
      label: 'Ҷустуҷӯ…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Кам кардан',
      expand: 'Васеъ кардан'
    },
    dashboardSidebarToggle: {
      close: 'Пӯшидан',
      open: 'Кушодан'
    },
    drawer: {
      close: 'Бастан',
      pending: 'Боргирӣ',
      resize: 'Тағйири андоза'
    },
    editorDragHandle: {
      label: 'Барои кӯчонидан кашед'
    },
    editorEmojiMenu: {
      label: 'Эмодзиҳо'
    },
    editorMentionMenu: {
      label: 'Зикрҳо'
    },
    editorSuggestionMenu: {
      label: 'Пешниҳодҳо'
    },
    error: {
      clear: 'Бозгашт ба саҳифаи асосӣ'
    },
    fileInput: {
      removeFile: 'Хориҷ кардани {filename}'
    },
    header: {
      close: 'Пӯшидан',
      open: 'Кушодан'
    },
    datePicker: {
      clear: 'Тоза кардани сана',
      trigger: 'Интихоби сана',
      triggerRange: 'Интихоби санаҳо'
    },
    combobox: {
      clear: 'Тоза кардан',
      create: 'Сохтани "{label}"',
      filterPlaceholder: 'Ҷустуҷӯ…',
      loading: 'Боргирӣ',
      noData: 'Маълумот нест',
      noMatch: 'Маълумоти мувофиқ ёфт нашуд',
      remove: 'Хориҷ кардани {label}',
      removed: '{label} хориҷ карда шуд',
      results: '{count} натиҷа',
      selectAll: 'Интихоби ҳама',
      trigger: 'Нишон додани имконот'
    },
    input: {
      clear: 'Тоза кардан'
    },
    numberInput: {
      decrement: 'Кам кардан',
      increment: 'Зиёд кардан',
      roledescription: 'майдони рақамӣ'
    },
    rating: {
      rate: '{value} аз {length} баҳо додан',
      rated: '{value} аз {length} баҳо дода шудааст'
    },
    resizable: {
      resize: 'Тағйири андоза'
    },
    menu: {
      pending: 'Боргирӣ'
    },
    navigationMenu: {
      more: 'Саҳифаҳои бештари {label}'
    },
    listbox: {
      noData: 'Маълумот нест'
    },
    localeSelect: {
      label: 'Забон'
    },
    dialog: {
      close: 'Бастан',
      pending: 'Боргирӣ'
    },
    pagination: {
      first: 'Саҳифаи аввал',
      label: 'саҳифабандӣ',
      last: 'Саҳифаи охирин',
      next: 'Саҳифаи баъдӣ',
      page: 'Саҳифаи {page}',
      prev: 'Саҳифаи қаблӣ'
    },
    passwordInput: {
      show: 'Намоиши парол'
    },
    pricingTable: {
      caption: 'Ҷадвали нархҳо',
      included: 'Дохил аст',
      notIncluded: 'Дохил нест'
    },
    prose: {
      card: {
        link: 'Пайванди корт'
      },
      codeCollapse: {
        closeText: 'кам кардан',
        label: '{name} {text}',
        name: 'Кодро',
        openText: 'васеъ кардан'
      },
      collapsible: {
        closeText: 'пинҳон кардан',
        label: '{name} {text}',
        name: 'Хусусиятҳоро',
        openText: 'намоиш додан'
      },
      field: {
        required: 'ҳатмӣ'
      },
      pre: {
        copy: 'Нусха бардоштан'
      },
      prompt: {
        copy: 'Нусхабардории дархост',
        openIn: 'Кушодан дар {name}'
      }
    },
    sidebar: {
      close: 'Бастан',
      title: 'Навигатсия',
      toggle: 'Кушодан/бастан'
    },
    select: {
      clear: 'Тоза кардан',
      filterPlaceholder: 'Ҷустуҷӯ…',
      loading: 'Боргирӣ',
      more: 'боз {count}',
      noData: 'Маълумот нест',
      noMatch: 'Маълумоти мувофиқ ёфт нашуд',
      results: '{count} натиҷа',
      selectAll: 'Интихоби ҳама'
    },
    skeleton: {
      label: 'боргирӣ'
    },
    slider: {
      max: 'Ҳадди аксар',
      min: 'Ҳадди ақал',
      thumb: 'Дастак',
      value: 'Қимати {index} аз {total}'
    },
    stepper: {
      announcement: 'Қадами {step} аз {total}',
      label: 'пешрафт'
    },
    table: {
      noData: 'Маълумот нест'
    },
    toast: {
      close: 'Бастан'
    },
    toaster: {
      region: 'Огоҳиномаҳо',
      viewport: 'Огоҳиномаҳо ({hotkey})'
    },
    tree: {
      collapsed: 'Камшуда',
      expanded: 'Васеъшуда',
      loadFailed: '{label} бор карда нашуд.',
      loading: 'Боргирӣ',
      pending: 'Боргирӣ'
    },
    triggerMenu: {
      loading: 'Боргирӣ',
      noMatch: 'Маълумоти мувофиқ ёфт нашуд',
      pending: 'Боргирӣ',
      results: '{count} натиҷа'
    }
  }
})
