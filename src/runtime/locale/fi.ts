import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Suomi',
  code: 'fi',
  messages: {
    alert: {
      close: 'Sulje'
    },
    alertDialog: {
      cancel: 'Peruuta',
      confirm: 'Jatka',
      pending: 'Ladataan'
    },
    authForm: {
      submit: 'Jatka'
    },
    autocomplete: {
      clear: 'Tyhjennä',
      loading: 'Ladataan',
      noData: 'Ei tietoja',
      noMatch: 'Ei vastaavia tietoja',
      results: '{count} tulosta',
      trigger: 'Näytä vaihtoehdot'
    },
    banner: {
      close: 'Sulje'
    },
    blogPost: {
      link: 'Julkaisun linkki'
    },
    breadcrumb: {
      label: 'murupolku'
    },
    button: {
      pending: 'Ladataan'
    },
    calendar: {
      monthPicker: 'Kuukausivalitsin',
      nextMonth: 'Seuraava kuukausi',
      nextYear: 'Seuraava vuosi',
      prevMonth: 'Edellinen kuukausi',
      prevYear: 'Edellinen vuosi',
      yearPicker: 'Vuosivalitsin'
    },
    carousel: {
      dots: 'Valitse näytettävä dia',
      next: 'Seuraava',
      prev: 'Edellinen',
      roledescription: 'karuselli',
      slide: 'dia',
      slideLabel: '{slide} / {total}'
    },
    changelogVersion: {
      link: 'Version linkki'
    },
    chart: {
      label: 'Kaavio'
    },
    chatAttachment: {
      uploading: 'Ladataan',
      error: 'Lataus epäonnistui'
    },
    chatMessages: {
      autoScroll: 'Vieritä alas'
    },
    chatPrompt: {
      placeholder: 'Kirjoita viestisi tähän…',
      queue: 'Jonossa olevat viestit',
      sendNow: 'Lähetä nyt',
      edit: 'Muokkaa',
      remove: 'Poista'
    },
    chatPromptSubmit: {
      label: 'Lähetä',
      reload: 'Yritä uudelleen',
      stop: 'Lopeta generointi'
    },
    chatReasoning: {
      thinking: 'Ajattelee…',
      thought: 'Ajatteli',
      thoughtFor: 'Ajatteli {duration}'
    },
    checkboxGroup: {
      selectAll: 'Valitse kaikki'
    },
    colorMode: {
      dark: 'Tumma',
      label: 'Väritila',
      light: 'Vaalea',
      switchToDark: 'Vaihda tummaan tilaan',
      switchToLight: 'Vaihda vaaleaan tilaan',
      system: 'Järjestelmä'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Sininen',
      brightness: 'Kirkkaus',
      chroma: 'Kroma',
      chromaLightness: 'Kroma ja vaaleus',
      green: 'Vihreä',
      hue: 'Sävy',
      lightness: 'Vaaleus',
      red: 'Punainen',
      redGreen: 'Punainen ja vihreä',
      saturation: 'Kylläisyys',
      saturationBrightness: 'Kylläisyys ja kirkkaus',
      saturationLightness: 'Kylläisyys ja vaaleus'
    },
    command: {
      back: 'Takaisin',
      close: 'Sulje',
      filterPlaceholder: 'Kirjoita komento tai hae…',
      loading: 'Ladataan',
      noData: 'Ei tietoja',
      noMatch: 'Ei vastaavia tietoja',
      pending: 'Ladataan',
      results: '{count} tulosta'
    },
    contentSearch: {
      links: 'Linkit',
      search: 'Tulokset',
      theme: 'Teema'
    },
    contentSearchButton: {
      label: 'Hae…'
    },
    pageCard: {
      link: 'Kortin linkki'
    },
    pageFeature: {
      link: 'Ominaisuuden linkki'
    },
    pageToc: {
      title: 'Tällä sivulla'
    },
    dashboardSearch: {
      theme: 'Teema'
    },
    dashboardSearchButton: {
      label: 'Hae…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Supista sivupalkki',
      expand: 'Laajenna sivupalkki'
    },
    dashboardSidebarToggle: {
      close: 'Sulje sivupalkki',
      open: 'Avaa sivupalkki'
    },
    drawer: {
      close: 'Sulje',
      pending: 'Ladataan',
      resize: 'Muuta kokoa'
    },
    editorDragHandle: {
      label: 'Siirrä vetämällä'
    },
    editorEmojiMenu: {
      label: 'Emojit'
    },
    editorMentionMenu: {
      label: 'Maininnat'
    },
    editorSuggestionMenu: {
      label: 'Ehdotukset'
    },
    error: {
      clear: 'Takaisin etusivulle'
    },
    fileInput: {
      removeFile: 'Poista {filename}'
    },
    header: {
      close: 'Sulje valikko',
      open: 'Avaa valikko'
    },
    datePicker: {
      clear: 'Tyhjennä päivämäärä',
      trigger: 'Valitse päivämäärä',
      triggerRange: 'Valitse päivämäärät'
    },
    combobox: {
      clear: 'Tyhjennä',
      create: 'Luo "{label}"',
      filterPlaceholder: 'Hae…',
      loading: 'Ladataan',
      noData: 'Ei tietoja',
      noMatch: 'Ei vastaavia tietoja',
      remove: 'Poista {label}',
      removed: '{label} poistettu',
      results: '{count} tulosta',
      selectAll: 'Valitse kaikki',
      trigger: 'Näytä vaihtoehdot'
    },
    input: {
      clear: 'Tyhjennä'
    },
    numberInput: {
      decrement: 'Vähennä',
      increment: 'Kasvata',
      roledescription: 'numerokenttä'
    },
    rating: {
      rate: 'Anna arvosana {value}/{length}',
      rated: 'Arvosana {value}/{length}'
    },
    resizable: {
      resize: 'Muuta kokoa'
    },
    menu: {
      pending: 'Ladataan'
    },
    navigationMenu: {
      more: 'Lisää sivuja: {label}'
    },
    listbox: {
      noData: 'Ei tietoja'
    },
    localeSelect: {
      label: 'Kieli'
    },
    dialog: {
      close: 'Sulje',
      pending: 'Ladataan'
    },
    pagination: {
      first: 'Ensimmäinen sivu',
      label: 'sivutus',
      last: 'Viimeinen sivu',
      next: 'Seuraava sivu',
      page: 'Sivu {page}',
      prev: 'Edellinen sivu'
    },
    passwordInput: {
      show: 'Näytä salasana'
    },
    pricingTable: {
      caption: 'Hinnoittelupakettien vertailu',
      included: 'Sisältyy',
      notIncluded: 'Ei sisälly'
    },
    prose: {
      card: {
        link: 'Kortin linkki'
      },
      codeCollapse: {
        closeText: 'Supista',
        label: '{text} {name}',
        name: 'koodi',
        openText: 'Laajenna'
      },
      collapsible: {
        closeText: 'Piilota',
        label: '{text} {name}',
        name: 'ominaisuudet',
        openText: 'Näytä'
      },
      field: {
        required: 'pakollinen'
      },
      pre: {
        copy: 'Kopioi koodi leikepöydälle'
      },
      prompt: {
        copy: 'Kopioi kehote',
        openIn: 'Avaa sovelluksessa {name}'
      }
    },
    sidebar: {
      close: 'Sulje',
      title: 'Navigointi',
      toggle: 'Vaihda'
    },
    select: {
      clear: 'Tyhjennä',
      filterPlaceholder: 'Hae…',
      loading: 'Ladataan',
      more: '{count} lisää',
      noData: 'Ei tietoja',
      noMatch: 'Ei vastaavia tietoja',
      results: '{count} tulosta',
      selectAll: 'Valitse kaikki'
    },
    skeleton: {
      label: 'ladataan'
    },
    slider: {
      max: 'Maksimi',
      min: 'Minimi',
      thumb: 'Liukusäädin',
      value: 'Arvo {index}/{total}'
    },
    stepper: {
      announcement: 'Vaihe {step}/{total}',
      label: 'edistyminen'
    },
    table: {
      noData: 'Ei tietoja'
    },
    toast: {
      close: 'Sulje'
    },
    toaster: {
      region: 'Ilmoitukset',
      viewport: 'Ilmoitukset ({hotkey})'
    },
    tree: {
      collapsed: 'Supistettu',
      expanded: 'Laajennettu',
      loadFailed: 'Kohteen {label} lataus epäonnistui.',
      loading: 'Ladataan',
      pending: 'Ladataan'
    },
    triggerMenu: {
      loading: 'Ladataan',
      noMatch: 'Ei vastaavia tietoja',
      pending: 'Ladataan',
      results: '{count} tulosta'
    }
  }
})
