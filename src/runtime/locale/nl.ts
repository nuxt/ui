import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Nederlands',
  code: 'nl',
  messages: {
    alert: {
      close: 'Sluiten'
    },
    alertDialog: {
      cancel: 'Annuleren',
      confirm: 'Doorgaan',
      pending: 'Laden'
    },
    authForm: {
      submit: 'Doorgaan'
    },
    autocomplete: {
      clear: 'Wissen',
      loading: 'Laden',
      noData: 'Geen gegevens',
      noMatch: 'Geen overeenkomende gegevens',
      results: '{count} resultaten',
      trigger: 'Opties tonen'
    },
    banner: {
      close: 'Sluiten'
    },
    blogPost: {
      link: 'Link naar bericht'
    },
    breadcrumb: {
      label: 'kruimelpad'
    },
    button: {
      pending: 'Laden'
    },
    calendar: {
      monthPicker: 'Maandkiezer',
      nextMonth: 'Volgende maand',
      nextYear: 'Volgend jaar',
      prevMonth: 'Vorige maand',
      prevYear: 'Vorig jaar',
      yearPicker: 'Jaarkiezer'
    },
    carousel: {
      dots: 'Kies dia om weer te geven',
      next: 'Volgende',
      prev: 'Vorige',
      roledescription: 'carrousel',
      slide: 'dia',
      slideLabel: '{slide} van {total}'
    },
    changelogVersion: {
      link: 'Link naar versie'
    },
    chart: {
      label: 'Grafiek'
    },
    chatAttachment: {
      uploading: 'Uploaden',
      error: 'Uploaden mislukt'
    },
    chatMessages: {
      autoScroll: 'Naar beneden scrollen'
    },
    chatPrompt: {
      placeholder: 'Schrijf hier je bericht…',
      queue: 'Berichten in de wachtrij',
      sendNow: 'Nu verzenden',
      edit: 'Bewerken',
      remove: 'Verwijderen'
    },
    chatPromptSubmit: {
      label: 'Versturen',
      reload: 'Opnieuw proberen',
      stop: 'Genereren stoppen'
    },
    chatReasoning: {
      thinking: 'Aan het denken…',
      thought: 'Nagedacht',
      thoughtFor: '{duration} nagedacht'
    },
    checkboxGroup: {
      selectAll: 'Alles selecteren'
    },
    colorMode: {
      dark: 'Donker',
      label: 'Kleurmodus',
      light: 'Licht',
      switchToDark: 'Overschakelen naar donkere modus',
      switchToLight: 'Overschakelen naar lichte modus',
      system: 'Systeem'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Blauw',
      brightness: 'Helderheid',
      chroma: 'Chroma',
      chromaLightness: 'Chroma en lichtheid',
      green: 'Groen',
      hue: 'Tint',
      lightness: 'Lichtheid',
      red: 'Rood',
      redGreen: 'Rood en groen',
      saturation: 'Verzadiging',
      saturationBrightness: 'Verzadiging en helderheid',
      saturationLightness: 'Verzadiging en lichtheid'
    },
    command: {
      back: 'Terug',
      close: 'Sluiten',
      filterPlaceholder: 'Typ een commando of zoek…',
      loading: 'Laden',
      noData: 'Geen gegevens',
      noMatch: 'Geen overeenkomende gegevens',
      pending: 'Laden',
      results: '{count} resultaten'
    },
    contentSearch: {
      links: 'Links',
      search: 'Resultaten',
      theme: 'Thema'
    },
    contentSearchButton: {
      label: 'Zoeken…'
    },
    pageCard: {
      link: 'Link naar kaart'
    },
    pageFeature: {
      link: 'Link naar functie'
    },
    pageToc: {
      title: 'Op deze pagina'
    },
    dashboardSearch: {
      theme: 'Thema'
    },
    dashboardSearchButton: {
      label: 'Zoeken…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Zijbalk invouwen',
      expand: 'Zijbalk uitvouwen'
    },
    dashboardSidebarToggle: {
      close: 'Zijbalk sluiten',
      open: 'Zijbalk openen'
    },
    drawer: {
      close: 'Sluiten',
      pending: 'Laden',
      resize: 'Formaat wijzigen'
    },
    editorDragHandle: {
      label: 'Sleep om te verplaatsen'
    },
    editorEmojiMenu: {
      label: 'Emoji\'s'
    },
    editorMentionMenu: {
      label: 'Vermeldingen'
    },
    editorSuggestionMenu: {
      label: 'Suggesties'
    },
    error: {
      clear: 'Terug naar home'
    },
    fileInput: {
      removeFile: '{filename} verwijderen'
    },
    header: {
      close: 'Menu sluiten',
      open: 'Menu openen'
    },
    datePicker: {
      clear: 'Datum wissen',
      trigger: 'Datum kiezen',
      triggerRange: 'Datums kiezen'
    },
    combobox: {
      clear: 'Wissen',
      create: '"{label}" creëren',
      filterPlaceholder: 'Zoeken…',
      loading: 'Laden',
      noData: 'Geen gegevens',
      noMatch: 'Geen overeenkomende gegevens',
      remove: '{label} verwijderen',
      removed: '{label} verwijderd',
      results: '{count} resultaten',
      selectAll: 'Alles selecteren',
      trigger: 'Opties tonen'
    },
    input: {
      clear: 'Wissen'
    },
    numberInput: {
      decrement: 'Verlagen',
      increment: 'Verhogen',
      roledescription: 'getalveld'
    },
    rating: {
      rate: 'Beoordeel met {value} van {length}',
      rated: 'Beoordeeld met {value} van {length}'
    },
    resizable: {
      resize: 'Formaat wijzigen'
    },
    menu: {
      pending: 'Laden'
    },
    navigationMenu: {
      more: 'Meer pagina\'s over {label}'
    },
    listbox: {
      noData: 'Geen gegevens'
    },
    localeSelect: {
      label: 'Taal'
    },
    dialog: {
      close: 'Sluiten',
      pending: 'Laden'
    },
    pagination: {
      first: 'Eerste pagina',
      label: 'paginering',
      last: 'Laatste pagina',
      next: 'Volgende pagina',
      page: 'Pagina {page}',
      prev: 'Vorige pagina'
    },
    passwordInput: {
      show: 'Wachtwoord tonen'
    },
    pricingTable: {
      caption: 'Prijsplanvergelijking',
      included: 'Inbegrepen',
      notIncluded: 'Niet inbegrepen'
    },
    prose: {
      card: {
        link: 'Link naar kaart'
      },
      codeCollapse: {
        closeText: 'invouwen',
        label: '{name} {text}',
        name: 'Code',
        openText: 'uitvouwen'
      },
      collapsible: {
        closeText: 'verbergen',
        label: '{name} {text}',
        name: 'Eigenschappen',
        openText: 'tonen'
      },
      field: {
        required: 'verplicht'
      },
      pre: {
        copy: 'Code naar klembord kopiëren'
      },
      prompt: {
        copy: 'Prompt kopiëren',
        openIn: 'Openen in {name}'
      }
    },
    sidebar: {
      close: 'Sluiten',
      title: 'Navigatie',
      toggle: 'Schakelen'
    },
    select: {
      clear: 'Wissen',
      filterPlaceholder: 'Zoeken…',
      loading: 'Laden',
      more: 'nog {count}',
      noData: 'Geen gegevens',
      noMatch: 'Geen overeenkomende gegevens',
      results: '{count} resultaten',
      selectAll: 'Alles selecteren'
    },
    skeleton: {
      label: 'laden'
    },
    slider: {
      max: 'Maximum',
      min: 'Minimum',
      thumb: 'Schuifregelaar',
      value: 'Waarde {index} van {total}'
    },
    stepper: {
      announcement: 'Stap {step} van {total}',
      label: 'voortgang'
    },
    table: {
      noData: 'Geen gegevens'
    },
    toast: {
      close: 'Sluiten'
    },
    toaster: {
      region: 'Meldingen',
      viewport: 'Meldingen ({hotkey})'
    },
    tree: {
      collapsed: 'Ingevouwen',
      expanded: 'Uitgevouwen',
      loadFailed: '{label} kon niet worden geladen.',
      loading: 'Laden',
      pending: 'Laden'
    },
    triggerMenu: {
      loading: 'Laden',
      noMatch: 'Geen overeenkomende gegevens',
      pending: 'Laden',
      results: '{count} resultaten'
    }
  }
})
