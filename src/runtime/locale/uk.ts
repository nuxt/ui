import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Українська',
  code: 'uk',
  messages: {
    alert: {
      close: 'Закрити'
    },
    alertDialog: {
      cancel: 'Скасувати',
      confirm: 'Продовжити',
      pending: 'Завантаження'
    },
    authForm: {
      submit: 'Продовжити'
    },
    autocomplete: {
      clear: 'Очистити',
      loading: 'Завантаження',
      noData: 'Немає даних',
      noMatch: 'Збігів не знайдено',
      results: 'Результатів: {count}',
      trigger: 'Показати варіанти'
    },
    banner: {
      close: 'Закрити'
    },
    blogPost: {
      link: 'Посилання на допис'
    },
    breadcrumb: {
      label: 'навігаційний ланцюжок'
    },
    button: {
      pending: 'Завантаження'
    },
    calendar: {
      monthPicker: 'Вибір місяця',
      nextMonth: 'Наступний місяць',
      nextYear: 'Наступний рік',
      prevMonth: 'Попередній місяць',
      prevYear: 'Попередній рік',
      yearPicker: 'Вибір року'
    },
    carousel: {
      dots: 'Виберіть слайд для відображення',
      next: 'Далі',
      prev: 'Назад',
      roledescription: 'карусель',
      slide: 'слайд',
      slideLabel: '{slide} з {total}'
    },
    changelogVersion: {
      link: 'Посилання на версію'
    },
    chart: {
      label: 'Діаграма'
    },
    chatAttachment: {
      uploading: 'Завантаження',
      error: 'Не вдалося завантажити'
    },
    chatMessages: {
      autoScroll: 'Прокрутити вниз'
    },
    chatPrompt: {
      placeholder: 'Введіть ваше повідомлення тут…',
      queue: 'Повідомлення в черзі',
      sendNow: 'Надіслати зараз',
      edit: 'Редагувати',
      remove: 'Видалити'
    },
    chatPromptSubmit: {
      label: 'Відправити',
      reload: 'Повторити',
      stop: 'Зупинити генерацію'
    },
    chatReasoning: {
      thinking: 'Думає…',
      thought: 'Подумав',
      thoughtFor: 'Думав {duration}'
    },
    checkboxGroup: {
      selectAll: 'Вибрати все'
    },
    colorMode: {
      dark: 'Темна',
      label: 'Колірна схема',
      light: 'Світла',
      switchToDark: 'Перейти до темного режиму',
      switchToLight: 'Перейти до світлого режиму',
      system: 'Системна'
    },
    colorPicker: {
      alpha: 'Альфа',
      blue: 'Синій',
      brightness: 'Яскравість',
      chroma: 'Хрома',
      chromaLightness: 'Хрома і світлість',
      green: 'Зелений',
      hue: 'Відтінок',
      lightness: 'Світлість',
      red: 'Червоний',
      redGreen: 'Червоний і зелений',
      saturation: 'Насиченість',
      saturationBrightness: 'Насиченість і яскравість',
      saturationLightness: 'Насиченість і світлість'
    },
    command: {
      back: 'Назад',
      close: 'Закрити',
      filterPlaceholder: 'Введіть команду або шукайте…',
      loading: 'Завантаження',
      noData: 'Немає даних',
      noMatch: 'Збігів не знайдено',
      pending: 'Завантаження',
      results: 'Результатів: {count}'
    },
    contentSearch: {
      links: 'Посилання',
      search: 'Результати',
      theme: 'Тема'
    },
    contentSearchButton: {
      label: 'Пошук…'
    },
    pageCard: {
      link: 'Посилання на картку'
    },
    pageFeature: {
      link: 'Посилання на функцію'
    },
    pageToc: {
      title: 'На цій сторінці'
    },
    dashboardSearch: {
      theme: 'Тема'
    },
    dashboardSearchButton: {
      label: 'Пошук…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Згорнути бічну панель',
      expand: 'Розгорнути бічну панель'
    },
    dashboardSidebarToggle: {
      close: 'Закрити бічну панель',
      open: 'Відкрити бічну панель'
    },
    drawer: {
      close: 'Закрити',
      pending: 'Завантаження',
      resize: 'Змінити розмір'
    },
    editorDragHandle: {
      label: 'Перетягніть, щоб перемістити'
    },
    editorEmojiMenu: {
      label: 'Емодзі'
    },
    editorMentionMenu: {
      label: 'Згадки'
    },
    editorSuggestionMenu: {
      label: 'Пропозиції'
    },
    error: {
      clear: 'Повернутися на головну'
    },
    fileInput: {
      removeFile: 'Видалити {filename}'
    },
    header: {
      close: 'Закрити меню',
      open: 'Відкрити меню'
    },
    datePicker: {
      clear: 'Очистити дату',
      trigger: 'Вибрати дату',
      triggerRange: 'Вибрати дати'
    },
    combobox: {
      clear: 'Очистити',
      create: 'Створити "{label}"',
      filterPlaceholder: 'Пошук…',
      loading: 'Завантаження',
      noData: 'Немає даних',
      noMatch: 'Збігів не знайдено',
      remove: 'Видалити {label}',
      removed: 'Видалено: {label}',
      results: 'Результатів: {count}',
      selectAll: 'Вибрати все',
      trigger: 'Показати варіанти'
    },
    input: {
      clear: 'Очистити'
    },
    numberInput: {
      decrement: 'Зменшити',
      increment: 'Збільшити',
      roledescription: 'числове поле'
    },
    rating: {
      rate: 'Оцінити на {value} з {length}',
      rated: 'Оцінено на {value} з {length}'
    },
    resizable: {
      resize: 'Змінити розмір'
    },
    menu: {
      pending: 'Завантаження'
    },
    navigationMenu: {
      more: 'Більше сторінок розділу {label}'
    },
    listbox: {
      noData: 'Немає даних'
    },
    localeSelect: {
      label: 'Мова'
    },
    dialog: {
      close: 'Закрити',
      pending: 'Завантаження'
    },
    pagination: {
      first: 'Перша сторінка',
      label: 'пагінація',
      last: 'Остання сторінка',
      next: 'Наступна сторінка',
      page: 'Сторінка {page}',
      prev: 'Попередня сторінка'
    },
    passwordInput: {
      show: 'Показати пароль'
    },
    pricingTable: {
      caption: 'Порівняння тарифних планів',
      included: 'Включено',
      notIncluded: 'Не включено'
    },
    prose: {
      card: {
        link: 'Посилання на картку'
      },
      codeCollapse: {
        closeText: 'Згорнути',
        label: '{text} {name}',
        name: 'код',
        openText: 'Розгорнути'
      },
      collapsible: {
        closeText: 'Сховати',
        label: '{text} {name}',
        name: 'властивості',
        openText: 'Показати'
      },
      field: {
        required: 'обовʼязково'
      },
      pre: {
        copy: 'Копіювати код у буфер обміну'
      },
      prompt: {
        copy: 'Копіювати запит',
        openIn: 'Відкрити у {name}'
      }
    },
    sidebar: {
      close: 'Закрити',
      title: 'Навігація',
      toggle: 'Перемкнути'
    },
    select: {
      clear: 'Очистити',
      filterPlaceholder: 'Пошук…',
      loading: 'Завантаження',
      more: 'Ще {count}',
      noData: 'Немає даних',
      noMatch: 'Збігів не знайдено',
      results: 'Результатів: {count}',
      selectAll: 'Вибрати все'
    },
    skeleton: {
      label: 'завантаження'
    },
    slider: {
      max: 'Максимум',
      min: 'Мінімум',
      thumb: 'Повзунок',
      value: 'Значення {index} з {total}'
    },
    stepper: {
      announcement: 'Крок {step} з {total}',
      label: 'прогрес'
    },
    table: {
      noData: 'Немає даних'
    },
    toast: {
      close: 'Закрити'
    },
    toaster: {
      region: 'Сповіщення',
      viewport: 'Сповіщення ({hotkey})'
    },
    tree: {
      collapsed: 'Згорнуто',
      expanded: 'Розгорнуто',
      loadFailed: 'Не вдалося завантажити {label}.',
      loading: 'Завантаження',
      pending: 'Завантаження'
    },
    triggerMenu: {
      loading: 'Завантаження',
      noMatch: 'Збігів не знайдено',
      pending: 'Завантаження',
      results: 'Результатів: {count}'
    }
  }
})
