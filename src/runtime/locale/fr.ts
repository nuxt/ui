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
    blogPost: {
      link: 'Lien de l\'article'
    },
    breadcrumb: {
      label: 'fil d\'Ariane'
    },
    button: {
      pending: 'Chargement'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Lien de la version'
    },
    chart: {
      label: 'Graphique'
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
      label: 'Mode de couleur',
      light: 'Clair',
      switchToDark: 'Passer en mode sombre',
      switchToLight: 'Passer en mode clair',
      system: 'Système'
    },
    colorPicker: {
      alpha: 'Alpha',
      blue: 'Bleu',
      brightness: 'Luminosité',
      chroma: 'Chroma',
      chromaLightness: 'Chroma et clarté',
      green: 'Vert',
      hue: 'Teinte',
      lightness: 'Clarté',
      red: 'Rouge',
      redGreen: 'Rouge et vert',
      saturation: 'Saturation',
      saturationBrightness: 'Saturation et luminosité',
      saturationLightness: 'Saturation et clarté'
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
    pageCard: {
      link: 'Lien de la carte'
    },
    pageFeature: {
      link: 'Lien de la fonctionnalité'
    },
    pageToc: {
      title: 'Sur cette page'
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
    editorDragHandle: {
      label: 'Glisser pour déplacer'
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
    datePicker: {
      clear: 'Effacer la date',
      trigger: 'Choisir une date',
      triggerRange: 'Choisir des dates'
    },
    combobox: {
      clear: 'Effacer',
      create: 'Créer "{label}"',
      filterPlaceholder: 'Rechercher…',
      loading: 'Chargement',
      noData: 'Aucune donnée',
      noMatch: 'Aucune donnée correspondante',
      remove: 'Retirer {label}',
      removed: 'Retiré : {label}',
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
      rate: 'Noter {value} sur {length}',
      rated: 'Noté {value} sur {length}'
    },
    resizable: {
      resize: 'Redimensionner'
    },
    menu: {
      pending: 'Chargement'
    },
    navigationMenu: {
      more: 'Plus de pages {label}'
    },
    listbox: {
      noData: 'Aucune donnée'
    },
    localeSelect: {
      label: 'Langue'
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
    passwordInput: {
      show: 'Afficher le mot de passe'
    },
    pricingTable: {
      caption: 'Comparaison des plans de prix',
      included: 'Inclus',
      notIncluded: 'Non inclus'
    },
    prose: {
      card: {
        link: 'Lien de la carte'
      },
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
      field: {
        required: 'requis'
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
      title: 'Navigation',
      toggle: 'Basculer'
    },
    select: {
      clear: 'Effacer',
      filterPlaceholder: 'Rechercher…',
      loading: 'Chargement',
      more: '{count} de plus',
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
      region: 'Notifications',
      viewport: 'Notifications ({hotkey})'
    },
    tree: {
      collapsed: 'Réduit',
      expanded: 'Développé',
      loadFailed: 'Impossible de charger {label}.',
      loading: 'Chargement',
      pending: 'Chargement'
    },
    triggerMenu: {
      loading: 'Chargement',
      noMatch: 'Aucune donnée correspondante',
      pending: 'Chargement',
      results: '{count} résultats'
    }
  }
})
