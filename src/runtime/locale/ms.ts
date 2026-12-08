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
      hidePassword: 'Sembunyikan kata laluan',
      showPassword: 'Tunjukkan kata laluan',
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
    breadcrumb: {
      label: 'jejak navigasi'
    },
    button: {
      pending: 'Memuatkan'
    },
    calendar: {
      label: 'Tarikh acara',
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
      light: 'Cerah',
      switchToDark: 'Tukar ke mod gelap',
      switchToLight: 'Tukar ke mod cerah',
      system: 'Sistem'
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
    pageToc: {
      title: 'Di halaman ini'
    },
    dropdownMenu: {
      filterPlaceholder: 'Cari…',
      noMatch: 'Tiada data yang sepadan'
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
    dateInput: {
      day: 'hari',
      dayPeriod: 'AM/PM',
      empty: 'Kosong',
      era: 'era',
      hour: 'jam',
      minute: 'minit',
      month: 'bulan',
      second: 'saat',
      timeZoneName: 'zon waktu',
      year: 'tahun'
    },
    combobox: {
      clear: 'Kosongkan',
      create: 'Cipta "{label}"',
      filterPlaceholder: 'Cari…',
      loading: 'Memuatkan',
      noData: 'Tiada data',
      noMatch: 'Tiada data yang sepadan',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Beri nilai {value} daripada {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'jam',
      minute: 'minit',
      second: 'saat',
      timeZoneName: 'zon waktu'
    },
    menu: {
      pending: 'Memuatkan'
    },
    listbox: {
      noData: 'Tiada data'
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
    otpInput: {
      input: 'kod PIN, aksara {index} daripada {length}'
    },
    pricingTable: {
      caption: 'Perbandingan pelan harga'
    },
    prose: {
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
      toggle: 'Togol'
    },
    select: {
      clear: 'Kosongkan',
      filterPlaceholder: 'Cari…',
      loading: 'Memuatkan',
      more: '{count} more',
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
      label: 'Pemberitahuan',
      viewport: 'Pemberitahuan ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Memuatkan',
      pending: 'Memuatkan'
    }
  }
})
