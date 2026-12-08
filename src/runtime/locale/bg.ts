import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Български',
  code: 'bg',
  messages: {
    alert: {
      close: 'Затвори'
    },
    alertDialog: {
      cancel: 'Отказ',
      confirm: 'Продължи',
      pending: 'Зареждане'
    },
    authForm: {
      hidePassword: 'Скрий паролата',
      showPassword: 'Покажи паролата',
      submit: 'Продължи'
    },
    autocomplete: {
      clear: 'Изчистване',
      loading: 'Зареждане',
      noData: 'Няма данни',
      noMatch: 'Няма съвпадения',
      results: '{count} резултата',
      trigger: 'Показване на опциите'
    },
    banner: {
      close: 'Затвори'
    },
    breadcrumb: {
      label: 'навигационна пътека'
    },
    button: {
      pending: 'Зареждане'
    },
    calendar: {
      label: 'Дата на събитието',
      monthPicker: 'Избор на месец',
      nextMonth: 'Следващ месец',
      nextYear: 'Следваща година',
      prevMonth: 'Предишен месец',
      prevYear: 'Предишна година',
      yearPicker: 'Избор на година'
    },
    carousel: {
      dots: 'Изберете слайд за показване',
      next: 'Напред',
      prev: 'Назад',
      roledescription: 'карусел',
      slide: 'слайд',
      slideLabel: '{slide} от {total}'
    },
    chatAttachment: {
      uploading: 'Качване',
      error: 'Неуспешно качване'
    },
    chatMessages: {
      autoScroll: 'Превърти надолу'
    },
    chatPrompt: {
      placeholder: 'Въведете съобщение…',
      queue: 'Съобщения на опашката',
      sendNow: 'Изпрати сега',
      edit: 'Редактиране',
      remove: 'Премахване'
    },
    chatPromptSubmit: {
      label: 'Изпрати',
      reload: 'Опитай отново',
      stop: 'Спри генерирането'
    },
    chatReasoning: {
      thinking: 'Мисли…',
      thought: 'Помисли',
      thoughtFor: 'Мислил {duration}'
    },
    checkboxGroup: {
      selectAll: 'Избери всички'
    },
    colorMode: {
      dark: 'Тъмно',
      light: 'Светло',
      switchToDark: 'Превключи към тъмен режим',
      switchToLight: 'Превключи към светъл режим',
      system: 'Система'
    },
    command: {
      back: 'Назад',
      close: 'Затвори',
      filterPlaceholder: 'Въведете команда или потърсете…',
      loading: 'Зареждане',
      noData: 'Няма данни',
      noMatch: 'Няма съвпадения',
      pending: 'Зареждане',
      results: '{count} резултата'
    },
    contentSearch: {
      links: 'Връзки',
      search: 'Резултати',
      theme: 'Тема'
    },
    contentSearchButton: {
      label: 'Търсене…'
    },
    pageToc: {
      title: 'Съдържание'
    },
    dropdownMenu: {
      filterPlaceholder: 'Потърсете…',
      noMatch: 'Няма съвпадения'
    },
    dashboardSearch: {
      theme: 'Тема'
    },
    dashboardSearchButton: {
      label: 'Търсене…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Свий страничната лента',
      expand: 'Разгъни страничната лента'
    },
    dashboardSidebarToggle: {
      close: 'Затвори страничната лента',
      open: 'Отвори страничната лента'
    },
    drawer: {
      close: 'Затвори',
      pending: 'Зареждане',
      resize: 'Преоразмеряване'
    },
    editorEmojiMenu: {
      label: 'Емоджита'
    },
    editorMentionMenu: {
      label: 'Споменавания'
    },
    editorSuggestionMenu: {
      label: 'Предложения'
    },
    error: {
      clear: 'Към началната страница'
    },
    fileInput: {
      removeFile: 'Премахни {filename}'
    },
    header: {
      close: 'Затвори менюто',
      open: 'Отвори менюто'
    },
    dateInput: {
      day: 'ден',
      dayPeriod: 'AM/PM',
      empty: 'Празно',
      era: 'ера',
      hour: 'час',
      minute: 'минута',
      month: 'месец',
      second: 'секунда',
      timeZoneName: 'часова зона',
      year: 'година'
    },
    combobox: {
      clear: 'Изчистване',
      create: 'Създайте "{label}"',
      filterPlaceholder: 'Потърсете…',
      loading: 'Зареждане',
      noData: 'Няма данни',
      noMatch: 'Няма съвпадения',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} резултата',
      selectAll: 'Избери всички',
      trigger: 'Показване на опциите'
    },
    input: {
      clear: 'Изчистване'
    },
    numberInput: {
      decrement: 'Намаляване',
      increment: 'Увеличаване',
      roledescription: 'числово поле'
    },
    rating: {
      rate: 'Оценка {value} от {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'час',
      minute: 'минута',
      second: 'секунда',
      timeZoneName: 'часова зона'
    },
    menu: {
      pending: 'Зареждане'
    },
    listbox: {
      noData: 'Няма данни'
    },
    dialog: {
      close: 'Затвори',
      pending: 'Зареждане'
    },
    pagination: {
      first: 'Първа страница',
      label: 'странициране',
      last: 'Последна страница',
      next: 'Следваща страница',
      page: 'Страница {page}',
      prev: 'Предишна страница'
    },
    otpInput: {
      input: 'ПИН код, символ {index} от {length}'
    },
    pricingTable: {
      caption: 'Ценова таблица'
    },
    prose: {
      codeCollapse: {
        closeText: 'Сгъни',
        label: '{text} {name}',
        name: 'код',
        openText: 'Разгъни'
      },
      collapsible: {
        closeText: 'Скрий',
        label: '{text} {name}',
        name: 'свойства',
        openText: 'Покажи'
      },
      pre: {
        copy: 'Копирай кода в клипборда'
      },
      prompt: {
        copy: 'Копирай промпта',
        openIn: 'Отвори в {name}'
      }
    },
    sidebar: {
      close: 'Затвори',
      toggle: 'Превключване'
    },
    select: {
      clear: 'Изчистване',
      filterPlaceholder: 'Потърсете…',
      loading: 'Зареждане',
      more: '{count} more',
      noData: 'Няма данни',
      noMatch: 'Няма съвпадения',
      results: '{count} резултата',
      selectAll: 'Избери всички'
    },
    skeleton: {
      label: 'зареждане'
    },
    slider: {
      max: 'Максимум',
      min: 'Минимум',
      thumb: 'Плъзгач',
      value: 'Стойност {index} от {total}'
    },
    stepper: {
      announcement: 'Стъпка {step} от {total}',
      label: 'напредък'
    },
    table: {
      noData: 'Няма данни'
    },
    toast: {
      close: 'Затвори'
    },
    toaster: {
      label: 'Известие',
      viewport: 'Известия ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Зареждане',
      pending: 'Зареждане'
    }
  }
})
