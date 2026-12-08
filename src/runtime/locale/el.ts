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
      hidePassword: 'Απόκρυψη κωδικού',
      showPassword: 'Εμφάνιση κωδικού',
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
    breadcrumb: {
      label: 'διαδρομή πλοήγησης'
    },
    button: {
      pending: 'Φόρτωση'
    },
    calendar: {
      label: 'Ημερομηνία συμβάντος',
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
      light: 'Φωτεινό',
      switchToDark: 'Αλλαγή σε σκοτεινή λειτουργία',
      switchToLight: 'Αλλαγή σε φωτεινή λειτουργία',
      system: 'Σύστημα'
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
    pageToc: {
      title: 'Σε αυτή τη σελίδα'
    },
    dropdownMenu: {
      filterPlaceholder: 'Αναζήτηση…',
      noMatch: 'Δεν βρέθηκαν δεδομένα'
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
    dateInput: {
      day: 'ημέρα',
      dayPeriod: 'πμ/μμ',
      empty: 'Κενό',
      era: 'περίοδος',
      hour: 'ώρα',
      minute: 'λεπτό',
      month: 'μήνας',
      second: 'δευτερόλεπτο',
      timeZoneName: 'ζώνη ώρας',
      year: 'έτος'
    },
    combobox: {
      clear: 'Εκκαθάριση',
      create: 'Δημιουργία "{label}"',
      filterPlaceholder: 'Αναζήτηση…',
      loading: 'Φόρτωση',
      noData: 'Δεν υπάρχουν δεδομένα',
      noMatch: 'Δεν βρέθηκαν δεδομένα',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Βαθμολόγηση {value} από {length}'
    },
    timeInput: {
      dayPeriod: 'πμ/μμ',
      hour: 'ώρα',
      minute: 'λεπτό',
      second: 'δευτερόλεπτο',
      timeZoneName: 'ζώνη ώρας'
    },
    menu: {
      pending: 'Φόρτωση'
    },
    listbox: {
      noData: 'Δεν υπάρχουν δεδομένα'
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
    otpInput: {
      input: 'κωδικός PIN, χαρακτήρας {index} από {length}'
    },
    pricingTable: {
      caption: 'Σύγκριση προγραμμάτων τιμολόγησης'
    },
    prose: {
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
      toggle: 'Εναλλαγή'
    },
    select: {
      clear: 'Εκκαθάριση',
      filterPlaceholder: 'Αναζήτηση…',
      loading: 'Φόρτωση',
      more: '{count} more',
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
      label: 'Ειδοποίηση',
      viewport: 'Ειδοποιήσεις ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Φόρτωση',
      pending: 'Φόρτωση'
    }
  }
})
