import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Magyar',
  code: 'hu',
  messages: {
    alert: {
      close: 'Bezárás'
    },
    alertDialog: {
      cancel: 'Mégse',
      confirm: 'Folytatás',
      pending: 'Betöltés'
    },
    authForm: {
      hidePassword: 'Jelszó elrejtése',
      showPassword: 'Jelszó megjelenítése',
      submit: 'Folytatás'
    },
    autocomplete: {
      clear: 'Törlés',
      loading: 'Betöltés',
      noData: 'Nincs adat',
      noMatch: 'Nincs találat',
      results: '{count} találat',
      trigger: 'Lehetőségek megjelenítése'
    },
    banner: {
      close: 'Bezárás'
    },
    breadcrumb: {
      label: 'navigációs útvonal'
    },
    button: {
      pending: 'Betöltés'
    },
    calendar: {
      label: 'Esemény dátuma',
      monthPicker: 'Hónapválasztó',
      nextMonth: 'Következő hónap',
      nextYear: 'Következő év',
      prevMonth: 'Előző hónap',
      prevYear: 'Előző év',
      yearPicker: 'Évválasztó'
    },
    carousel: {
      dots: 'Válassza ki a megjelenítendő diát',
      next: 'Következő',
      prev: 'Előző',
      roledescription: 'körhinta',
      slide: 'dia',
      slideLabel: '{slide} / {total}'
    },
    chatAttachment: {
      uploading: 'Feltöltés',
      error: 'Sikertelen feltöltés'
    },
    chatMessages: {
      autoScroll: 'Görgetés az aljára'
    },
    chatPrompt: {
      placeholder: 'Írja be ide az üzenetét…',
      queue: 'Várakozó üzenetek',
      sendNow: 'Küldés most',
      edit: 'Szerkesztés',
      remove: 'Eltávolítás'
    },
    chatPromptSubmit: {
      label: 'Küldés',
      reload: 'Újrapróbálás',
      stop: 'Generálás leállítása'
    },
    chatReasoning: {
      thinking: 'Gondolkodik…',
      thought: 'Gondolkodott',
      thoughtFor: '{duration} gondolkodott'
    },
    checkboxGroup: {
      selectAll: 'Összes kijelölése'
    },
    colorMode: {
      dark: 'Sötét',
      light: 'Világos',
      switchToDark: 'Váltás sötét módra',
      switchToLight: 'Váltás világos módra',
      system: 'Rendszer'
    },
    command: {
      back: 'Vissza',
      close: 'Bezárás',
      filterPlaceholder: 'Írjon be egy parancsot vagy keressen…',
      loading: 'Betöltés',
      noData: 'Nincs adat',
      noMatch: 'Nincs találat',
      pending: 'Betöltés',
      results: '{count} találat'
    },
    contentSearch: {
      links: 'Linkek',
      search: 'Eredmények',
      theme: 'Téma'
    },
    contentSearchButton: {
      label: 'Keresés…'
    },
    pageToc: {
      title: 'Ezen az oldalon'
    },
    dropdownMenu: {
      filterPlaceholder: 'Keresés…',
      noMatch: 'Nincs találat'
    },
    dashboardSearch: {
      theme: 'Téma'
    },
    dashboardSearchButton: {
      label: 'Keresés…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Oldalsáv összecsukása',
      expand: 'Oldalsáv kinyitása'
    },
    dashboardSidebarToggle: {
      close: 'Oldalsáv bezárása',
      open: 'Oldalsáv megnyitása'
    },
    drawer: {
      close: 'Bezárás',
      pending: 'Betöltés',
      resize: 'Átméretezés'
    },
    editorEmojiMenu: {
      label: 'Emojik'
    },
    editorMentionMenu: {
      label: 'Említések'
    },
    editorSuggestionMenu: {
      label: 'Javaslatok'
    },
    error: {
      clear: 'Vissza a főoldalra'
    },
    fileInput: {
      removeFile: '{filename} eltávolítása'
    },
    header: {
      close: 'Menü bezárása',
      open: 'Menü megnyitása'
    },
    dateInput: {
      day: 'nap',
      dayPeriod: 'AM/PM',
      empty: 'Üres',
      era: 'korszak',
      hour: 'óra',
      minute: 'perc',
      month: 'hónap',
      second: 'másodperc',
      timeZoneName: 'időzóna',
      year: 'év'
    },
    combobox: {
      clear: 'Törlés',
      create: '"{label}" létrehozása',
      filterPlaceholder: 'Keresés…',
      loading: 'Betöltés',
      noData: 'Nincs adat',
      noMatch: 'Nincs találat',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} találat',
      selectAll: 'Összes kijelölése',
      trigger: 'Lehetőségek megjelenítése'
    },
    input: {
      clear: 'Törlés'
    },
    numberInput: {
      decrement: 'Csökkentés',
      increment: 'Növelés',
      roledescription: 'számmező'
    },
    rating: {
      rate: 'Értékelés: {value} / {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'óra',
      minute: 'perc',
      second: 'másodperc',
      timeZoneName: 'időzóna'
    },
    menu: {
      pending: 'Betöltés'
    },
    listbox: {
      noData: 'Nincs adat'
    },
    dialog: {
      close: 'Bezárás',
      pending: 'Betöltés'
    },
    pagination: {
      first: 'Első oldal',
      label: 'lapozás',
      last: 'Utolsó oldal',
      next: 'Következő oldal',
      page: '{page}. oldal',
      prev: 'Előző oldal'
    },
    otpInput: {
      input: 'PIN-kód, {index}. karakter (összesen {length})'
    },
    pricingTable: {
      caption: 'Árlista összehasonlítása'
    },
    prose: {
      codeCollapse: {
        closeText: 'összecsukása',
        label: '{name} {text}',
        name: 'Kód',
        openText: 'kibontása'
      },
      collapsible: {
        closeText: 'elrejtése',
        label: '{name} {text}',
        name: 'Tulajdonságok',
        openText: 'megjelenítése'
      },
      pre: {
        copy: 'Kód másolása a vágólapra'
      },
      prompt: {
        copy: 'Prompt másolása',
        openIn: 'Megnyitás: {name}'
      }
    },
    sidebar: {
      close: 'Bezárás',
      toggle: 'Váltás'
    },
    select: {
      clear: 'Törlés',
      filterPlaceholder: 'Keresés…',
      loading: 'Betöltés',
      more: '{count} more',
      noData: 'Nincs adat',
      noMatch: 'Nincs találat',
      results: '{count} találat',
      selectAll: 'Összes kijelölése'
    },
    skeleton: {
      label: 'betöltés'
    },
    slider: {
      max: 'Maximum',
      min: 'Minimum',
      thumb: 'Csúszka',
      value: '{index}. érték (összesen {total})'
    },
    stepper: {
      announcement: '{step}. lépés (összesen {total})',
      label: 'előrehaladás'
    },
    table: {
      noData: 'Nincs adat'
    },
    toast: {
      close: 'Bezárás'
    },
    toaster: {
      label: 'Értesítés',
      viewport: 'Értesítések ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Betöltés',
      pending: 'Betöltés'
    }
  }
})
