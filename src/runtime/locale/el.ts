import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Ελληνικά',
  code: 'el',
  messages: {
    alert: {
      close: 'Κλείσιμο'
    },
    alertDialog: {
      cancel: 'Ακύρωση',
      confirm: 'Συνέχεια',
      pending: 'Φόρτωση'
    },
    authForm: {
      submit: 'Συνέχεια'
    },
    autocomplete: {
      clear: 'Εκκαθάριση',
      loading: 'Φόρτωση',
      noData: 'Δεν υπάρχουν δεδομένα',
      noMatch: 'Δεν βρέθηκαν δεδομένα',
      results: '{count} αποτελέσματα',
      trigger: 'Εμφάνιση επιλογών'
    },
    banner: {
      close: 'Κλείσιμο'
    },
    blogPost: {
      link: 'Σύνδεσμος ανάρτησης'
    },
    breadcrumb: {
      label: 'διαδρομή πλοήγησης'
    },
    button: {
      pending: 'Φόρτωση'
    },
    calendar: {
      monthPicker: 'Επιλογέας μήνα',
      nextMonth: 'Επόμενος μήνας',
      nextYear: 'Επόμενο έτος',
      prevMonth: 'Προηγούμενος μήνας',
      prevYear: 'Προηγούμενο έτος',
      yearPicker: 'Επιλογέας έτους'
    },
    carousel: {
      dots: 'Επιλέξτε διαφάνεια για εμφάνιση',
      next: 'Επόμενο',
      prev: 'Προηγούμενο',
      roledescription: 'καρουζέλ',
      slide: 'διαφάνεια',
      slideLabel: '{slide} από {total}'
    },
    changelogVersion: {
      link: 'Σύνδεσμος έκδοσης'
    },
    chart: {
      label: 'Γράφημα'
    },
    chatAttachment: {
      uploading: 'Μεταφόρτωση',
      error: 'Η μεταφόρτωση απέτυχε'
    },
    chatMessages: {
      autoScroll: 'Κύλιση προς τα κάτω'
    },
    chatPrompt: {
      placeholder: 'Εδώ γράψτε το μήνυμά σας…',
      queue: 'Μηνύματα σε αναμονή',
      sendNow: 'Αποστολή τώρα',
      edit: 'Επεξεργασία',
      remove: 'Αφαίρεση'
    },
    chatPromptSubmit: {
      label: 'Αποστολή',
      reload: 'Επανάληψη',
      stop: 'Διακοπή δημιουργίας'
    },
    chatReasoning: {
      thinking: 'Σκέφτεται…',
      thought: 'Σκέφτηκε',
      thoughtFor: 'Σκέφτηκε για {duration}'
    },
    checkboxGroup: {
      selectAll: 'Επιλογή όλων'
    },
    colorMode: {
      dark: 'Σκοτεινό',
      label: 'Λειτουργία χρωμάτων',
      light: 'Φωτεινό',
      switchToDark: 'Αλλαγή σε σκοτεινή λειτουργία',
      switchToLight: 'Αλλαγή σε φωτεινή λειτουργία',
      system: 'Σύστημα'
    },
    colorPicker: {
      alpha: 'Άλφα',
      blue: 'Μπλε',
      brightness: 'Λαμπρότητα',
      chroma: 'Χρώμα',
      chromaLightness: 'Χρώμα και φωτεινότητα',
      green: 'Πράσινο',
      hue: 'Απόχρωση',
      lightness: 'Φωτεινότητα',
      red: 'Κόκκινο',
      redGreen: 'Κόκκινο και πράσινο',
      saturation: 'Κορεσμός',
      saturationBrightness: 'Κορεσμός και λαμπρότητα',
      saturationLightness: 'Κορεσμός και φωτεινότητα'
    },
    command: {
      back: 'Πίσω',
      close: 'Κλείσιμο',
      filterPlaceholder: 'Πληκτρολογήστε μια εντολή ή αναζητήστε…',
      loading: 'Φόρτωση',
      noData: 'Δεν υπάρχουν δεδομένα',
      noMatch: 'Δεν βρέθηκαν δεδομένα',
      pending: 'Φόρτωση',
      results: '{count} αποτελέσματα'
    },
    contentSearch: {
      links: 'Σύνδεσμοι',
      search: 'Αποτελέσματα',
      theme: 'Θέμα'
    },
    contentSearchButton: {
      label: 'Αναζήτηση…'
    },
    pageCard: {
      link: 'Σύνδεσμος κάρτας'
    },
    pageFeature: {
      link: 'Σύνδεσμος λειτουργίας'
    },
    pageToc: {
      title: 'Σε αυτή τη σελίδα'
    },
    dashboardSearch: {
      theme: 'Θέμα'
    },
    dashboardSearchButton: {
      label: 'Αναζήτηση…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Σύμπτυξη πλευρικής μπάρας',
      expand: 'Επέκταση πλευρικής μπάρας'
    },
    dashboardSidebarToggle: {
      close: 'Κλείσιμο πλευρικής μπάρας',
      open: 'Άνοιγμα πλευρικής μπάρας'
    },
    drawer: {
      close: 'Κλείσιμο',
      pending: 'Φόρτωση',
      resize: 'Αλλαγή μεγέθους'
    },
    editorDragHandle: {
      label: 'Σύρετε για μετακίνηση'
    },
    editorEmojiMenu: {
      label: 'Emoji'
    },
    editorMentionMenu: {
      label: 'Αναφορές'
    },
    editorSuggestionMenu: {
      label: 'Προτάσεις'
    },
    error: {
      clear: 'Επιστροφή στην αρχική'
    },
    fileInput: {
      removeFile: 'Αφαίρεση {filename}'
    },
    header: {
      close: 'Κλείσιμο μενού',
      open: 'Άνοιγμα μενού'
    },
    datePicker: {
      clear: 'Εκκαθάριση ημερομηνίας',
      trigger: 'Επιλογή ημερομηνίας',
      triggerRange: 'Επιλογή ημερομηνιών'
    },
    combobox: {
      clear: 'Εκκαθάριση',
      create: 'Δημιουργία "{label}"',
      filterPlaceholder: 'Αναζήτηση…',
      loading: 'Φόρτωση',
      noData: 'Δεν υπάρχουν δεδομένα',
      noMatch: 'Δεν βρέθηκαν δεδομένα',
      remove: 'Αφαίρεση {label}',
      removed: 'Αφαιρέθηκε: {label}',
      results: '{count} αποτελέσματα',
      selectAll: 'Επιλογή όλων',
      trigger: 'Εμφάνιση επιλογών'
    },
    input: {
      clear: 'Εκκαθάριση'
    },
    numberInput: {
      decrement: 'Μείωση',
      increment: 'Αύξηση',
      roledescription: 'αριθμητικό πεδίο'
    },
    rating: {
      rate: 'Βαθμολόγηση {value} από {length}',
      rated: 'Βαθμολογία {value} από {length}'
    },
    resizable: {
      resize: 'Αλλαγή μεγέθους'
    },
    menu: {
      pending: 'Φόρτωση'
    },
    navigationMenu: {
      more: 'Περισσότερες σελίδες: {label}'
    },
    listbox: {
      noData: 'Δεν υπάρχουν δεδομένα'
    },
    localeSelect: {
      label: 'Γλώσσα'
    },
    dialog: {
      close: 'Κλείσιμο',
      pending: 'Φόρτωση'
    },
    pagination: {
      first: 'Πρώτη σελίδα',
      label: 'σελιδοποίηση',
      last: 'Τελευταία σελίδα',
      next: 'Επόμενη σελίδα',
      page: 'Σελίδα {page}',
      prev: 'Προηγούμενη σελίδα'
    },
    passwordInput: {
      show: 'Εμφάνιση κωδικού'
    },
    pricingTable: {
      caption: 'Σύγκριση προγραμμάτων τιμολόγησης',
      included: 'Περιλαμβάνεται',
      notIncluded: 'Δεν περιλαμβάνεται'
    },
    prose: {
      card: {
        link: 'Σύνδεσμος κάρτας'
      },
      codeCollapse: {
        closeText: 'Σύμπτυξη',
        label: '{text} {name}',
        name: 'κώδικα',
        openText: 'Επέκταση'
      },
      collapsible: {
        closeText: 'Απόκρυψη',
        label: '{text} {name}',
        name: 'ιδιοτήτων',
        openText: 'Εμφάνιση'
      },
      field: {
        required: 'απαιτείται'
      },
      pre: {
        copy: 'Αντιγραφή κώδικα στο πρόχειρο'
      },
      prompt: {
        copy: 'Αντιγραφή εντολής',
        openIn: 'Άνοιγμα σε {name}'
      }
    },
    sidebar: {
      close: 'Κλείσιμο',
      title: 'Πλοήγηση',
      toggle: 'Εναλλαγή'
    },
    select: {
      clear: 'Εκκαθάριση',
      filterPlaceholder: 'Αναζήτηση…',
      loading: 'Φόρτωση',
      more: '{count} ακόμη',
      noData: 'Δεν υπάρχουν δεδομένα',
      noMatch: 'Δεν βρέθηκαν δεδομένα',
      results: '{count} αποτελέσματα',
      selectAll: 'Επιλογή όλων'
    },
    skeleton: {
      label: 'φόρτωση'
    },
    slider: {
      max: 'Μέγιστο',
      min: 'Ελάχιστο',
      thumb: 'Ρυθμιστικό',
      value: 'Τιμή {index} από {total}'
    },
    stepper: {
      announcement: 'Βήμα {step} από {total}',
      label: 'πρόοδος'
    },
    table: {
      noData: 'Δεν υπάρχουν δεδομένα'
    },
    toast: {
      close: 'Κλείσιμο'
    },
    toaster: {
      region: 'Ειδοποιήσεις',
      viewport: 'Ειδοποιήσεις ({hotkey})'
    },
    tree: {
      collapsed: 'Συμπτυγμένο',
      expanded: 'Αναπτυγμένο',
      loadFailed: 'Δεν ήταν δυνατή η φόρτωση: {label}.',
      loading: 'Φόρτωση',
      pending: 'Φόρτωση'
    },
    triggerMenu: {
      loading: 'Φόρτωση',
      noMatch: 'Δεν βρέθηκαν δεδομένα',
      pending: 'Φόρτωση',
      results: '{count} αποτελέσματα'
    }
  }
})
