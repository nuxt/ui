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
      hidePassword: 'Şifreyi gizle',
      showPassword: 'Şifreyi göster',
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
    breadcrumb: {
      label: 'içerik haritası'
    },
    button: {
      pending: 'Yükleniyor'
    },
    calendar: {
      label: 'Etkinlik tarihi',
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
      light: 'Açık',
      switchToDark: 'Koyu moda geç',
      switchToLight: 'Açık moda geç',
      system: 'Sistem'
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
    pageToc: {
      title: 'Bu sayfada'
    },
    dropdownMenu: {
      filterPlaceholder: 'Ara…',
      noMatch: 'Eşleşen veri yok'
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
    dateInput: {
      day: 'gün',
      dayPeriod: 'ÖÖ/ÖS',
      empty: 'Boş',
      era: 'çağ',
      hour: 'saat',
      minute: 'dakika',
      month: 'ay',
      second: 'saniye',
      timeZoneName: 'saat dilimi',
      year: 'yıl'
    },
    combobox: {
      clear: 'Temizle',
      create: '"{label}" oluştur',
      filterPlaceholder: 'Ara…',
      loading: 'Yükleniyor',
      noData: 'Veri yok',
      noMatch: 'Eşleşen veri yok',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: '{length} üzerinden {value} puan ver'
    },
    timeInput: {
      dayPeriod: 'ÖÖ/ÖS',
      hour: 'saat',
      minute: 'dakika',
      second: 'saniye',
      timeZoneName: 'saat dilimi'
    },
    menu: {
      pending: 'Yükleniyor'
    },
    listbox: {
      noData: 'Veri yok'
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
    otpInput: {
      input: 'PIN kodu, {index}. karakter (toplam {length})'
    },
    pricingTable: {
      caption: 'Fiyat planlarını karşılaştır'
    },
    prose: {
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
      toggle: 'Aç/kapat'
    },
    select: {
      clear: 'Temizle',
      filterPlaceholder: 'Ara…',
      loading: 'Yükleniyor',
      more: '{count} more',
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
      label: 'Bildirim',
      viewport: 'Bildirimler ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Yükleniyor',
      pending: 'Yükleniyor'
    }
  }
})
