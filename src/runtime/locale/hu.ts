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
    blogPost: {
      link: 'Bejegyzés hivatkozása'
    },
    breadcrumb: {
      label: 'navigációs útvonal'
    },
    button: {
      pending: 'Betöltés'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Verzió hivatkozása'
    },
    chart: {
      label: 'Diagram'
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
      label: 'Színmód',
      light: 'Világos',
      switchToDark: 'Váltás sötét módra',
      switchToLight: 'Váltás világos módra',
      system: 'Rendszer'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Kék',
      brightness: 'Fényerő',
      chroma: 'Króma',
      chromaLightness: 'Króma és világosság',
      green: 'Zöld',
      hue: 'Színárnyalat',
      lightness: 'Világosság',
      red: 'Vörös',
      redGreen: 'Vörös és zöld',
      saturation: 'Telítettség',
      saturationBrightness: 'Telítettség és fényerő',
      saturationLightness: 'Telítettség és világosság'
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
    pageCard: {
      link: 'Kártya hivatkozása'
    },
    pageFeature: {
      link: 'Funkció hivatkozása'
    },
    pageToc: {
      title: 'Ezen az oldalon'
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
    editorDragHandle: {
      label: 'Húzza az áthelyezéshez'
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
    datePicker: {
      clear: 'Dátum törlése',
      trigger: 'Dátum kiválasztása',
      triggerRange: 'Dátumok kiválasztása'
    },
    combobox: {
      clear: 'Törlés',
      create: '"{label}" létrehozása',
      filterPlaceholder: 'Keresés…',
      loading: 'Betöltés',
      noData: 'Nincs adat',
      noMatch: 'Nincs találat',
      remove: '{label} eltávolítása',
      removed: '{label} eltávolítva',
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
      rate: 'Értékelés: {value} / {length}',
      rated: 'Értékelve: {value} / {length}'
    },
    resizable: {
      resize: 'Átméretezés'
    },
    menu: {
      pending: 'Betöltés'
    },
    navigationMenu: {
      more: 'További oldalak: {label}'
    },
    listbox: {
      noData: 'Nincs adat'
    },
    localeSelect: {
      label: 'Nyelv'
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
    passwordInput: {
      show: 'Jelszó megjelenítése'
    },
    pricingTable: {
      caption: 'Árlista összehasonlítása',
      included: 'Benne van',
      notIncluded: 'Nincs benne'
    },
    prose: {
      card: {
        link: 'Kártya hivatkozása'
      },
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
      field: {
        required: 'kötelező'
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
      title: 'Navigáció',
      toggle: 'Váltás'
    },
    select: {
      clear: 'Törlés',
      filterPlaceholder: 'Keresés…',
      loading: 'Betöltés',
      more: '{count} további',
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
      region: 'Értesítések',
      viewport: 'Értesítések ({hotkey})'
    },
    tree: {
      collapsed: 'Összecsukva',
      expanded: 'Kibontva',
      loadFailed: 'Nem sikerült betölteni: {label}.',
      loading: 'Betöltés',
      pending: 'Betöltés'
    },
    triggerMenu: {
      loading: 'Betöltés',
      noMatch: 'Nincs találat',
      pending: 'Betöltés',
      results: '{count} találat'
    }
  }
})
