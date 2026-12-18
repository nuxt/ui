import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Türkçe',
  code: 'tr',
  messages: {
    alert: {
      close: 'Kapat'
    },
    alertDialog: {
      cancel: 'İptal',
      confirm: 'Devam et',
      pending: 'Yükleniyor'
    },
    authForm: {
      submit: 'Devam et'
    },
    autocomplete: {
      clear: 'Temizle',
      loading: 'Yükleniyor',
      noData: 'Veri yok',
      noMatch: 'Eşleşen veri yok',
      results: '{count} sonuç',
      trigger: 'Seçenekleri göster'
    },
    banner: {
      close: 'Kapat'
    },
    blogPost: {
      link: 'Gönderi bağlantısı'
    },
    breadcrumb: {
      label: 'içerik haritası'
    },
    button: {
      pending: 'Yükleniyor'
    },
    calendar: {
      monthPicker: 'Ay seçici',
      nextMonth: 'Sonraki ay',
      nextYear: 'Sonraki yıl',
      prevMonth: 'Önceki ay',
      prevYear: 'Önceki yıl',
      yearPicker: 'Yıl seçici'
    },
    carousel: {
      dots: 'Görüntülenecek slaydı seçin',
      next: 'Sonraki',
      prev: 'Önceki',
      roledescription: 'karusel',
      slide: 'slayt',
      slideLabel: '{slide} / {total}'
    },
    changelogVersion: {
      link: 'Sürüm bağlantısı'
    },
    chart: {
      label: 'Grafik'
    },
    chatAttachment: {
      uploading: 'Yükleniyor',
      error: 'Yükleme başarısız'
    },
    chatMessages: {
      autoScroll: 'Aşağı kaydır'
    },
    chatPrompt: {
      placeholder: 'Buraya mesajınızı yazın…',
      queue: 'Sıradaki mesajlar',
      sendNow: 'Şimdi gönder',
      edit: 'Düzenle',
      remove: 'Kaldır'
    },
    chatPromptSubmit: {
      label: 'Gönder',
      reload: 'Tekrar dene',
      stop: 'Oluşturmayı durdur'
    },
    chatReasoning: {
      thinking: 'Düşünüyor…',
      thought: 'Düşündü',
      thoughtFor: '{duration} düşündü'
    },
    checkboxGroup: {
      selectAll: 'Tümünü seç'
    },
    colorMode: {
      dark: 'Koyu',
      label: 'Renk modu',
      light: 'Açık',
      switchToDark: 'Koyu moda geç',
      switchToLight: 'Açık moda geç',
      system: 'Sistem'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Mavi',
      brightness: 'Parlaklık',
      chroma: 'Kroma',
      chromaLightness: 'Kroma ve açıklık',
      green: 'Yeşil',
      hue: 'Ton',
      lightness: 'Açıklık',
      red: 'Kırmızı',
      redGreen: 'Kırmızı ve yeşil',
      saturation: 'Doygunluk',
      saturationBrightness: 'Doygunluk ve parlaklık',
      saturationLightness: 'Doygunluk ve açıklık'
    },
    command: {
      back: 'Geri',
      close: 'Kapat',
      filterPlaceholder: 'Bir komut yazın veya arama yapın…',
      loading: 'Yükleniyor',
      noData: 'Veri yok',
      noMatch: 'Eşleşen veri yok',
      pending: 'Yükleniyor',
      results: '{count} sonuç'
    },
    contentSearch: {
      links: 'Bağlantılar',
      search: 'Sonuçlar',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Ara…'
    },
    pageCard: {
      link: 'Kart bağlantısı'
    },
    pageFeature: {
      link: 'Özellik bağlantısı'
    },
    pageToc: {
      title: 'Bu sayfada'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Ara…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Kenar çubuğunu daralt',
      expand: 'Kenar çubuğunu genişlet'
    },
    dashboardSidebarToggle: {
      close: 'Kenar çubuğunu kapat',
      open: 'Kenar çubuğunu aç'
    },
    drawer: {
      close: 'Kapat',
      pending: 'Yükleniyor',
      resize: 'Yeniden boyutlandır'
    },
    editorDragHandle: {
      label: 'Taşımak için sürükleyin'
    },
    editorEmojiMenu: {
      label: 'Emojiler'
    },
    editorMentionMenu: {
      label: 'Bahsetmeler'
    },
    editorSuggestionMenu: {
      label: 'Öneriler'
    },
    error: {
      clear: 'Ana sayfaya dön'
    },
    fileInput: {
      removeFile: '{filename} kaldır'
    },
    header: {
      close: 'Menüyü kapat',
      open: 'Menüyü aç'
    },
    datePicker: {
      clear: 'Tarihi temizle',
      trigger: 'Tarih seç',
      triggerRange: 'Tarihleri seç'
    },
    combobox: {
      clear: 'Temizle',
      create: '"{label}" oluştur',
      filterPlaceholder: 'Ara…',
      loading: 'Yükleniyor',
      noData: 'Veri yok',
      noMatch: 'Eşleşen veri yok',
      remove: '{label} kaldır',
      removed: '{label} kaldırıldı',
      results: '{count} sonuç',
      selectAll: 'Tümünü seç',
      trigger: 'Seçenekleri göster'
    },
    input: {
      clear: 'Temizle'
    },
    numberInput: {
      decrement: 'Azalt',
      increment: 'Arttır',
      roledescription: 'sayı alanı'
    },
    rating: {
      rate: '{length} üzerinden {value} puan ver',
      rated: '{length} üzerinden {value} puan aldı'
    },
    resizable: {
      resize: 'Yeniden boyutlandır'
    },
    menu: {
      pending: 'Yükleniyor'
    },
    navigationMenu: {
      more: 'Diğer {label} sayfaları'
    },
    listbox: {
      noData: 'Veri yok'
    },
    localeSelect: {
      label: 'Dil'
    },
    dialog: {
      close: 'Kapat',
      pending: 'Yükleniyor'
    },
    pagination: {
      first: 'İlk sayfa',
      label: 'sayfalama',
      last: 'Son sayfa',
      next: 'Sonraki sayfa',
      page: 'Sayfa {page}',
      prev: 'Önceki sayfa'
    },
    passwordInput: {
      show: 'Şifreyi göster'
    },
    pricingTable: {
      caption: 'Fiyat planlarını karşılaştır',
      included: 'Dahil',
      notIncluded: 'Dahil değil'
    },
    prose: {
      card: {
        link: 'Kart bağlantısı'
      },
      codeCollapse: {
        closeText: 'daralt',
        label: '{name} {text}',
        name: 'Kodu',
        openText: 'genişlet'
      },
      collapsible: {
        closeText: 'gizle',
        label: '{name} {text}',
        name: 'Özellikleri',
        openText: 'göster'
      },
      field: {
        required: 'zorunlu'
      },
      pre: {
        copy: 'Kodu panoya kopyala'
      },
      prompt: {
        copy: 'İstemi kopyala',
        openIn: '{name} içinde aç'
      }
    },
    sidebar: {
      close: 'Kapat',
      title: 'Gezinme',
      toggle: 'Aç/kapat'
    },
    select: {
      clear: 'Temizle',
      filterPlaceholder: 'Ara…',
      loading: 'Yükleniyor',
      more: '{count} daha',
      noData: 'Veri yok',
      noMatch: 'Eşleşen veri yok',
      results: '{count} sonuç',
      selectAll: 'Tümünü seç'
    },
    skeleton: {
      label: 'yükleniyor'
    },
    slider: {
      max: 'Maksimum',
      min: 'Minimum',
      thumb: 'Kaydırıcı',
      value: '{index}. değer (toplam {total})'
    },
    stepper: {
      announcement: 'Adım {step}/{total}',
      label: 'ilerleme'
    },
    table: {
      noData: 'Veri yok'
    },
    toast: {
      close: 'Kapat'
    },
    toaster: {
      region: 'Bildirimler',
      viewport: 'Bildirimler ({hotkey})'
    },
    tree: {
      collapsed: 'Daraltıldı',
      expanded: 'Genişletildi',
      loadFailed: '{label} yüklenemedi.',
      loading: 'Yükleniyor',
      pending: 'Yükleniyor'
    },
    triggerMenu: {
      loading: 'Yükleniyor',
      noMatch: 'Eşleşen veri yok',
      pending: 'Yükleniyor',
      results: '{count} sonuç'
    }
  }
})
