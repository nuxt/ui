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
      hidePassword: 'Piilota salasana',
      showPassword: 'Näytä salasana',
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
    breadcrumb: {
      label: 'murupolku'
    },
    button: {
      pending: 'Ladataan'
    },
    calendar: {
      label: 'Tapahtuman päivämäärä',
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
      light: 'Vaalea',
      switchToDark: 'Vaihda tummaan tilaan',
      switchToLight: 'Vaihda vaaleaan tilaan',
      system: 'Järjestelmä'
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
    pageToc: {
      title: 'Tällä sivulla'
    },
    dropdownMenu: {
      filterPlaceholder: 'Hae…',
      noMatch: 'Ei vastaavia tietoja'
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
    dateInput: {
      day: 'päivä',
      dayPeriod: 'AM/PM',
      empty: 'Tyhjä',
      era: 'aikakausi',
      hour: 'tunti',
      minute: 'minuutti',
      month: 'kuukausi',
      second: 'sekunti',
      timeZoneName: 'aikavyöhyke',
      year: 'vuosi'
    },
    combobox: {
      clear: 'Tyhjennä',
      create: 'Luo "{label}"',
      filterPlaceholder: 'Hae…',
      loading: 'Ladataan',
      noData: 'Ei tietoja',
      noMatch: 'Ei vastaavia tietoja',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Anna arvosana {value}/{length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'tunti',
      minute: 'minuutti',
      second: 'sekunti',
      timeZoneName: 'aikavyöhyke'
    },
    menu: {
      pending: 'Ladataan'
    },
    listbox: {
      noData: 'Ei tietoja'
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
    otpInput: {
      input: 'PIN-koodi, merkki {index}/{length}'
    },
    pricingTable: {
      caption: 'Hinnoittelupakettien vertailu'
    },
    prose: {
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
      toggle: 'Vaihda'
    },
    select: {
      clear: 'Tyhjennä',
      filterPlaceholder: 'Hae…',
      loading: 'Ladataan',
      more: '{count} more',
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
      label: 'Ilmoitus',
      viewport: 'Ilmoitukset ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Ladataan',
      pending: 'Ladataan'
    }
  }
})
