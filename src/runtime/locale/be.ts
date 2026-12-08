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
      hidePassword: 'Схаваць пароль',
      showPassword: 'Паказаць пароль',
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
    breadcrumb: {
      label: 'навігацыйны ланцужок'
    },
    button: {
      pending: 'Загрузка'
    },
    calendar: {
      label: 'Дата падзеі',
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
      light: 'Светлая',
      switchToDark: 'Пераключыцца на цёмны рэжым',
      switchToLight: 'Пераключыцца на светлы рэжым',
      system: 'Сістэмная'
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
    pageToc: {
      title: 'На гэтай старонцы'
    },
    dropdownMenu: {
      filterPlaceholder: 'Пошук…',
      noMatch: 'Супадзенняў не знойдзена'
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
    dateInput: {
      day: 'дзень',
      dayPeriod: 'AM/PM',
      empty: 'Пуста',
      era: 'эра',
      hour: 'гадзіна',
      minute: 'хвіліна',
      month: 'месяц',
      second: 'секунда',
      timeZoneName: 'часавы пояс',
      year: 'год'
    },
    combobox: {
      clear: 'Ачысціць',
      create: 'Стварыць "{label}"',
      filterPlaceholder: 'Пошук…',
      loading: 'Загрузка',
      noData: 'Няма даных',
      noMatch: 'Супадзенняў не знойдзена',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Ацаніць на {value} з {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'гадзіна',
      minute: 'хвіліна',
      second: 'секунда',
      timeZoneName: 'часавы пояс'
    },
    menu: {
      pending: 'Загрузка'
    },
    listbox: {
      noData: 'Няма даных'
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
    otpInput: {
      input: 'PIN-код, сімвал {index} з {length}'
    },
    pricingTable: {
      caption: 'Параўнанне тарыфных планаў'
    },
    prose: {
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
      toggle: 'Пераключыць'
    },
    select: {
      clear: 'Ачысціць',
      filterPlaceholder: 'Пошук…',
      loading: 'Загрузка',
      more: '{count} more',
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
      label: 'Апавяшчэнне',
      viewport: 'Апавяшчэнні ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Загрузка',
      pending: 'Загрузка'
    }
  }
})
