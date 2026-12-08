import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Svenska',
  code: 'sv',
  messages: {
    alert: {
      close: 'Stäng'
    },
    alertDialog: {
      cancel: 'Avbryt',
      confirm: 'Fortsätt',
      pending: 'Laddar'
    },
    authForm: {
      hidePassword: 'Dölj lösenord',
      showPassword: 'Visa lösenord',
      submit: 'Fortsätt'
    },
    autocomplete: {
      clear: 'Rensa',
      loading: 'Laddar',
      noData: 'Inga data',
      noMatch: 'Inga matchande data',
      results: '{count} resultat',
      trigger: 'Visa alternativ'
    },
    banner: {
      close: 'Stäng'
    },
    breadcrumb: {
      label: 'brödsmulor'
    },
    button: {
      pending: 'Laddar'
    },
    calendar: {
      label: 'Händelsedatum',
      monthPicker: 'Månadsväljare',
      nextMonth: 'Nästa månad',
      nextYear: 'Nästa år',
      prevMonth: 'Föregående månad',
      prevYear: 'Föregående år',
      yearPicker: 'Årsväljare'
    },
    carousel: {
      dots: 'Välj bild att visa',
      next: 'Nästa',
      prev: 'Föregående',
      roledescription: 'karusell',
      slide: 'bild',
      slideLabel: '{slide} av {total}'
    },
    chatAttachment: {
      uploading: 'Laddar upp',
      error: 'Uppladdningen misslyckades'
    },
    chatMessages: {
      autoScroll: 'Scrolla längst ned'
    },
    chatPrompt: {
      placeholder: 'Skriv ditt meddelande här…',
      queue: 'Meddelanden i kö',
      sendNow: 'Skicka nu',
      edit: 'Redigera',
      remove: 'Ta bort'
    },
    chatPromptSubmit: {
      label: 'Skicka',
      reload: 'Försök igen',
      stop: 'Stoppa generering'
    },
    chatReasoning: {
      thinking: 'Tänker…',
      thought: 'Tänkte',
      thoughtFor: 'Tänkte i {duration}'
    },
    checkboxGroup: {
      selectAll: 'Markera alla'
    },
    colorMode: {
      dark: 'Mörkt',
      light: 'Ljust',
      switchToDark: 'Byt till mörkt läge',
      switchToLight: 'Byt till ljust läge',
      system: 'System'
    },
    command: {
      back: 'Tillbaka',
      close: 'Stäng',
      filterPlaceholder: 'Skriv ett kommando eller sök…',
      loading: 'Laddar',
      noData: 'Inga data',
      noMatch: 'Inga matchande data',
      pending: 'Laddar',
      results: '{count} resultat'
    },
    contentSearch: {
      links: 'Länkar',
      search: 'Resultat',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Sök…'
    },
    pageToc: {
      title: 'På denna sida'
    },
    dropdownMenu: {
      filterPlaceholder: 'Sök…',
      noMatch: 'Inga matchande data'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Sök…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Minimera sidofältet',
      expand: 'Expandera sidofältet'
    },
    dashboardSidebarToggle: {
      close: 'Stäng sidofältet',
      open: 'Öppna sidofältet'
    },
    drawer: {
      close: 'Stäng',
      pending: 'Laddar',
      resize: 'Ändra storlek'
    },
    editorEmojiMenu: {
      label: 'Emojier'
    },
    editorMentionMenu: {
      label: 'Omnämnanden'
    },
    editorSuggestionMenu: {
      label: 'Förslag'
    },
    error: {
      clear: 'Tillbaka till startsidan'
    },
    fileInput: {
      removeFile: 'Ta bort {filename}'
    },
    header: {
      close: 'Stäng menyn',
      open: 'Öppna menyn'
    },
    dateInput: {
      day: 'dag',
      dayPeriod: 'fm/em',
      empty: 'Tom',
      era: 'era',
      hour: 'timme',
      minute: 'minut',
      month: 'månad',
      second: 'sekund',
      timeZoneName: 'tidszon',
      year: 'år'
    },
    combobox: {
      clear: 'Rensa',
      create: 'Skapa "{label}"',
      filterPlaceholder: 'Sök…',
      loading: 'Laddar',
      noData: 'Inga data',
      noMatch: 'Inga matchande data',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} resultat',
      selectAll: 'Markera alla',
      trigger: 'Visa alternativ'
    },
    input: {
      clear: 'Rensa'
    },
    numberInput: {
      decrement: 'Minska',
      increment: 'Öka',
      roledescription: 'sifferfält'
    },
    rating: {
      rate: 'Betygsätt {value} av {length}'
    },
    timeInput: {
      dayPeriod: 'fm/em',
      hour: 'timme',
      minute: 'minut',
      second: 'sekund',
      timeZoneName: 'tidszon'
    },
    menu: {
      pending: 'Laddar'
    },
    listbox: {
      noData: 'Inga data'
    },
    dialog: {
      close: 'Stäng',
      pending: 'Laddar'
    },
    pagination: {
      first: 'Första sidan',
      label: 'sidnavigering',
      last: 'Sista sidan',
      next: 'Nästa sida',
      page: 'Sida {page}',
      prev: 'Föregående sida'
    },
    otpInput: {
      input: 'PIN-kod, tecken {index} av {length}'
    },
    pricingTable: {
      caption: 'Jämförelse av prisplaner'
    },
    prose: {
      codeCollapse: {
        closeText: 'Minimera',
        label: '{text} {name}',
        name: 'kod',
        openText: 'Expandera'
      },
      collapsible: {
        closeText: 'Dölj',
        label: '{text} {name}',
        name: 'egenskaper',
        openText: 'Visa'
      },
      pre: {
        copy: 'Kopiera kod till urklipp'
      },
      prompt: {
        copy: 'Kopiera prompt',
        openIn: 'Öppna i {name}'
      }
    },
    sidebar: {
      close: 'Stäng',
      toggle: 'Växla'
    },
    select: {
      clear: 'Rensa',
      filterPlaceholder: 'Sök…',
      loading: 'Laddar',
      more: '{count} more',
      noData: 'Inga data',
      noMatch: 'Inga matchande data',
      results: '{count} resultat',
      selectAll: 'Markera alla'
    },
    skeleton: {
      label: 'laddar'
    },
    slider: {
      max: 'Maximum',
      min: 'Minimum',
      thumb: 'Reglage',
      value: 'Värde {index} av {total}'
    },
    stepper: {
      announcement: 'Steg {step} av {total}',
      label: 'förlopp'
    },
    table: {
      noData: 'Inga data'
    },
    toast: {
      close: 'Stäng'
    },
    toaster: {
      label: 'Avisering',
      viewport: 'Aviseringar ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Laddar',
      pending: 'Laddar'
    }
  }
})
