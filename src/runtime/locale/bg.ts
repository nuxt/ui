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
    blogPost: {
      link: 'Връзка към публикацията'
    },
    breadcrumb: {
      label: 'навигационна пътека'
    },
    button: {
      pending: 'Зареждане'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Връзка към версията'
    },
    chart: {
      label: 'Диаграма'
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
      label: 'Цветови режим',
      light: 'Светло',
      switchToDark: 'Превключи към тъмен режим',
      switchToLight: 'Превключи към светъл режим',
      system: 'Система'
    },
    colorPicker: {
      alpha: 'Алфа',
      blue: 'Синьо',
      brightness: 'Яркост',
      chroma: 'Хрома',
      chromaLightness: 'Хрома и светлота',
      green: 'Зелено',
      hue: 'Оттенък',
      lightness: 'Светлота',
      red: 'Червено',
      redGreen: 'Червено и зелено',
      saturation: 'Наситеност',
      saturationBrightness: 'Наситеност и яркост',
      saturationLightness: 'Наситеност и светлота'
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
    pageCard: {
      link: 'Връзка към картата'
    },
    pageFeature: {
      link: 'Връзка към функцията'
    },
    pageToc: {
      title: 'Съдържание'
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
    editorDragHandle: {
      label: 'Плъзнете, за да преместите'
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
    datePicker: {
      clear: 'Изчистване на датата',
      trigger: 'Избор на дата',
      triggerRange: 'Избор на дати'
    },
    combobox: {
      clear: 'Изчистване',
      create: 'Създайте "{label}"',
      filterPlaceholder: 'Потърсете…',
      loading: 'Зареждане',
      noData: 'Няма данни',
      noMatch: 'Няма съвпадения',
      remove: 'Премахване на {label}',
      removed: 'Премахнато: {label}',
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
      rate: 'Оценка {value} от {length}',
      rated: 'Оценено с {value} от {length}'
    },
    resizable: {
      resize: 'Преоразмеряване'
    },
    menu: {
      pending: 'Зареждане'
    },
    navigationMenu: {
      more: 'Още страници в {label}'
    },
    listbox: {
      noData: 'Няма данни'
    },
    localeSelect: {
      label: 'Език'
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
    passwordInput: {
      show: 'Покажи паролата'
    },
    pricingTable: {
      caption: 'Ценова таблица',
      included: 'Включено',
      notIncluded: 'Не е включено'
    },
    prose: {
      card: {
        link: 'Връзка към картата'
      },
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
      field: {
        required: 'задължително'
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
      title: 'Навигация',
      toggle: 'Превключване'
    },
    select: {
      clear: 'Изчистване',
      filterPlaceholder: 'Потърсете…',
      loading: 'Зареждане',
      more: 'Още {count}',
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
      region: 'Известия',
      viewport: 'Известия ({hotkey})'
    },
    tree: {
      collapsed: 'Сгънато',
      expanded: 'Разгънато',
      loadFailed: 'Неуспешно зареждане на {label}.',
      loading: 'Зареждане',
      pending: 'Зареждане'
    },
    triggerMenu: {
      loading: 'Зареждане',
      noMatch: 'Няма съвпадения',
      pending: 'Зареждане',
      results: '{count} резултата'
    }
  }
})
