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
    blogPost: {
      link: 'Yazı keçidi'
    },
    breadcrumb: {
      label: 'naviqasiya yolu'
    },
    button: {
      pending: 'Yüklənir'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Versiya keçidi'
    },
    chart: {
      label: 'Diaqram'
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
      label: 'Rəng rejimi',
      light: 'İşıqlı',
      switchToDark: 'Qaranlıq rejimə keç',
      switchToLight: 'İşıqlı rejimə keç',
      system: 'Sistem'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Mavi',
      brightness: 'Parlaqlıq',
      chroma: 'Xroma',
      chromaLightness: 'Xroma və açıqlıq',
      green: 'Yaşıl',
      hue: 'Çalar',
      lightness: 'Açıqlıq',
      red: 'Qırmızı',
      redGreen: 'Qırmızı və yaşıl',
      saturation: 'Doyğunluq',
      saturationBrightness: 'Doyğunluq və parlaqlıq',
      saturationLightness: 'Doyğunluq və açıqlıq'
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
    pageCard: {
      link: 'Kart keçidi'
    },
    pageFeature: {
      link: 'Xüsusiyyət keçidi'
    },
    pageToc: {
      title: 'Bu səhifədə'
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
    editorDragHandle: {
      label: 'Köçürmək üçün sürükləyin'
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
    datePicker: {
      clear: 'Tarixi təmizlə',
      trigger: 'Tarix seç',
      triggerRange: 'Tarixləri seç'
    },
    combobox: {
      clear: 'Təmizlə',
      create: '"{label}" yarat',
      filterPlaceholder: 'Axtar…',
      loading: 'Yüklənir',
      noData: 'Məlumat yoxdur',
      noMatch: 'Uyğun məlumat tapılmadı',
      remove: '{label} sil',
      removed: '{label} silindi',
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
      rate: '{length} üzərindən {value} qiymət ver',
      rated: '{length} üzərindən {value} qiymətləndirilib'
    },
    resizable: {
      resize: 'Ölçünü dəyiş'
    },
    menu: {
      pending: 'Yüklənir'
    },
    navigationMenu: {
      more: 'Daha çox {label} səhifəsi'
    },
    listbox: {
      noData: 'Məlumat yoxdur'
    },
    localeSelect: {
      label: 'Dil'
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
    passwordInput: {
      show: 'Şifrəni göstər'
    },
    pricingTable: {
      caption: 'Qiymət planlarının müqayisəsi',
      included: 'Daxildir',
      notIncluded: 'Daxil deyil'
    },
    prose: {
      card: {
        link: 'Kart keçidi'
      },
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
      field: {
        required: 'tələb olunur'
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
      title: 'Naviqasiya',
      toggle: 'Aç/bağla'
    },
    select: {
      clear: 'Təmizlə',
      filterPlaceholder: 'Axtar…',
      loading: 'Yüklənir',
      more: 'daha {count}',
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
      region: 'Bildirişlər',
      viewport: 'Bildirişlər ({hotkey})'
    },
    tree: {
      collapsed: 'Daraldılıb',
      expanded: 'Genişləndirilib',
      loadFailed: '{label} yüklənmədi.',
      loading: 'Yüklənir',
      pending: 'Yüklənir'
    },
    triggerMenu: {
      loading: 'Yüklənir',
      noMatch: 'Uyğun məlumat tapılmadı',
      pending: 'Yüklənir',
      results: '{count} nəticə'
    }
  }
})
