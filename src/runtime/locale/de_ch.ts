import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Schweizer Hochdeutsch',
  code: 'de-CH',
  messages: {
    alert: {
      close: 'Schliessen'
    },
    alertDialog: {
      cancel: 'Abbrechen',
      confirm: 'Weiter',
      pending: 'Wird geladen'
    },
    authForm: {
      hidePassword: 'Passwort verbergen',
      showPassword: 'Passwort anzeigen',
      submit: 'Weiter'
    },
    autocomplete: {
      clear: 'Leeren',
      loading: 'Wird geladen',
      noData: 'Keine Daten',
      noMatch: 'Nichts gefunden',
      results: '{count} Ergebnisse',
      trigger: 'Optionen anzeigen'
    },
    banner: {
      close: 'Schliessen'
    },
    breadcrumb: {
      label: 'Brotkrümelnavigation'
    },
    button: {
      pending: 'Wird geladen'
    },
    calendar: {
      label: 'Ereignisdatum',
      monthPicker: 'Monatsauswahl',
      nextMonth: 'Nächster Monat',
      nextYear: 'Nächstes Jahr',
      prevMonth: 'Vorheriger Monat',
      prevYear: 'Vorheriges Jahr',
      yearPicker: 'Jahresauswahl'
    },
    carousel: {
      dots: 'Folie zur Anzeige auswählen',
      next: 'Weiter',
      prev: 'Zurück',
      roledescription: 'Karussell',
      slide: 'Folie',
      slideLabel: '{slide} von {total}'
    },
    chatAttachment: {
      uploading: 'Wird hochgeladen',
      error: 'Hochladen fehlgeschlagen'
    },
    chatMessages: {
      autoScroll: 'Nach unten scrollen'
    },
    chatPrompt: {
      placeholder: 'Schreiben Sie hier Ihre Nachricht…',
      queue: 'Nachrichten in der Warteschlange',
      sendNow: 'Jetzt senden',
      edit: 'Bearbeiten',
      remove: 'Entfernen'
    },
    chatPromptSubmit: {
      label: 'Senden',
      reload: 'Erneut versuchen',
      stop: 'Generierung stoppen'
    },
    chatReasoning: {
      thinking: 'Denkt nach…',
      thought: 'Nachgedacht',
      thoughtFor: '{duration} nachgedacht'
    },
    checkboxGroup: {
      selectAll: 'Alle auswählen'
    },
    colorMode: {
      dark: 'Dunkel',
      light: 'Hell',
      switchToDark: 'Zum dunklen Modus wechseln',
      switchToLight: 'Zum hellen Modus wechseln',
      system: 'System'
    },
    command: {
      back: 'Zurück',
      close: 'Schliessen',
      filterPlaceholder: 'Geben Sie einen Befehl ein oder suchen Sie…',
      loading: 'Wird geladen',
      noData: 'Keine Daten',
      noMatch: 'Nichts gefunden',
      pending: 'Wird geladen',
      results: '{count} Ergebnisse'
    },
    contentSearch: {
      links: 'Links',
      search: 'Ergebnisse',
      theme: 'Design'
    },
    contentSearchButton: {
      label: 'Suchen…'
    },
    pageToc: {
      title: 'Auf dieser Seite'
    },
    dropdownMenu: {
      filterPlaceholder: 'Suchen…',
      noMatch: 'Nichts gefunden'
    },
    dashboardSearch: {
      theme: 'Design'
    },
    dashboardSearchButton: {
      label: 'Suchen…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Seitenleiste einklappen',
      expand: 'Seitenleiste erweitern'
    },
    dashboardSidebarToggle: {
      close: 'Seitenleiste schliessen',
      open: 'Seitenleiste öffnen'
    },
    drawer: {
      close: 'Schliessen',
      pending: 'Wird geladen',
      resize: 'Grösse ändern'
    },
    editorEmojiMenu: {
      label: 'Emojis'
    },
    editorMentionMenu: {
      label: 'Erwähnungen'
    },
    editorSuggestionMenu: {
      label: 'Vorschläge'
    },
    error: {
      clear: 'Zurück zur Startseite'
    },
    fileInput: {
      removeFile: '{filename} entfernen'
    },
    header: {
      close: 'Menü schliessen',
      open: 'Menü öffnen'
    },
    dateInput: {
      day: 'Tag',
      dayPeriod: 'AM/PM',
      empty: 'Leer',
      era: 'Epoche',
      hour: 'Stunde',
      minute: 'Minute',
      month: 'Monat',
      second: 'Sekunde',
      timeZoneName: 'Zeitzone',
      year: 'Jahr'
    },
    combobox: {
      clear: 'Leeren',
      create: '"{label}" erstellen',
      filterPlaceholder: 'Suchen…',
      loading: 'Wird geladen',
      noData: 'Keine Daten',
      noMatch: 'Nichts gefunden',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} Ergebnisse',
      selectAll: 'Alle auswählen',
      trigger: 'Optionen anzeigen'
    },
    input: {
      clear: 'Leeren'
    },
    numberInput: {
      decrement: 'Verringern',
      increment: 'Erhöhen',
      roledescription: 'Zahlenfeld'
    },
    rating: {
      rate: 'Mit {value} von {length} bewerten'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'Stunde',
      minute: 'Minute',
      second: 'Sekunde',
      timeZoneName: 'Zeitzone'
    },
    menu: {
      pending: 'Wird geladen'
    },
    listbox: {
      noData: 'Keine Daten'
    },
    dialog: {
      close: 'Schliessen',
      pending: 'Wird geladen'
    },
    pagination: {
      first: 'Erste Seite',
      label: 'Seitennavigation',
      last: 'Letzte Seite',
      next: 'Nächste Seite',
      page: 'Seite {page}',
      prev: 'Vorherige Seite'
    },
    otpInput: {
      input: 'PIN-Code, Zeichen {index} von {length}'
    },
    pricingTable: {
      caption: 'Preisplanvergleich'
    },
    prose: {
      codeCollapse: {
        closeText: 'einklappen',
        label: '{name} {text}',
        name: 'Code',
        openText: 'ausklappen'
      },
      collapsible: {
        closeText: 'ausblenden',
        label: '{name} {text}',
        name: 'Eigenschaften',
        openText: 'anzeigen'
      },
      pre: {
        copy: 'Code in die Zwischenablage kopieren'
      },
      prompt: {
        copy: 'Prompt kopieren',
        openIn: 'In {name} öffnen'
      }
    },
    sidebar: {
      close: 'Schliessen',
      toggle: 'Umschalten'
    },
    select: {
      clear: 'Leeren',
      filterPlaceholder: 'Suchen…',
      loading: 'Wird geladen',
      more: '{count} more',
      noData: 'Keine Daten',
      noMatch: 'Nichts gefunden',
      results: '{count} Ergebnisse',
      selectAll: 'Alle auswählen'
    },
    skeleton: {
      label: 'wird geladen'
    },
    slider: {
      max: 'Maximum',
      min: 'Minimum',
      thumb: 'Schieberegler',
      value: 'Wert {index} von {total}'
    },
    stepper: {
      announcement: 'Schritt {step} von {total}',
      label: 'Fortschritt'
    },
    table: {
      noData: 'Keine Daten'
    },
    toast: {
      close: 'Schliessen'
    },
    toaster: {
      label: 'Benachrichtigung',
      viewport: 'Benachrichtigungen ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Wird geladen',
      pending: 'Wird geladen'
    }
  }
})
