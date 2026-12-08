import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Français',
  code: 'fr',
  messages: {
    alert: {
      close: 'Fermer'
    },
    alertDialog: {
      cancel: 'Annuler',
      confirm: 'Continuer',
      pending: 'Chargement'
    },
    authForm: {
      hidePassword: 'Masquer le mot de passe',
      showPassword: 'Afficher le mot de passe',
      submit: 'Continuer'
    },
    autocomplete: {
      clear: 'Effacer',
      loading: 'Chargement',
      noData: 'Aucune donnée',
      noMatch: 'Aucune donnée correspondante',
      results: '{count} résultats',
      trigger: 'Afficher les options'
    },
    banner: {
      close: 'Fermer'
    },
    breadcrumb: {
      label: 'fil d\'Ariane'
    },
    button: {
      pending: 'Chargement'
    },
    calendar: {
      label: 'Date de l\'événement',
      monthPicker: 'Sélecteur de mois',
      nextMonth: 'Mois suivant',
      nextYear: 'Année suivante',
      prevMonth: 'Mois précédent',
      prevYear: 'Année précédente',
      yearPicker: 'Sélecteur d\'année'
    },
    carousel: {
      dots: 'Choisir la diapositive à afficher',
      next: 'Suivant',
      prev: 'Précédent',
      roledescription: 'carrousel',
      slide: 'diapositive',
      slideLabel: '{slide} sur {total}'
    },
    chatAttachment: {
      uploading: 'Envoi en cours',
      error: 'Échec de l\'envoi'
    },
    chatMessages: {
      autoScroll: 'Défiler vers le bas'
    },
    chatPrompt: {
      placeholder: 'Écrivez votre message ici…',
      queue: 'Messages en attente',
      sendNow: 'Envoyer maintenant',
      edit: 'Modifier',
      remove: 'Retirer'
    },
    chatPromptSubmit: {
      label: 'Envoyer',
      reload: 'Réessayer',
      stop: 'Arrêter la génération'
    },
    chatReasoning: {
      thinking: 'Réflexion en cours…',
      thought: 'Réflexion',
      thoughtFor: 'Réflexion pendant {duration}'
    },
    checkboxGroup: {
      selectAll: 'Tout sélectionner'
    },
    colorMode: {
      dark: 'Sombre',
      light: 'Clair',
      switchToDark: 'Passer en mode sombre',
      switchToLight: 'Passer en mode clair',
      system: 'Système'
    },
    command: {
      back: 'Retour',
      close: 'Fermer',
      filterPlaceholder: 'Tapez une commande ou recherchez…',
      loading: 'Chargement',
      noData: 'Aucune donnée',
      noMatch: 'Aucune donnée correspondante',
      pending: 'Chargement',
      results: '{count} résultats'
    },
    contentSearch: {
      links: 'Liens',
      search: 'Résultats',
      theme: 'Thème'
    },
    contentSearchButton: {
      label: 'Rechercher…'
    },
    pageToc: {
      title: 'Sur cette page'
    },
    dropdownMenu: {
      filterPlaceholder: 'Rechercher…',
      noMatch: 'Aucune donnée correspondante'
    },
    dashboardSearch: {
      theme: 'Thème'
    },
    dashboardSearchButton: {
      label: 'Rechercher…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Replier la barre latérale',
      expand: 'Déployer la barre latérale'
    },
    dashboardSidebarToggle: {
      close: 'Fermer la barre latérale',
      open: 'Ouvrir la barre latérale'
    },
    drawer: {
      close: 'Fermer',
      pending: 'Chargement',
      resize: 'Redimensionner'
    },
    editorEmojiMenu: {
      label: 'Émojis'
    },
    editorMentionMenu: {
      label: 'Mentions'
    },
    editorSuggestionMenu: {
      label: 'Suggestions'
    },
    error: {
      clear: 'Retour à l\'accueil'
    },
    fileInput: {
      removeFile: 'Supprimer {filename}'
    },
    header: {
      close: 'Fermer le menu',
      open: 'Ouvrir le menu'
    },
    dateInput: {
      day: 'jour',
      dayPeriod: 'AM/PM',
      empty: 'Vide',
      era: 'ère',
      hour: 'heure',
      minute: 'minute',
      month: 'mois',
      second: 'seconde',
      timeZoneName: 'fuseau horaire',
      year: 'année'
    },
    combobox: {
      clear: 'Effacer',
      create: 'Créer "{label}"',
      filterPlaceholder: 'Rechercher…',
      loading: 'Chargement',
      noData: 'Aucune donnée',
      noMatch: 'Aucune donnée correspondante',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} résultats',
      selectAll: 'Tout sélectionner',
      trigger: 'Afficher les options'
    },
    input: {
      clear: 'Effacer'
    },
    numberInput: {
      decrement: 'Diminuer',
      increment: 'Augmenter',
      roledescription: 'champ numérique'
    },
    rating: {
      rate: 'Noter {value} sur {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'heure',
      minute: 'minute',
      second: 'seconde',
      timeZoneName: 'fuseau horaire'
    },
    menu: {
      pending: 'Chargement'
    },
    listbox: {
      noData: 'Aucune donnée'
    },
    dialog: {
      close: 'Fermer',
      pending: 'Chargement'
    },
    pagination: {
      first: 'Première page',
      label: 'pagination',
      last: 'Dernière page',
      next: 'Page suivante',
      page: 'Page {page}',
      prev: 'Page précédente'
    },
    otpInput: {
      input: 'code PIN, caractère {index} sur {length}'
    },
    pricingTable: {
      caption: 'Comparaison des plans de prix'
    },
    prose: {
      codeCollapse: {
        closeText: 'Réduire',
        label: '{text} {name}',
        name: 'le code',
        openText: 'Développer'
      },
      collapsible: {
        closeText: 'Masquer',
        label: '{text} {name}',
        name: 'les propriétés',
        openText: 'Afficher'
      },
      pre: {
        copy: 'Copier le code dans le presse-papiers'
      },
      prompt: {
        copy: 'Copier le prompt',
        openIn: 'Ouvrir dans {name}'
      }
    },
    sidebar: {
      close: 'Fermer',
      toggle: 'Basculer'
    },
    select: {
      clear: 'Effacer',
      filterPlaceholder: 'Rechercher…',
      loading: 'Chargement',
      more: '{count} more',
      noData: 'Aucune donnée',
      noMatch: 'Aucune donnée correspondante',
      results: '{count} résultats',
      selectAll: 'Tout sélectionner'
    },
    skeleton: {
      label: 'chargement'
    },
    slider: {
      max: 'Maximum',
      min: 'Minimum',
      thumb: 'Curseur',
      value: 'Valeur {index} sur {total}'
    },
    stepper: {
      announcement: 'Étape {step} sur {total}',
      label: 'progression'
    },
    table: {
      noData: 'Aucune donnée'
    },
    toast: {
      close: 'Fermer'
    },
    toaster: {
      label: 'Notification',
      viewport: 'Notifications ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Chargement',
      pending: 'Chargement'
    }
  }
})
