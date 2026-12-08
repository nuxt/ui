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
      hidePassword: 'Приховати пароль',
      showPassword: 'Показати пароль',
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
    breadcrumb: {
      label: 'навігаційний ланцюжок'
    },
    button: {
      pending: 'Завантаження'
    },
    calendar: {
      label: 'Дата події',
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
      light: 'Світла',
      switchToDark: 'Перейти до темного режиму',
      switchToLight: 'Перейти до світлого режиму',
      system: 'Системна'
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
    pageToc: {
      title: 'На цій сторінці'
    },
    dropdownMenu: {
      filterPlaceholder: 'Пошук…',
      noMatch: 'Збігів не знайдено'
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
    dateInput: {
      day: 'день',
      dayPeriod: 'AM/PM',
      empty: 'Порожньо',
      era: 'ера',
      hour: 'година',
      minute: 'хвилина',
      month: 'місяць',
      second: 'секунда',
      timeZoneName: 'часовий пояс',
      year: 'рік'
    },
    combobox: {
      clear: 'Очистити',
      create: 'Створити "{label}"',
      filterPlaceholder: 'Пошук…',
      loading: 'Завантаження',
      noData: 'Немає даних',
      noMatch: 'Збігів не знайдено',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Оцінити на {value} з {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'година',
      minute: 'хвилина',
      second: 'секунда',
      timeZoneName: 'часовий пояс'
    },
    menu: {
      pending: 'Завантаження'
    },
    listbox: {
      noData: 'Немає даних'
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
    otpInput: {
      input: 'PIN-код, символ {index} з {length}'
    },
    pricingTable: {
      caption: 'Порівняння тарифних планів'
    },
    prose: {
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
      toggle: 'Перемкнути'
    },
    select: {
      clear: 'Очистити',
      filterPlaceholder: 'Пошук…',
      loading: 'Завантаження',
      more: '{count} more',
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
      label: 'Сповіщення',
      viewport: 'Сповіщення ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Завантаження',
      pending: 'Завантаження'
    }
  }
})
