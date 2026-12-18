import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'עברית',
  code: 'he',
  dir: 'rtl',
  messages: {
    alert: {
      close: 'סגור'
    },
    alertDialog: {
      cancel: 'ביטול',
      confirm: 'המשך',
      pending: 'טוען'
    },
    authForm: {
      submit: 'המשך'
    },
    autocomplete: {
      clear: 'ניקוי',
      loading: 'טוען',
      noData: 'אין נתונים',
      noMatch: 'לא נמצאה התאמה',
      results: '{count} תוצאות',
      trigger: 'הצגת אפשרויות'
    },
    banner: {
      close: 'סגור'
    },
    blogPost: {
      link: 'קישור לפוסט'
    },
    breadcrumb: {
      label: 'פירורי לחם'
    },
    button: {
      pending: 'טוען'
    },
    calendar: {
      monthPicker: 'בורר חודש',
      nextMonth: 'החודש הבא',
      nextYear: 'השנה הבאה',
      prevMonth: 'החודש הקודם',
      prevYear: 'השנה הקודמת',
      yearPicker: 'בורר שנה'
    },
    carousel: {
      dots: 'בחר שקופית להצגה',
      next: 'הבא',
      prev: 'הקודם',
      roledescription: 'קרוסלה',
      slide: 'שקופית',
      slideLabel: '{slide} מתוך {total}'
    },
    changelogVersion: {
      link: 'קישור לגרסה'
    },
    chart: {
      label: 'תרשים'
    },
    chatAttachment: {
      uploading: 'מעלה',
      error: 'ההעלאה נכשלה'
    },
    chatMessages: {
      autoScroll: 'גלול למטה'
    },
    chatPrompt: {
      placeholder: 'כתוב את ההודעה שלך כאן…',
      queue: 'הודעות בתור',
      sendNow: 'שלח עכשיו',
      edit: 'עריכה',
      remove: 'הסרה'
    },
    chatPromptSubmit: {
      label: 'שלח',
      reload: 'נסה שוב',
      stop: 'עצור את היצירה'
    },
    chatReasoning: {
      thinking: 'חושב…',
      thought: 'חשב',
      thoughtFor: 'חשב במשך {duration}'
    },
    checkboxGroup: {
      selectAll: 'בחר הכול'
    },
    colorMode: {
      dark: 'כהה',
      label: 'מצב צבע',
      light: 'בהיר',
      switchToDark: 'עבור למצב כהה',
      switchToLight: 'עבור למצב בהיר',
      system: 'מערכת'
    },
    colorPicker: {
      alpha: 'אלפא',
      blue: 'כחול',
      brightness: 'עוצמת אור',
      chroma: 'כרומה',
      chromaLightness: 'כרומה ובהירות',
      green: 'ירוק',
      hue: 'גוון',
      lightness: 'בהירות',
      red: 'אדום',
      redGreen: 'אדום וירוק',
      saturation: 'רוויה',
      saturationBrightness: 'רוויה ועוצמת אור',
      saturationLightness: 'רוויה ובהירות'
    },
    command: {
      back: 'חזור',
      close: 'סגור',
      filterPlaceholder: 'הקלד פקודה או חפש…',
      loading: 'טוען',
      noData: 'אין נתונים',
      noMatch: 'לא נמצאה התאמה',
      pending: 'טוען',
      results: '{count} תוצאות'
    },
    contentSearch: {
      links: 'קישורים',
      search: 'תוצאות',
      theme: 'ערכת נושא'
    },
    contentSearchButton: {
      label: 'חיפוש…'
    },
    pageCard: {
      link: 'קישור לכרטיס'
    },
    pageFeature: {
      link: 'קישור לתכונה'
    },
    pageToc: {
      title: 'בדף זה'
    },
    dashboardSearch: {
      theme: 'ערכת נושא'
    },
    dashboardSearchButton: {
      label: 'חיפוש…'
    },
    dashboardSidebarCollapse: {
      collapse: 'כווץ סרגל צד',
      expand: 'הרחב סרגל צד'
    },
    dashboardSidebarToggle: {
      close: 'סגור סרגל צד',
      open: 'פתח סרגל צד'
    },
    drawer: {
      close: 'סגור',
      pending: 'טוען',
      resize: 'שינוי גודל'
    },
    editorDragHandle: {
      label: 'גרור כדי להזיז'
    },
    editorEmojiMenu: {
      label: 'אמוג׳י'
    },
    editorMentionMenu: {
      label: 'אזכורים'
    },
    editorSuggestionMenu: {
      label: 'הצעות'
    },
    error: {
      clear: 'חזרה לדף הבית'
    },
    fileInput: {
      removeFile: 'הסר {filename}'
    },
    header: {
      close: 'סגור תפריט',
      open: 'פתח תפריט'
    },
    datePicker: {
      clear: 'Clear date',
      trigger: 'Choose date',
      triggerRange: 'Choose dates'
    },
    combobox: {
      clear: 'ניקוי',
      create: 'צור "{label}"',
      filterPlaceholder: 'חפש…',
      loading: 'טוען',
      noData: 'אין נתונים',
      noMatch: 'לא נמצאה התאמה',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} תוצאות',
      selectAll: 'בחר הכול',
      trigger: 'הצגת אפשרויות'
    },
    input: {
      clear: 'ניקוי'
    },
    numberInput: {
      decrement: 'הפחת',
      increment: 'הוסף',
      roledescription: 'שדה מספרי'
    },
    rating: {
      rate: 'דירוג {value} מתוך {length}',
      rated: 'דורג {value} מתוך {length}'
    },
    resizable: {
      resize: 'שינוי גודל'
    },
    menu: {
      pending: 'טוען'
    },
    navigationMenu: {
      more: 'עוד דפים של {label}'
    },
    listbox: {
      noData: 'אין נתונים'
    },
    localeSelect: {
      label: 'שפה'
    },
    dialog: {
      close: 'סגור',
      pending: 'טוען'
    },
    pagination: {
      first: 'עמוד ראשון',
      label: 'עימוד',
      last: 'עמוד אחרון',
      next: 'העמוד הבא',
      page: 'עמוד {page}',
      prev: 'העמוד הקודם'
    },
    passwordInput: {
      show: 'הצג סיסמה'
    },
    pricingTable: {
      caption: 'השוואת תוכניות מחיר',
      included: 'כלול',
      notIncluded: 'לא כלול'
    },
    prose: {
      card: {
        link: 'קישור לכרטיס'
      },
      codeCollapse: {
        closeText: 'כווץ',
        label: '{text} {name}',
        name: 'קוד',
        openText: 'הרחב'
      },
      collapsible: {
        closeText: 'הסתר',
        label: '{text} {name}',
        name: 'מאפיינים',
        openText: 'הצג'
      },
      field: {
        required: 'חובה'
      },
      pre: {
        copy: 'העתק קוד ללוח'
      },
      prompt: {
        copy: 'העתק הנחיה',
        openIn: 'פתח ב-{name}'
      }
    },
    sidebar: {
      close: 'סגור',
      title: 'ניווט',
      toggle: 'פתיחה/סגירה'
    },
    select: {
      clear: 'ניקוי',
      filterPlaceholder: 'חפש…',
      loading: 'טוען',
      more: '{count} more',
      noData: 'אין נתונים',
      noMatch: 'לא נמצאה התאמה',
      results: '{count} תוצאות',
      selectAll: 'בחר הכול'
    },
    skeleton: {
      label: 'טוען'
    },
    slider: {
      max: 'מקסימום',
      min: 'מינימום',
      thumb: 'מחוון',
      value: 'ערך {index} מתוך {total}'
    },
    stepper: {
      announcement: 'שלב {step} מתוך {total}',
      label: 'התקדמות'
    },
    table: {
      noData: 'אין נתונים'
    },
    toast: {
      close: 'סגור'
    },
    toaster: {
      region: 'התראות',
      viewport: 'התראות ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'טוען',
      pending: 'טוען'
    },
    triggerMenu: {
      loading: 'טוען',
      noMatch: 'לא נמצאה התאמה',
      pending: 'טוען',
      results: '{count} תוצאות'
    }
  }
})
