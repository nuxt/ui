import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Melayu',
  code: 'ms',
  messages: {
    alert: {
      close: 'Tutup'
    },
    authForm: {
      hidePassword: 'Sembunyikan kata laluan',
      showPassword: 'Tunjukkan kata laluan',
      submit: 'Teruskan'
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
    colorMode: {
      dark: 'Gelap',
      light: 'Cerah',
      switchToDark: 'Tukar ke mod gelap',
      switchToLight: 'Tukar ke mod cerah',
      system: 'Sistem'
    },
    commandPalette: {
      back: 'Kembali',
      close: 'Tutup',
      filterPlaceholder: 'Taip arahan atau carian…',
      noData: 'Tiada data',
      noMatch: 'Tiada data yang sepadan',
      results: 'Keputusan'
    },
    contentSearch: {
      links: 'Pautan',
      search: 'Keputusan',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Cari…'
    },
    contentToc: {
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
      close: 'Tutup'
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
    fileUpload: {
      removeFile: 'Buang {filename}'
    },
    header: {
      close: 'Tutup menu',
      open: 'Buka menu'
    },
    inputDate: {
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
    inputMenu: {
      create: 'Cipta "{label}"',
      noData: 'Tiada data',
      noMatch: 'Tiada data yang sepadan',
      trigger: 'Tunjukkan pilihan'
    },
    inputNumber: {
      decrement: 'Kurangkan',
      increment: 'Naikkan',
      roledescription: 'medan nombor'
    },
    inputRating: {
      rate: 'Beri nilai {value} daripada {length}'
    },
    inputTime: {
      dayPeriod: 'AM/PM',
      hour: 'jam',
      minute: 'minit',
      second: 'saat',
      timeZoneName: 'zon waktu'
    },
    listbox: {
      filterPlaceholder: 'Cari…',
      noData: 'Tiada data',
      noMatch: 'Tiada data yang sepadan'
    },
    modal: {
      close: 'Tutup'
    },
    pagination: {
      first: 'Halaman pertama',
      label: 'penomboran halaman',
      last: 'Halaman terakhir',
      next: 'Halaman seterusnya',
      page: 'Halaman {page}',
      prev: 'Halaman sebelumnya'
    },
    pinInput: {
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
      noData: 'Tiada data',
      noMatch: 'Tiada data yang sepadan',
      results: '{count} keputusan'
    },
    skeleton: {
      label: 'memuatkan'
    },
    slideover: {
      close: 'Tutup'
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
    }
  }
})
