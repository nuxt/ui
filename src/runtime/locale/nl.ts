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
      hidePassword: 'Wachtwoord verbergen',
      showPassword: 'Wachtwoord tonen',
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
    breadcrumb: {
      label: 'kruimelpad'
    },
    button: {
      pending: 'Laden'
    },
    calendar: {
      label: 'Evenementdatum',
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
      light: 'Licht',
      switchToDark: 'Overschakelen naar donkere modus',
      switchToLight: 'Overschakelen naar lichte modus',
      system: 'Systeem'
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
    pageToc: {
      title: 'Op deze pagina'
    },
    dropdownMenu: {
      filterPlaceholder: 'Zoeken…',
      noMatch: 'Geen overeenkomende gegevens'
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
    dateInput: {
      day: 'dag',
      dayPeriod: 'AM/PM',
      empty: 'Leeg',
      era: 'tijdperk',
      hour: 'uur',
      minute: 'minuut',
      month: 'maand',
      second: 'seconde',
      timeZoneName: 'tijdzone',
      year: 'jaar'
    },
    combobox: {
      clear: 'Wissen',
      create: '"{label}" creëren',
      filterPlaceholder: 'Zoeken…',
      loading: 'Laden',
      noData: 'Geen gegevens',
      noMatch: 'Geen overeenkomende gegevens',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Beoordeel met {value} van {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'uur',
      minute: 'minuut',
      second: 'seconde',
      timeZoneName: 'tijdzone'
    },
    menu: {
      pending: 'Laden'
    },
    listbox: {
      noData: 'Geen gegevens'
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
    otpInput: {
      input: 'pincode, teken {index} van {length}'
    },
    pricingTable: {
      caption: 'Prijsplanvergelijking'
    },
    prose: {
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
      toggle: 'Schakelen'
    },
    select: {
      clear: 'Wissen',
      filterPlaceholder: 'Zoeken…',
      loading: 'Laden',
      more: '{count} more',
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
      label: 'Melding',
      viewport: 'Meldingen ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Laden',
      pending: 'Laden'
    }
  }
})
