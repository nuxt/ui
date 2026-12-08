import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Polski',
  code: 'pl',
  messages: {
    alert: {
      close: 'Zamknij'
    },
    alertDialog: {
      cancel: 'Anuluj',
      confirm: 'Kontynuuj',
      pending: 'Ładowanie'
    },
    authForm: {
      hidePassword: 'Ukryj hasło',
      showPassword: 'Pokaż hasło',
      submit: 'Kontynuuj'
    },
    autocomplete: {
      clear: 'Wyczyść',
      loading: 'Ładowanie',
      noData: 'Brak danych',
      noMatch: 'Brak pasujących danych',
      results: 'Wyniki: {count}',
      trigger: 'Pokaż opcje'
    },
    banner: {
      close: 'Zamknij'
    },
    breadcrumb: {
      label: 'ścieżka nawigacji'
    },
    button: {
      pending: 'Ładowanie'
    },
    calendar: {
      label: 'Data wydarzenia',
      monthPicker: 'Wybór miesiąca',
      nextMonth: 'Następny miesiąc',
      nextYear: 'Następny rok',
      prevMonth: 'Poprzedni miesiąc',
      prevYear: 'Poprzedni rok',
      yearPicker: 'Wybór roku'
    },
    carousel: {
      dots: 'Wybierz slajd do wyświetlenia',
      next: 'Następny',
      prev: 'Poprzedni',
      roledescription: 'karuzela',
      slide: 'slajd',
      slideLabel: '{slide} z {total}'
    },
    chatAttachment: {
      uploading: 'Przesyłanie',
      error: 'Nie udało się przesłać'
    },
    chatMessages: {
      autoScroll: 'Przewiń na dół'
    },
    chatPrompt: {
      placeholder: 'Tutaj wpisz swoją wiadomość…',
      queue: 'Wiadomości w kolejce',
      sendNow: 'Wyślij teraz',
      edit: 'Edytuj',
      remove: 'Usuń'
    },
    chatPromptSubmit: {
      label: 'Wyślij',
      reload: 'Spróbuj ponownie',
      stop: 'Zatrzymaj generowanie'
    },
    chatReasoning: {
      thinking: 'Myśli…',
      thought: 'Myślenie zakończone',
      thoughtFor: 'Myślenie zajęło {duration}'
    },
    checkboxGroup: {
      selectAll: 'Zaznacz wszystko'
    },
    colorMode: {
      dark: 'Ciemny',
      light: 'Jasny',
      switchToDark: 'Przełącz na tryb ciemny',
      switchToLight: 'Przełącz na tryb jasny',
      system: 'System'
    },
    command: {
      back: 'Wstecz',
      close: 'Zamknij',
      filterPlaceholder: 'Wpisz polecenie lub wyszukaj…',
      loading: 'Ładowanie',
      noData: 'Brak danych',
      noMatch: 'Brak pasujących danych',
      pending: 'Ładowanie',
      results: 'Wyniki: {count}'
    },
    contentSearch: {
      links: 'Linki',
      search: 'Wyniki',
      theme: 'Motyw'
    },
    contentSearchButton: {
      label: 'Szukaj…'
    },
    pageToc: {
      title: 'Na tej stronie'
    },
    dropdownMenu: {
      filterPlaceholder: 'Szukaj…',
      noMatch: 'Brak pasujących danych'
    },
    dashboardSearch: {
      theme: 'Motyw'
    },
    dashboardSearchButton: {
      label: 'Szukaj…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Zwiń pasek boczny',
      expand: 'Rozwiń pasek boczny'
    },
    dashboardSidebarToggle: {
      close: 'Zamknij pasek boczny',
      open: 'Otwórz pasek boczny'
    },
    drawer: {
      close: 'Zamknij',
      pending: 'Ładowanie',
      resize: 'Zmień rozmiar'
    },
    editorEmojiMenu: {
      label: 'Emoji'
    },
    editorMentionMenu: {
      label: 'Wzmianki'
    },
    editorSuggestionMenu: {
      label: 'Sugestie'
    },
    error: {
      clear: 'Powrót do strony głównej'
    },
    fileInput: {
      removeFile: 'Usuń {filename}'
    },
    header: {
      close: 'Zamknij menu',
      open: 'Otwórz menu'
    },
    dateInput: {
      day: 'dzień',
      dayPeriod: 'AM/PM',
      empty: 'Puste',
      era: 'era',
      hour: 'godzina',
      minute: 'minuta',
      month: 'miesiąc',
      second: 'sekunda',
      timeZoneName: 'strefa czasowa',
      year: 'rok'
    },
    combobox: {
      clear: 'Wyczyść',
      create: 'Utwórz "{label}"',
      filterPlaceholder: 'Szukaj…',
      loading: 'Ładowanie',
      noData: 'Brak danych',
      noMatch: 'Brak pasujących danych',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: 'Wyniki: {count}',
      selectAll: 'Zaznacz wszystko',
      trigger: 'Pokaż opcje'
    },
    input: {
      clear: 'Wyczyść'
    },
    numberInput: {
      decrement: 'Zmniejsz',
      increment: 'Zwiększ',
      roledescription: 'pole liczbowe'
    },
    rating: {
      rate: 'Oceń na {value} z {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'godzina',
      minute: 'minuta',
      second: 'sekunda',
      timeZoneName: 'strefa czasowa'
    },
    menu: {
      pending: 'Ładowanie'
    },
    listbox: {
      noData: 'Brak danych'
    },
    dialog: {
      close: 'Zamknij',
      pending: 'Ładowanie'
    },
    pagination: {
      first: 'Pierwsza strona',
      label: 'paginacja',
      last: 'Ostatnia strona',
      next: 'Następna strona',
      page: 'Strona {page}',
      prev: 'Poprzednia strona'
    },
    otpInput: {
      input: 'kod PIN, znak {index} z {length}'
    },
    pricingTable: {
      caption: 'Porównanie planów cenowych'
    },
    prose: {
      codeCollapse: {
        closeText: 'Zwiń',
        label: '{text} {name}',
        name: 'kod',
        openText: 'Rozwiń'
      },
      collapsible: {
        closeText: 'Ukryj',
        label: '{text} {name}',
        name: 'właściwości',
        openText: 'Pokaż'
      },
      pre: {
        copy: 'Kopiuj kod do schowka'
      },
      prompt: {
        copy: 'Kopiuj prompt',
        openIn: 'Otwórz w {name}'
      }
    },
    sidebar: {
      close: 'Zamknij',
      toggle: 'Przełącz'
    },
    select: {
      clear: 'Wyczyść',
      filterPlaceholder: 'Szukaj…',
      loading: 'Ładowanie',
      more: '{count} more',
      noData: 'Brak danych',
      noMatch: 'Brak pasujących danych',
      results: 'Wyniki: {count}',
      selectAll: 'Zaznacz wszystko'
    },
    skeleton: {
      label: 'ładowanie'
    },
    slider: {
      max: 'Maksimum',
      min: 'Minimum',
      thumb: 'Suwak',
      value: 'Wartość {index} z {total}'
    },
    stepper: {
      announcement: 'Krok {step} z {total}',
      label: 'postęp'
    },
    table: {
      noData: 'Brak danych'
    },
    toast: {
      close: 'Zamknij'
    },
    toaster: {
      label: 'Powiadomienie',
      viewport: 'Powiadomienia ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Ładowanie',
      pending: 'Ładowanie'
    }
  }
})
