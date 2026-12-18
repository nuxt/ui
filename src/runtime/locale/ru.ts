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
    blogPost: {
      link: 'Ссылка на запись'
    },
    breadcrumb: {
      label: 'навигационная цепочка'
    },
    button: {
      pending: 'Загрузка'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Ссылка на версию'
    },
    chart: {
      label: 'Диаграмма'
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
      label: 'Цветовая схема',
      light: 'Светлая',
      switchToDark: 'Переключиться на тёмный режим',
      switchToLight: 'Переключиться на светлый режим',
      system: 'Системная'
    },
    colorPicker: {
      alpha: 'Альфа',
      blue: 'Синий',
      brightness: 'Яркость',
      chroma: 'Хрома',
      chromaLightness: 'Хрома и светлота',
      green: 'Зелёный',
      hue: 'Оттенок',
      lightness: 'Светлота',
      red: 'Красный',
      redGreen: 'Красный и зелёный',
      saturation: 'Насыщенность',
      saturationBrightness: 'Насыщенность и яркость',
      saturationLightness: 'Насыщенность и светлота'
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
    pageCard: {
      link: 'Ссылка на карточку'
    },
    pageFeature: {
      link: 'Ссылка на функцию'
    },
    pageToc: {
      title: 'На этой странице'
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
    editorDragHandle: {
      label: 'Перетащите, чтобы переместить'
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
    datePicker: {
      clear: 'Очистить дату',
      trigger: 'Выбрать дату',
      triggerRange: 'Выбрать даты'
    },
    combobox: {
      clear: 'Очистить',
      create: 'Создать "{label}"',
      filterPlaceholder: 'Поиск…',
      loading: 'Загрузка',
      noData: 'Нет данных',
      noMatch: 'Совпадений не найдено',
      remove: 'Удалить {label}',
      removed: 'Удалено: {label}',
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
      rate: 'Оценить на {value} из {length}',
      rated: 'Оценено на {value} из {length}'
    },
    resizable: {
      resize: 'Изменить размер'
    },
    menu: {
      pending: 'Загрузка'
    },
    navigationMenu: {
      more: 'Ещё страницы раздела {label}'
    },
    listbox: {
      noData: 'Нет данных'
    },
    localeSelect: {
      label: 'Язык'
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
    passwordInput: {
      show: 'Показать пароль'
    },
    pricingTable: {
      caption: 'Сравнение тарифных планов',
      included: 'Включено',
      notIncluded: 'Не включено'
    },
    prose: {
      card: {
        link: 'Ссылка на карточку'
      },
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
      field: {
        required: 'обязательно'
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
      title: 'Навигация',
      toggle: 'Переключить'
    },
    select: {
      clear: 'Очистить',
      filterPlaceholder: 'Поиск…',
      loading: 'Загрузка',
      more: 'Ещё {count}',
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
      region: 'Уведомления',
      viewport: 'Уведомления ({hotkey})'
    },
    tree: {
      collapsed: 'Свёрнуто',
      expanded: 'Развёрнуто',
      loadFailed: 'Не удалось загрузить {label}.',
      loading: 'Загрузка',
      pending: 'Загрузка'
    },
    triggerMenu: {
      loading: 'Загрузка',
      noMatch: 'Совпадений не найдено',
      pending: 'Загрузка',
      results: 'Результатов: {count}'
    }
  }
})
