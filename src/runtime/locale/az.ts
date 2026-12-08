import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Azərbaycanca',
  code: 'az',
  messages: {
    alert: {
      close: 'Bağla'
    },
    alertDialog: {
      cancel: 'Ləğv et',
      confirm: 'Davam et',
      pending: 'Yüklənir'
    },
    authForm: {
      hidePassword: 'Şifrəni gizlət',
      showPassword: 'Şifrəni göstər',
      submit: 'Davam et'
    },
    autocomplete: {
      clear: 'Təmizlə',
      loading: 'Yüklənir',
      noData: 'Məlumat yoxdur',
      noMatch: 'Uyğun məlumat tapılmadı',
      results: '{count} nəticə',
      trigger: 'Seçimləri göstər'
    },
    banner: {
      close: 'Bağla'
    },
    breadcrumb: {
      label: 'naviqasiya yolu'
    },
    button: {
      pending: 'Yüklənir'
    },
    calendar: {
      label: 'Tədbir tarixi',
      monthPicker: 'Ay seçimi',
      nextMonth: 'Növbəti ay',
      nextYear: 'Növbəti il',
      prevMonth: 'Əvvəlki ay',
      prevYear: 'Əvvəlki il',
      yearPicker: 'İl seçimi'
    },
    carousel: {
      dots: 'Göstərmək üçün slayd seçin',
      next: 'Növbəti',
      prev: 'Əvvəlki',
      roledescription: 'karusel',
      slide: 'slayd',
      slideLabel: '{slide} / {total}'
    },
    chatAttachment: {
      uploading: 'Yüklənir',
      error: 'Yükləmə alınmadı'
    },
    chatMessages: {
      autoScroll: 'Aşağı sürüşdür'
    },
    chatPrompt: {
      placeholder: 'Buraya mesajınızı yazın…',
      queue: 'Növbədəki mesajlar',
      sendNow: 'İndi göndər',
      edit: 'Redaktə et',
      remove: 'Sil'
    },
    chatPromptSubmit: {
      label: 'Göndər',
      reload: 'Yenidən cəhd et',
      stop: 'Yaratmanı dayandır'
    },
    chatReasoning: {
      thinking: 'Düşünür…',
      thought: 'Düşündü',
      thoughtFor: '{duration} düşündü'
    },
    checkboxGroup: {
      selectAll: 'Hamısını seç'
    },
    colorMode: {
      dark: 'Qaranlıq',
      light: 'İşıqlı',
      switchToDark: 'Qaranlıq rejimə keç',
      switchToLight: 'İşıqlı rejimə keç',
      system: 'Sistem'
    },
    command: {
      back: 'Geri',
      close: 'Bağla',
      filterPlaceholder: 'Əmr daxil edin və ya axtarın…',
      loading: 'Yüklənir',
      noData: 'Məlumat yoxdur',
      noMatch: 'Uyğun məlumat tapılmadı',
      pending: 'Yüklənir',
      results: '{count} nəticə'
    },
    contentSearch: {
      links: 'Bağlantılar',
      search: 'Nəticələr',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Axtar…'
    },
    pageToc: {
      title: 'Bu səhifədə'
    },
    dropdownMenu: {
      filterPlaceholder: 'Axtar…',
      noMatch: 'Uyğun məlumat tapılmadı'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Axtar…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Yan paneli daralt',
      expand: 'Yan paneli genişlət'
    },
    dashboardSidebarToggle: {
      close: 'Yan paneli bağla',
      open: 'Yan paneli aç'
    },
    drawer: {
      close: 'Bağla',
      pending: 'Yüklənir',
      resize: 'Ölçünü dəyiş'
    },
    editorEmojiMenu: {
      label: 'Emojilər'
    },
    editorMentionMenu: {
      label: 'İstinadlar'
    },
    editorSuggestionMenu: {
      label: 'Təkliflər'
    },
    error: {
      clear: 'Ana səhifəyə qayıt'
    },
    fileInput: {
      removeFile: '{filename} sil'
    },
    header: {
      close: 'Menyunu bağla',
      open: 'Menyunu aç'
    },
    dateInput: {
      day: 'gün',
      dayPeriod: 'AM/PM',
      empty: 'Boş',
      era: 'era',
      hour: 'saat',
      minute: 'dəqiqə',
      month: 'ay',
      second: 'saniyə',
      timeZoneName: 'saat qurşağı',
      year: 'il'
    },
    combobox: {
      clear: 'Təmizlə',
      create: '"{label}" yarat',
      filterPlaceholder: 'Axtar…',
      loading: 'Yüklənir',
      noData: 'Məlumat yoxdur',
      noMatch: 'Uyğun məlumat tapılmadı',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} nəticə',
      selectAll: 'Hamısını seç',
      trigger: 'Seçimləri göstər'
    },
    input: {
      clear: 'Təmizlə'
    },
    numberInput: {
      decrement: 'Azalt',
      increment: 'Artır',
      roledescription: 'rəqəm sahəsi'
    },
    rating: {
      rate: '{length} üzərindən {value} qiymət ver'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'saat',
      minute: 'dəqiqə',
      second: 'saniyə',
      timeZoneName: 'saat qurşağı'
    },
    menu: {
      pending: 'Yüklənir'
    },
    listbox: {
      noData: 'Məlumat yoxdur'
    },
    dialog: {
      close: 'Bağla',
      pending: 'Yüklənir'
    },
    pagination: {
      first: 'İlk səhifə',
      label: 'səhifələmə',
      last: 'Son səhifə',
      next: 'Növbəti səhifə',
      page: 'Səhifə {page}',
      prev: 'Əvvəlki səhifə'
    },
    otpInput: {
      input: 'PIN kod, simvol {index} / {length}'
    },
    pricingTable: {
      caption: 'Qiymət planlarının müqayisəsi'
    },
    prose: {
      codeCollapse: {
        closeText: 'daralt',
        label: '{name} {text}',
        name: 'Kodu',
        openText: 'genişlət'
      },
      collapsible: {
        closeText: 'gizlət',
        label: '{name} {text}',
        name: 'Xüsusiyyətləri',
        openText: 'göstər'
      },
      pre: {
        copy: 'Kodu buferə kopyala'
      },
      prompt: {
        copy: 'Təlimatı kopyala',
        openIn: '{name} ilə aç'
      }
    },
    sidebar: {
      close: 'Bağla',
      toggle: 'Aç/bağla'
    },
    select: {
      clear: 'Təmizlə',
      filterPlaceholder: 'Axtar…',
      loading: 'Yüklənir',
      more: '{count} more',
      noData: 'Məlumat yoxdur',
      noMatch: 'Uyğun məlumat tapılmadı',
      results: '{count} nəticə',
      selectAll: 'Hamısını seç'
    },
    skeleton: {
      label: 'yüklənir'
    },
    slider: {
      max: 'Maksimum',
      min: 'Minimum',
      thumb: 'Tutacaq',
      value: 'Dəyər {index} / {total}'
    },
    stepper: {
      announcement: 'Addım {step} / {total}',
      label: 'irəliləyiş'
    },
    table: {
      noData: 'Məlumat yoxdur'
    },
    toast: {
      close: 'Bağla'
    },
    toaster: {
      label: 'Bildiriş',
      viewport: 'Bildirişlər ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Yüklənir',
      pending: 'Yüklənir'
    }
  }
})
