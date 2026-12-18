import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Melayu',
  code: 'ms',
  messages: {
    alert: {
      close: 'Tutup'
    },
    alertDialog: {
      cancel: 'Batal',
      confirm: 'Teruskan',
      pending: 'Memuatkan'
    },
    authForm: {
      submit: 'Teruskan'
    },
    autocomplete: {
      clear: 'Kosongkan',
      loading: 'Memuatkan',
      noData: 'Tiada data',
      noMatch: 'Tiada data yang sepadan',
      results: '{count} keputusan',
      trigger: 'Tunjukkan pilihan'
    },
    banner: {
      close: 'Tutup'
    },
    blogPost: {
      link: 'Pautan siaran'
    },
    breadcrumb: {
      label: 'jejak navigasi'
    },
    button: {
      pending: 'Memuatkan'
    },
    calendar: {
      monthPicker: 'Pemilih bulan',
      nextMonth: 'Bulan seterusnya',
      nextYear: 'Tahun seterusnya',
      prevMonth: 'Bulan sebelumnya',
      prevYear: 'Tahun sebelumnya',
      yearPicker: 'Pemilih tahun'
    },
    carousel: {
      dots: 'Pilih slaid untuk dipaparkan',
      next: 'Seterusnya',
      prev: 'Sebelumnya',
      roledescription: 'karusel',
      slide: 'slaid',
      slideLabel: '{slide} daripada {total}'
    },
    changelogVersion: {
      link: 'Pautan versi'
    },
    chart: {
      label: 'Carta'
    },
    chatAttachment: {
      uploading: 'Memuat naik',
      error: 'Gagal memuat naik'
    },
    chatMessages: {
      autoScroll: 'Tatal ke bawah'
    },
    chatPrompt: {
      placeholder: 'Taip mesej anda di sini…',
      queue: 'Mesej dalam baris gilir',
      sendNow: 'Hantar sekarang',
      edit: 'Sunting',
      remove: 'Alih keluar'
    },
    chatPromptSubmit: {
      label: 'Hantar mesej',
      reload: 'Cuba lagi',
      stop: 'Hentikan penjanaan'
    },
    chatReasoning: {
      thinking: 'Berfikir…',
      thought: 'Telah berfikir',
      thoughtFor: 'Berfikir selama {duration}'
    },
    checkboxGroup: {
      selectAll: 'Pilih semua'
    },
    colorMode: {
      dark: 'Gelap',
      label: 'Mod warna',
      light: 'Cerah',
      switchToDark: 'Tukar ke mod gelap',
      switchToLight: 'Tukar ke mod cerah',
      system: 'Sistem'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Biru',
      brightness: 'Kecerahan',
      chroma: 'Kroma',
      chromaLightness: 'Kroma dan kecerahan',
      green: 'Hijau',
      hue: 'Rona',
      lightness: 'Kecerahan cahaya',
      red: 'Merah',
      redGreen: 'Merah dan hijau',
      saturation: 'Ketepuan',
      saturationBrightness: 'Ketepuan dan kecerahan',
      saturationLightness: 'Ketepuan dan kecerahan cahaya'
    },
    command: {
      back: 'Kembali',
      close: 'Tutup',
      filterPlaceholder: 'Taip arahan atau carian…',
      loading: 'Memuatkan',
      noData: 'Tiada data',
      noMatch: 'Tiada data yang sepadan',
      pending: 'Memuatkan',
      results: '{count} keputusan'
    },
    contentSearch: {
      links: 'Pautan',
      search: 'Keputusan',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Cari…'
    },
    pageCard: {
      link: 'Pautan kad'
    },
    pageFeature: {
      link: 'Pautan ciri'
    },
    pageToc: {
      title: 'Di halaman ini'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Cari…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Runtuhkan bar sisi',
      expand: 'Kembangkan bar sisi'
    },
    dashboardSidebarToggle: {
      close: 'Tutup bar sisi',
      open: 'Buka bar sisi'
    },
    drawer: {
      close: 'Tutup',
      pending: 'Memuatkan',
      resize: 'Ubah saiz'
    },
    editorDragHandle: {
      label: 'Seret untuk alih'
    },
    editorEmojiMenu: {
      label: 'Emoji'
    },
    editorMentionMenu: {
      label: 'Sebutan'
    },
    editorSuggestionMenu: {
      label: 'Cadangan'
    },
    error: {
      clear: 'Kembali ke laman utama'
    },
    fileInput: {
      removeFile: 'Buang {filename}'
    },
    header: {
      close: 'Tutup menu',
      open: 'Buka menu'
    },
    datePicker: {
      clear: 'Kosongkan tarikh',
      trigger: 'Pilih tarikh',
      triggerRange: 'Pilih julat tarikh'
    },
    combobox: {
      clear: 'Kosongkan',
      create: 'Cipta "{label}"',
      filterPlaceholder: 'Cari…',
      loading: 'Memuatkan',
      noData: 'Tiada data',
      noMatch: 'Tiada data yang sepadan',
      remove: 'Alih keluar {label}',
      removed: '{label} dialih keluar',
      results: '{count} keputusan',
      selectAll: 'Pilih semua',
      trigger: 'Tunjukkan pilihan'
    },
    input: {
      clear: 'Kosongkan'
    },
    numberInput: {
      decrement: 'Kurangkan',
      increment: 'Naikkan',
      roledescription: 'medan nombor'
    },
    rating: {
      rate: 'Beri nilai {value} daripada {length}',
      rated: 'Dinilai {value} daripada {length}'
    },
    resizable: {
      resize: 'Ubah saiz'
    },
    menu: {
      pending: 'Memuatkan'
    },
    navigationMenu: {
      more: 'Lebih banyak halaman {label}'
    },
    listbox: {
      noData: 'Tiada data'
    },
    localeSelect: {
      label: 'Bahasa'
    },
    dialog: {
      close: 'Tutup',
      pending: 'Memuatkan'
    },
    pagination: {
      first: 'Halaman pertama',
      label: 'penomboran halaman',
      last: 'Halaman terakhir',
      next: 'Halaman seterusnya',
      page: 'Halaman {page}',
      prev: 'Halaman sebelumnya'
    },
    passwordInput: {
      show: 'Tunjukkan kata laluan'
    },
    pricingTable: {
      caption: 'Perbandingan pelan harga',
      included: 'Termasuk',
      notIncluded: 'Tidak termasuk'
    },
    prose: {
      card: {
        link: 'Pautan kad'
      },
      codeCollapse: {
        closeText: 'Runtuhkan',
        label: '{text} {name}',
        name: 'kod',
        openText: 'Kembangkan'
      },
      collapsible: {
        closeText: 'Sembunyikan',
        label: '{text} {name}',
        name: 'sifat',
        openText: 'Tunjukkan'
      },
      field: {
        required: 'wajib'
      },
      pre: {
        copy: 'Salin kod ke papan klip'
      },
      prompt: {
        copy: 'Salin gesaan',
        openIn: 'Buka dalam {name}'
      }
    },
    sidebar: {
      close: 'Tutup',
      title: 'Navigasi',
      toggle: 'Togol'
    },
    select: {
      clear: 'Kosongkan',
      filterPlaceholder: 'Cari…',
      loading: 'Memuatkan',
      more: '{count} lagi',
      noData: 'Tiada data',
      noMatch: 'Tiada data yang sepadan',
      results: '{count} keputusan',
      selectAll: 'Pilih semua'
    },
    skeleton: {
      label: 'memuatkan'
    },
    slider: {
      max: 'Maksimum',
      min: 'Minimum',
      thumb: 'Peluncur',
      value: 'Nilai {index} daripada {total}'
    },
    stepper: {
      announcement: 'Langkah {step} daripada {total}',
      label: 'kemajuan'
    },
    table: {
      noData: 'Tiada data'
    },
    toast: {
      close: 'Tutup'
    },
    toaster: {
      region: 'Pemberitahuan',
      viewport: 'Pemberitahuan ({hotkey})'
    },
    tree: {
      collapsed: 'Diruntuhkan',
      expanded: 'Dikembangkan',
      loadFailed: 'Tidak dapat memuatkan {label}.',
      loading: 'Memuatkan',
      pending: 'Memuatkan'
    },
    triggerMenu: {
      loading: 'Memuatkan',
      noMatch: 'Tiada data yang sepadan',
      pending: 'Memuatkan',
      results: '{count} keputusan'
    }
  }
})
