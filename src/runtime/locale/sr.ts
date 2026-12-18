import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Српски',
  code: 'sr',
  messages: {
    alert: {
      close: 'Затвори'
    },
    alertDialog: {
      cancel: 'Откажи',
      confirm: 'Настави',
      pending: 'Учитавање'
    },
    authForm: {
      submit: 'Настави'
    },
    autocomplete: {
      clear: 'Обриши',
      loading: 'Учитавање',
      noData: 'Нема података',
      noMatch: 'Нема одговарајућих података',
      results: 'Резултати: {count}',
      trigger: 'Прикажи опције'
    },
    banner: {
      close: 'Затвори'
    },
    blogPost: {
      link: 'Веза ка објави'
    },
    breadcrumb: {
      label: 'навигациона путања'
    },
    button: {
      pending: 'Учитавање'
    },
    calendar: {
      monthPicker: 'Избор месеца',
      nextMonth: 'Следећи месец',
      nextYear: 'Следећа година',
      prevMonth: 'Претходни месец',
      prevYear: 'Претходна година',
      yearPicker: 'Избор године'
    },
    carousel: {
      dots: 'Изабери слајд за приказ',
      next: 'Следећи',
      prev: 'Претходни',
      roledescription: 'карусел',
      slide: 'слајд',
      slideLabel: '{slide} од {total}'
    },
    changelogVersion: {
      link: 'Веза ка верзији'
    },
    chart: {
      label: 'Графикон'
    },
    chatAttachment: {
      uploading: 'Отпремање',
      error: 'Отпремање није успело'
    },
    chatMessages: {
      autoScroll: 'Помери на дно'
    },
    chatPrompt: {
      placeholder: 'Унеси поруку овде…',
      queue: 'Поруке на чекању',
      sendNow: 'Пошаљи одмах',
      edit: 'Измени',
      remove: 'Уклони'
    },
    chatPromptSubmit: {
      label: 'Пошаљи упит',
      reload: 'Покушај поново',
      stop: 'Заустави генерисање'
    },
    checkboxGroup: {
      selectAll: 'Изабери све'
    },
    colorMode: {
      dark: 'Тамно',
      label: 'Режим боја',
      light: 'Светло',
      switchToDark: 'Пребаци на тамни режим',
      switchToLight: 'Пребаци на светли режим',
      system: 'Систем'
    },
    colorPicker: {
      alpha: 'Алфа',
      blue: 'Плава',
      brightness: 'Осветљеност',
      chroma: 'Хрома',
      chromaLightness: 'Хрома и светлина',
      green: 'Зелена',
      hue: 'Нијанса',
      lightness: 'Светлина',
      red: 'Црвена',
      redGreen: 'Црвена и зелена',
      saturation: 'Засићеност',
      saturationBrightness: 'Засићеност и осветљеност',
      saturationLightness: 'Засићеност и светлина'
    },
    command: {
      back: 'Назад',
      close: 'Затвори',
      filterPlaceholder: 'Унеси команду или претражи…',
      loading: 'Учитавање',
      noData: 'Нема података',
      noMatch: 'Нема одговарајућих података',
      pending: 'Учитавање',
      results: 'Резултати: {count}'
    },
    contentSearch: {
      links: 'Линкови',
      search: 'Резултати',
      theme: 'Тема'
    },
    contentSearchButton: {
      label: 'Претражи…'
    },
    pageCard: {
      link: 'Веза ка картици'
    },
    pageFeature: {
      link: 'Веза ка функцији'
    },
    pageToc: {
      title: 'На овој страници'
    },
    dashboardSearch: {
      theme: 'Тема'
    },
    dashboardSearchButton: {
      label: 'Претражи…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Скупи бочну траку',
      expand: 'Прошири бочну траку'
    },
    dashboardSidebarToggle: {
      close: 'Затвори бочну траку',
      open: 'Отвори бочну траку'
    },
    drawer: {
      close: 'Затвори',
      pending: 'Учитавање',
      resize: 'Промени величину'
    },
    editorDragHandle: {
      label: 'Превуците да померите'
    },
    editorEmojiMenu: {
      label: 'Емоџији'
    },
    editorMentionMenu: {
      label: 'Помињања'
    },
    editorSuggestionMenu: {
      label: 'Предлози'
    },
    error: {
      clear: 'Назад на почетну'
    },
    fileInput: {
      removeFile: 'Уклони {filename}'
    },
    header: {
      close: 'Затвори мени',
      open: 'Отвори мени'
    },
    datePicker: {
      clear: 'Обриши датум',
      trigger: 'Изабери датум',
      triggerRange: 'Изабери датуме'
    },
    combobox: {
      clear: 'Обриши',
      create: 'Креирај "{label}"',
      filterPlaceholder: 'Претражи…',
      loading: 'Учитавање',
      noData: 'Нема података',
      noMatch: 'Нема одговарајућих података',
      remove: 'Уклони {label}',
      removed: 'Уклоњено: {label}',
      results: 'Резултати: {count}',
      selectAll: 'Изабери све',
      trigger: 'Прикажи опције'
    },
    input: {
      clear: 'Обриши'
    },
    numberInput: {
      decrement: 'Смањи',
      increment: 'Повећај',
      roledescription: 'нумеричко поље'
    },
    rating: {
      rate: 'Оцени {value} од {length}',
      rated: 'Оцењено са {value} од {length}'
    },
    resizable: {
      resize: 'Промени величину'
    },
    menu: {
      pending: 'Учитавање'
    },
    navigationMenu: {
      more: 'Још страница: {label}'
    },
    listbox: {
      noData: 'Нема података'
    },
    localeSelect: {
      label: 'Језик'
    },
    dialog: {
      close: 'Затвори',
      pending: 'Учитавање'
    },
    pagination: {
      first: 'Прва страница',
      label: 'страничење',
      last: 'Последња страница',
      next: 'Следећа страница',
      page: 'Страница {page}',
      prev: 'Претходна страница'
    },
    passwordInput: {
      show: 'Прикажи лозинку'
    },
    pricingTable: {
      caption: 'Поређење ценовних планова',
      included: 'Укључено',
      notIncluded: 'Није укључено'
    },
    prose: {
      card: {
        link: 'Веза ка картици'
      },
      codeCollapse: {
        closeText: 'Скупи',
        label: '{text} {name}',
        name: 'код',
        openText: 'Прошири'
      },
      collapsible: {
        closeText: 'Сакриј',
        label: '{text} {name}',
        name: 'својства',
        openText: 'Прикажи'
      },
      field: {
        required: 'обавезно'
      },
      pre: {
        copy: 'Копирај код у привремену меморију'
      },
      prompt: {
        copy: 'Копирај упит',
        openIn: 'Отвори у {name}'
      }
    },
    chatReasoning: {
      thinking: 'Размишљам…',
      thought: 'Размишљање',
      thoughtFor: 'Размишљање: {duration}'
    },
    sidebar: {
      close: 'Затвори',
      title: 'Навигација',
      toggle: 'Прикажи/сакриј'
    },
    select: {
      clear: 'Обриши',
      filterPlaceholder: 'Претражи…',
      loading: 'Учитавање',
      more: 'Још {count}',
      noData: 'Нема података',
      noMatch: 'Нема одговарајућих података',
      results: 'Резултати: {count}',
      selectAll: 'Изабери све'
    },
    skeleton: {
      label: 'учитавање'
    },
    slider: {
      max: 'Максимум',
      min: 'Минимум',
      thumb: 'Клизач',
      value: 'Вредност {index} од {total}'
    },
    stepper: {
      announcement: 'Корак {step} од {total}',
      label: 'напредак'
    },
    table: {
      noData: 'Нема података'
    },
    toast: {
      close: 'Затвори'
    },
    toaster: {
      region: 'Обавештења',
      viewport: 'Обавештења ({hotkey})'
    },
    tree: {
      collapsed: 'Скупљено',
      expanded: 'Проширено',
      loadFailed: 'Није могуће учитати {label}.',
      loading: 'Учитавање',
      pending: 'Учитавање'
    },
    triggerMenu: {
      loading: 'Учитавање',
      noMatch: 'Нема одговарајућих података',
      pending: 'Учитавање',
      results: 'Резултати: {count}'
    }
  }
})
