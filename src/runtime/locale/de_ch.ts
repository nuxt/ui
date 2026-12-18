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
    blogPost: {
      link: 'Link zum Beitrag'
    },
    breadcrumb: {
      label: 'Brotkrümelnavigation'
    },
    button: {
      pending: 'Wird geladen'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Link zur Version'
    },
    chart: {
      label: 'Diagramm'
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
      label: 'Farbmodus',
      light: 'Hell',
      switchToDark: 'Zum dunklen Modus wechseln',
      switchToLight: 'Zum hellen Modus wechseln',
      system: 'System'
    },
    colorPicker: {
      alpha: 'Alpha',
      blue: 'Blau',
      brightness: 'Hellwert',
      chroma: 'Chroma',
      chromaLightness: 'Chroma und Helligkeit',
      green: 'Grün',
      hue: 'Farbton',
      lightness: 'Helligkeit',
      red: 'Rot',
      redGreen: 'Rot und Grün',
      saturation: 'Sättigung',
      saturationBrightness: 'Sättigung und Hellwert',
      saturationLightness: 'Sättigung und Helligkeit'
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
    pageCard: {
      link: 'Link zur Karte'
    },
    pageFeature: {
      link: 'Link zur Funktion'
    },
    pageToc: {
      title: 'Auf dieser Seite'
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
    editorDragHandle: {
      label: 'Zum Verschieben ziehen'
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
    datePicker: {
      clear: 'Datum leeren',
      trigger: 'Datum auswählen',
      triggerRange: 'Zeitraum auswählen'
    },
    combobox: {
      clear: 'Leeren',
      create: '"{label}" erstellen',
      filterPlaceholder: 'Suchen…',
      loading: 'Wird geladen',
      noData: 'Keine Daten',
      noMatch: 'Nichts gefunden',
      remove: '{label} entfernen',
      removed: '{label} entfernt',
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
      rate: 'Mit {value} von {length} bewerten',
      rated: 'Mit {value} von {length} bewertet'
    },
    resizable: {
      resize: 'Grösse ändern'
    },
    menu: {
      pending: 'Wird geladen'
    },
    navigationMenu: {
      more: 'Weitere Seiten zu {label}'
    },
    listbox: {
      noData: 'Keine Daten'
    },
    localeSelect: {
      label: 'Sprache'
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
    passwordInput: {
      show: 'Passwort anzeigen'
    },
    pricingTable: {
      caption: 'Preisplanvergleich',
      included: 'Enthalten',
      notIncluded: 'Nicht enthalten'
    },
    prose: {
      card: {
        link: 'Link zur Karte'
      },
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
      field: {
        required: 'erforderlich'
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
      title: 'Navigation',
      toggle: 'Umschalten'
    },
    select: {
      clear: 'Leeren',
      filterPlaceholder: 'Suchen…',
      loading: 'Wird geladen',
      more: '{count} weitere',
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
      region: 'Benachrichtigungen',
      viewport: 'Benachrichtigungen ({hotkey})'
    },
    tree: {
      collapsed: 'Eingeklappt',
      expanded: 'Ausgeklappt',
      loadFailed: '{label} konnte nicht geladen werden.',
      loading: 'Wird geladen',
      pending: 'Wird geladen'
    },
    triggerMenu: {
      loading: 'Wird geladen',
      noMatch: 'Nichts gefunden',
      pending: 'Wird geladen',
      results: '{count} Ergebnisse'
    }
  }
})
