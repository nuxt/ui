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
    blogPost: {
      link: 'Länk till inlägg'
    },
    breadcrumb: {
      label: 'brödsmulor'
    },
    button: {
      pending: 'Laddar'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Länk till version'
    },
    chart: {
      label: 'Diagram'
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
      label: 'Färgläge',
      light: 'Ljust',
      switchToDark: 'Byt till mörkt läge',
      switchToLight: 'Byt till ljust läge',
      system: 'System'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Blå',
      brightness: 'Ljusstyrka',
      chroma: 'Kroma',
      chromaLightness: 'Kroma och ljushet',
      green: 'Grön',
      hue: 'Nyans',
      lightness: 'Ljushet',
      red: 'Röd',
      redGreen: 'Röd och grön',
      saturation: 'Mättnad',
      saturationBrightness: 'Mättnad och ljusstyrka',
      saturationLightness: 'Mättnad och ljushet'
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
    pageCard: {
      link: 'Länk till kort'
    },
    pageFeature: {
      link: 'Länk till funktion'
    },
    pageToc: {
      title: 'På denna sida'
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
    editorDragHandle: {
      label: 'Dra för att flytta'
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
    datePicker: {
      clear: 'Rensa datum',
      trigger: 'Välj datum',
      triggerRange: 'Välj datumintervall'
    },
    combobox: {
      clear: 'Rensa',
      create: 'Skapa "{label}"',
      filterPlaceholder: 'Sök…',
      loading: 'Laddar',
      noData: 'Inga data',
      noMatch: 'Inga matchande data',
      remove: 'Ta bort {label}',
      removed: '{label} borttagen',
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
      rate: 'Betygsätt {value} av {length}',
      rated: 'Betygsatt {value} av {length}'
    },
    resizable: {
      resize: 'Ändra storlek'
    },
    menu: {
      pending: 'Laddar'
    },
    navigationMenu: {
      more: 'Fler sidor under {label}'
    },
    listbox: {
      noData: 'Inga data'
    },
    localeSelect: {
      label: 'Språk'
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
    passwordInput: {
      show: 'Visa lösenord'
    },
    pricingTable: {
      caption: 'Jämförelse av prisplaner',
      included: 'Ingår',
      notIncluded: 'Ingår inte'
    },
    prose: {
      card: {
        link: 'Länk till kort'
      },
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
      field: {
        required: 'obligatorisk'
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
      title: 'Navigering',
      toggle: 'Växla'
    },
    select: {
      clear: 'Rensa',
      filterPlaceholder: 'Sök…',
      loading: 'Laddar',
      more: '{count} till',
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
      region: 'Aviseringar',
      viewport: 'Aviseringar ({hotkey})'
    },
    tree: {
      collapsed: 'Minimerad',
      expanded: 'Expanderad',
      loadFailed: 'Det gick inte att läsa in {label}.',
      loading: 'Laddar',
      pending: 'Laddar'
    },
    triggerMenu: {
      loading: 'Laddar',
      noMatch: 'Inga matchande data',
      pending: 'Laddar',
      results: '{count} resultat'
    }
  }
})
