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
    blogPost: {
      link: 'Link do wpisu'
    },
    breadcrumb: {
      label: 'ścieżka nawigacji'
    },
    button: {
      pending: 'Ładowanie'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Link do wersji'
    },
    chart: {
      label: 'Wykres'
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
      label: 'Tryb kolorów',
      light: 'Jasny',
      switchToDark: 'Przełącz na tryb ciemny',
      switchToLight: 'Przełącz na tryb jasny',
      system: 'System'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Niebieski',
      brightness: 'Jaskrawość',
      chroma: 'Chroma',
      chromaLightness: 'Chroma i jasność',
      green: 'Zielony',
      hue: 'Odcień',
      lightness: 'Jasność',
      red: 'Czerwony',
      redGreen: 'Czerwony i zielony',
      saturation: 'Nasycenie',
      saturationBrightness: 'Nasycenie i jaskrawość',
      saturationLightness: 'Nasycenie i jasność'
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
    pageCard: {
      link: 'Link do karty'
    },
    pageFeature: {
      link: 'Link do funkcji'
    },
    pageToc: {
      title: 'Na tej stronie'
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
    editorDragHandle: {
      label: 'Przeciągnij, aby przenieść'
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
    datePicker: {
      clear: 'Wyczyść datę',
      trigger: 'Wybierz datę',
      triggerRange: 'Wybierz daty'
    },
    combobox: {
      clear: 'Wyczyść',
      create: 'Utwórz "{label}"',
      filterPlaceholder: 'Szukaj…',
      loading: 'Ładowanie',
      noData: 'Brak danych',
      noMatch: 'Brak pasujących danych',
      remove: 'Usuń {label}',
      removed: 'Usunięto: {label}',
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
      rate: 'Oceń na {value} z {length}',
      rated: 'Oceniono na {value} z {length}'
    },
    resizable: {
      resize: 'Zmień rozmiar'
    },
    menu: {
      pending: 'Ładowanie'
    },
    navigationMenu: {
      more: 'Więcej stron: {label}'
    },
    listbox: {
      noData: 'Brak danych'
    },
    localeSelect: {
      label: 'Język'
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
    passwordInput: {
      show: 'Pokaż hasło'
    },
    pricingTable: {
      caption: 'Porównanie planów cenowych',
      included: 'Zawarte',
      notIncluded: 'Niezawarte'
    },
    prose: {
      card: {
        link: 'Link do karty'
      },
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
      field: {
        required: 'wymagane'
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
      title: 'Nawigacja',
      toggle: 'Przełącz'
    },
    select: {
      clear: 'Wyczyść',
      filterPlaceholder: 'Szukaj…',
      loading: 'Ładowanie',
      more: 'Jeszcze {count}',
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
      region: 'Powiadomienia',
      viewport: 'Powiadomienia ({hotkey})'
    },
    tree: {
      collapsed: 'Zwinięte',
      expanded: 'Rozwinięte',
      loadFailed: 'Nie udało się wczytać: {label}.',
      loading: 'Ładowanie',
      pending: 'Ładowanie'
    },
    triggerMenu: {
      loading: 'Ładowanie',
      noMatch: 'Brak pasujących danych',
      pending: 'Ładowanie',
      results: 'Wyniki: {count}'
    }
  }
})
