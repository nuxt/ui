import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Русский',
  code: 'ru',
  messages: {
    alert: {
      close: 'Закрыть'
    },
    alertDialog: {
      cancel: 'Отмена',
      confirm: 'Продолжить',
      pending: 'Загрузка'
    },
    authForm: {
      hidePassword: 'Скрыть пароль',
      showPassword: 'Показать пароль',
      submit: 'Продолжить'
    },
    autocomplete: {
      clear: 'Очистить',
      loading: 'Загрузка',
      noData: 'Нет данных',
      noMatch: 'Совпадений не найдено',
      results: 'Результатов: {count}',
      trigger: 'Показать варианты'
    },
    banner: {
      close: 'Закрыть'
    },
    breadcrumb: {
      label: 'навигационная цепочка'
    },
    button: {
      pending: 'Загрузка'
    },
    calendar: {
      label: 'Дата события',
      monthPicker: 'Выбор месяца',
      nextMonth: 'Следующий месяц',
      nextYear: 'Следующий год',
      prevMonth: 'Предыдущий месяц',
      prevYear: 'Предыдущий год',
      yearPicker: 'Выбор года'
    },
    carousel: {
      dots: 'Выберите слайд для отображения',
      next: 'Далее',
      prev: 'Назад',
      roledescription: 'карусель',
      slide: 'слайд',
      slideLabel: '{slide} из {total}'
    },
    chatAttachment: {
      uploading: 'Загрузка',
      error: 'Не удалось загрузить'
    },
    chatMessages: {
      autoScroll: 'Прокрутить вниз'
    },
    chatPrompt: {
      placeholder: 'Введите ваше сообщение здесь…',
      queue: 'Сообщения в очереди',
      sendNow: 'Отправить сейчас',
      edit: 'Редактировать',
      remove: 'Удалить'
    },
    chatPromptSubmit: {
      label: 'Отправить',
      reload: 'Повторить',
      stop: 'Остановить генерацию'
    },
    chatReasoning: {
      thinking: 'Размышляет…',
      thought: 'Размышление завершено',
      thoughtFor: 'Размышление заняло {duration}'
    },
    checkboxGroup: {
      selectAll: 'Выбрать все'
    },
    colorMode: {
      dark: 'Тёмная',
      light: 'Светлая',
      switchToDark: 'Переключиться на тёмный режим',
      switchToLight: 'Переключиться на светлый режим',
      system: 'Системная'
    },
    command: {
      back: 'Назад',
      close: 'Закрыть',
      filterPlaceholder: 'Введите команду или выполните поиск…',
      loading: 'Загрузка',
      noData: 'Нет данных',
      noMatch: 'Совпадений не найдено',
      pending: 'Загрузка',
      results: 'Результатов: {count}'
    },
    contentSearch: {
      links: 'Ссылки',
      search: 'Результаты',
      theme: 'Тема'
    },
    contentSearchButton: {
      label: 'Поиск…'
    },
    pageToc: {
      title: 'На этой странице'
    },
    dropdownMenu: {
      filterPlaceholder: 'Поиск…',
      noMatch: 'Совпадений не найдено'
    },
    dashboardSearch: {
      theme: 'Тема'
    },
    dashboardSearchButton: {
      label: 'Поиск…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Свернуть боковую панель',
      expand: 'Развернуть боковую панель'
    },
    dashboardSidebarToggle: {
      close: 'Закрыть боковую панель',
      open: 'Открыть боковую панель'
    },
    drawer: {
      close: 'Закрыть',
      pending: 'Загрузка',
      resize: 'Изменить размер'
    },
    editorEmojiMenu: {
      label: 'Эмодзи'
    },
    editorMentionMenu: {
      label: 'Упоминания'
    },
    editorSuggestionMenu: {
      label: 'Предложения'
    },
    error: {
      clear: 'Вернуться на главную'
    },
    fileInput: {
      removeFile: 'Удалить {filename}'
    },
    header: {
      close: 'Закрыть меню',
      open: 'Открыть меню'
    },
    dateInput: {
      day: 'день',
      dayPeriod: 'AM/PM',
      empty: 'Пусто',
      era: 'эра',
      hour: 'час',
      minute: 'минута',
      month: 'месяц',
      second: 'секунда',
      timeZoneName: 'часовой пояс',
      year: 'год'
    },
    combobox: {
      clear: 'Очистить',
      create: 'Создать "{label}"',
      filterPlaceholder: 'Поиск…',
      loading: 'Загрузка',
      noData: 'Нет данных',
      noMatch: 'Совпадений не найдено',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: 'Результатов: {count}',
      selectAll: 'Выбрать все',
      trigger: 'Показать варианты'
    },
    input: {
      clear: 'Очистить'
    },
    numberInput: {
      decrement: 'Уменьшить',
      increment: 'Увеличить',
      roledescription: 'числовое поле'
    },
    rating: {
      rate: 'Оценить на {value} из {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'час',
      minute: 'минута',
      second: 'секунда',
      timeZoneName: 'часовой пояс'
    },
    menu: {
      pending: 'Загрузка'
    },
    listbox: {
      noData: 'Нет данных'
    },
    dialog: {
      close: 'Закрыть',
      pending: 'Загрузка'
    },
    pagination: {
      first: 'Первая страница',
      label: 'постраничная навигация',
      last: 'Последняя страница',
      next: 'Следующая страница',
      page: 'Страница {page}',
      prev: 'Предыдущая страница'
    },
    otpInput: {
      input: 'PIN-код, символ {index} из {length}'
    },
    pricingTable: {
      caption: 'Сравнение тарифных планов'
    },
    prose: {
      codeCollapse: {
        closeText: 'Свернуть',
        label: '{text} {name}',
        name: 'код',
        openText: 'Развернуть'
      },
      collapsible: {
        closeText: 'Скрыть',
        label: '{text} {name}',
        name: 'свойства',
        openText: 'Показать'
      },
      pre: {
        copy: 'Скопировать код в буфер обмена'
      },
      prompt: {
        copy: 'Скопировать промпт',
        openIn: 'Открыть в {name}'
      }
    },
    sidebar: {
      close: 'Закрыть',
      toggle: 'Переключить'
    },
    select: {
      clear: 'Очистить',
      filterPlaceholder: 'Поиск…',
      loading: 'Загрузка',
      more: '{count} more',
      noData: 'Нет данных',
      noMatch: 'Совпадений не найдено',
      results: 'Результатов: {count}',
      selectAll: 'Выбрать все'
    },
    skeleton: {
      label: 'загрузка'
    },
    slider: {
      max: 'Максимум',
      min: 'Минимум',
      thumb: 'Ползунок',
      value: 'Значение {index} из {total}'
    },
    stepper: {
      announcement: 'Шаг {step} из {total}',
      label: 'прогресс'
    },
    table: {
      noData: 'Нет данных'
    },
    toast: {
      close: 'Закрыть'
    },
    toaster: {
      label: 'Уведомление',
      viewport: 'Уведомления ({hotkey})'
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
