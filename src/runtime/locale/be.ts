import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Беларуская',
  code: 'be',
  messages: {
    alert: {
      close: 'Закрыць'
    },
    alertDialog: {
      cancel: 'Скасаваць',
      confirm: 'Працягнуць',
      pending: 'Загрузка'
    },
    authForm: {
      submit: 'Працягнуць'
    },
    autocomplete: {
      clear: 'Ачысціць',
      loading: 'Загрузка',
      noData: 'Няма даных',
      noMatch: 'Супадзенняў не знойдзена',
      results: 'Вынікаў: {count}',
      trigger: 'Паказаць варыянты'
    },
    banner: {
      close: 'Закрыць'
    },
    blogPost: {
      link: 'Спасылка на допіс'
    },
    breadcrumb: {
      label: 'навігацыйны ланцужок'
    },
    button: {
      pending: 'Загрузка'
    },
    calendar: {
      monthPicker: 'Выбар месяца',
      nextMonth: 'Наступны месяц',
      nextYear: 'Наступны год',
      prevMonth: 'Папярэдні месяц',
      prevYear: 'Папярэдні год',
      yearPicker: 'Выбар года'
    },
    carousel: {
      dots: 'Выберыце слайд для адлюстравання',
      next: 'Далей',
      prev: 'Назад',
      roledescription: 'карусель',
      slide: 'слайд',
      slideLabel: '{slide} з {total}'
    },
    changelogVersion: {
      link: 'Спасылка на версію'
    },
    chart: {
      label: 'Дыяграма'
    },
    chatAttachment: {
      uploading: 'Запампоўваецца',
      error: 'Не ўдалося запампаваць'
    },
    chatMessages: {
      autoScroll: 'Пракруціць уніз'
    },
    chatPrompt: {
      placeholder: 'Увядзіце сваё паведамленне тут…',
      queue: 'Паведамленні ў чарзе',
      sendNow: 'Адправіць зараз',
      edit: 'Рэдагаваць',
      remove: 'Выдаліць'
    },
    chatPromptSubmit: {
      label: 'Адправіць',
      reload: 'Паўтарыць',
      stop: 'Спыніць генерацыю'
    },
    chatReasoning: {
      thinking: 'Думае…',
      thought: 'Падумаў',
      thoughtFor: 'Думаў {duration}'
    },
    checkboxGroup: {
      selectAll: 'Выбраць усё'
    },
    colorMode: {
      dark: 'Цёмная',
      label: 'Каляровая схема',
      light: 'Светлая',
      switchToDark: 'Пераключыцца на цёмны рэжым',
      switchToLight: 'Пераключыцца на светлы рэжым',
      system: 'Сістэмная'
    },
    colorPicker: {
      alpha: 'Альфа',
      blue: 'Сіні',
      brightness: 'Яркасць',
      chroma: 'Хрома',
      chromaLightness: 'Хрома і светласць',
      green: 'Зялёны',
      hue: 'Адценне',
      lightness: 'Светласць',
      red: 'Чырвоны',
      redGreen: 'Чырвоны і зялёны',
      saturation: 'Насычанасць',
      saturationBrightness: 'Насычанасць і яркасць',
      saturationLightness: 'Насычанасць і светласць'
    },
    command: {
      back: 'Назад',
      close: 'Закрыць',
      filterPlaceholder: 'Увядзіце каманду або выканайце пошук…',
      loading: 'Загрузка',
      noData: 'Няма даных',
      noMatch: 'Супадзенняў не знойдзена',
      pending: 'Загрузка',
      results: 'Вынікаў: {count}'
    },
    contentSearch: {
      links: 'Спасылкі',
      search: 'Вынікі',
      theme: 'Тэма'
    },
    contentSearchButton: {
      label: 'Пошук…'
    },
    pageCard: {
      link: 'Спасылка на картку'
    },
    pageFeature: {
      link: 'Спасылка на функцыю'
    },
    pageToc: {
      title: 'На гэтай старонцы'
    },
    dashboardSearch: {
      theme: 'Тэма'
    },
    dashboardSearchButton: {
      label: 'Пошук…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Згарнуць бакавую панэль',
      expand: 'Разгарнуць бакавую панэль'
    },
    dashboardSidebarToggle: {
      close: 'Закрыць бакавую панэль',
      open: 'Адкрыць бакавую панэль'
    },
    drawer: {
      close: 'Закрыць',
      pending: 'Загрузка',
      resize: 'Змяніць памер'
    },
    editorDragHandle: {
      label: 'Перацягніце, каб перамясціць'
    },
    editorEmojiMenu: {
      label: 'Эмодзі'
    },
    editorMentionMenu: {
      label: 'Згадкі'
    },
    editorSuggestionMenu: {
      label: 'Прапановы'
    },
    error: {
      clear: 'Вярнуцца на галоўную'
    },
    fileInput: {
      removeFile: 'Выдаліць {filename}'
    },
    header: {
      close: 'Закрыць меню',
      open: 'Адкрыць меню'
    },
    datePicker: {
      clear: 'Ачысціць дату',
      trigger: 'Выбраць дату',
      triggerRange: 'Выбраць даты'
    },
    combobox: {
      clear: 'Ачысціць',
      create: 'Стварыць "{label}"',
      filterPlaceholder: 'Пошук…',
      loading: 'Загрузка',
      noData: 'Няма даных',
      noMatch: 'Супадзенняў не знойдзена',
      remove: 'Выдаліць {label}',
      removed: 'Выдалена: {label}',
      results: 'Вынікаў: {count}',
      selectAll: 'Выбраць усё',
      trigger: 'Паказаць варыянты'
    },
    input: {
      clear: 'Ачысціць'
    },
    numberInput: {
      decrement: 'Паменшыць',
      increment: 'Павялічыць',
      roledescription: 'лікавае поле'
    },
    rating: {
      rate: 'Ацаніць на {value} з {length}',
      rated: 'Ацэнена на {value} з {length}'
    },
    resizable: {
      resize: 'Змяніць памер'
    },
    menu: {
      pending: 'Загрузка'
    },
    navigationMenu: {
      more: 'Больш старонак {label}'
    },
    listbox: {
      noData: 'Няма даных'
    },
    localeSelect: {
      label: 'Мова'
    },
    dialog: {
      close: 'Закрыць',
      pending: 'Загрузка'
    },
    pagination: {
      first: 'Першая старонка',
      label: 'пагінацыя',
      last: 'Апошняя старонка',
      next: 'Наступная старонка',
      page: 'Старонка {page}',
      prev: 'Папярэдняя старонка'
    },
    passwordInput: {
      show: 'Паказаць пароль'
    },
    pricingTable: {
      caption: 'Параўнанне тарыфных планаў',
      included: 'Уключана',
      notIncluded: 'Не ўключана'
    },
    prose: {
      card: {
        link: 'Спасылка на картку'
      },
      codeCollapse: {
        closeText: 'Згарнуць',
        label: '{text} {name}',
        name: 'код',
        openText: 'Разгарнуць'
      },
      collapsible: {
        closeText: 'Схаваць',
        label: '{text} {name}',
        name: 'уласцівасці',
        openText: 'Паказаць'
      },
      field: {
        required: 'абавязкова'
      },
      pre: {
        copy: 'Скапіяваць код у буфер абмену'
      },
      prompt: {
        copy: 'Скапіяваць запыт',
        openIn: 'Адкрыць у {name}'
      }
    },
    sidebar: {
      close: 'Закрыць',
      title: 'Навігацыя',
      toggle: 'Пераключыць'
    },
    select: {
      clear: 'Ачысціць',
      filterPlaceholder: 'Пошук…',
      loading: 'Загрузка',
      more: 'Яшчэ {count}',
      noData: 'Няма даных',
      noMatch: 'Супадзенняў не знойдзена',
      results: 'Вынікаў: {count}',
      selectAll: 'Выбраць усё'
    },
    skeleton: {
      label: 'загрузка'
    },
    slider: {
      max: 'Максімум',
      min: 'Мінімум',
      thumb: 'Паўзунок',
      value: 'Значэнне {index} з {total}'
    },
    stepper: {
      announcement: 'Крок {step} з {total}',
      label: 'прагрэс'
    },
    table: {
      noData: 'Няма даных'
    },
    toast: {
      close: 'Закрыць'
    },
    toaster: {
      region: 'Апавяшчэнні',
      viewport: 'Апавяшчэнні ({hotkey})'
    },
    tree: {
      collapsed: 'Згорнута',
      expanded: 'Разгорнута',
      loadFailed: 'Не ўдалося загрузіць {label}.',
      loading: 'Загрузка',
      pending: 'Загрузка'
    },
    triggerMenu: {
      loading: 'Загрузка',
      noMatch: 'Супадзенняў не знойдзена',
      pending: 'Загрузка',
      results: 'Вынікаў: {count}'
    }
  }
})
