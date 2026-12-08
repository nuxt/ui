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
      hidePassword: 'Сакриј лозинку',
      showPassword: 'Прикажи лозинку',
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
    breadcrumb: {
      label: 'навигациона путања'
    },
    button: {
      pending: 'Учитавање'
    },
    calendar: {
      label: 'Датум догађаја',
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
      light: 'Светло',
      switchToDark: 'Пребаци на тамни режим',
      switchToLight: 'Пребаци на светли режим',
      system: 'Систем'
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
    pageToc: {
      title: 'На овој страници'
    },
    dropdownMenu: {
      filterPlaceholder: 'Претражи…',
      noMatch: 'Нема одговарајућих података'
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
    dateInput: {
      day: 'дан',
      dayPeriod: 'пре подне/по подне',
      empty: 'Празно',
      era: 'ера',
      hour: 'сат',
      minute: 'минут',
      month: 'месец',
      second: 'секунд',
      timeZoneName: 'временска зона',
      year: 'година'
    },
    combobox: {
      clear: 'Обриши',
      create: 'Креирај "{label}"',
      filterPlaceholder: 'Претражи…',
      loading: 'Учитавање',
      noData: 'Нема података',
      noMatch: 'Нема одговарајућих података',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Оцени {value} од {length}'
    },
    timeInput: {
      dayPeriod: 'пре подне/по подне',
      hour: 'сат',
      minute: 'минут',
      second: 'секунд',
      timeZoneName: 'временска зона'
    },
    menu: {
      pending: 'Учитавање'
    },
    listbox: {
      noData: 'Нема података'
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
    otpInput: {
      input: 'ПИН поље {index} од {length}'
    },
    pricingTable: {
      caption: 'Поређење ценовних планова'
    },
    prose: {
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
      toggle: 'Прикажи/сакриј'
    },
    select: {
      clear: 'Обриши',
      filterPlaceholder: 'Претражи…',
      loading: 'Учитавање',
      more: '{count} more',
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
      label: 'Обавештење',
      viewport: 'Обавештења ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Учитавање',
      pending: 'Учитавање'
    }
  }
})
