import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Bahasa Indonesia',
  code: 'id',
  messages: {
    alert: {
      close: 'Tutup'
    },
    alertDialog: {
      cancel: 'Batal',
      confirm: 'Lanjutkan',
      pending: 'Memuat'
    },
    authForm: {
      submit: 'Lanjutkan'
    },
    autocomplete: {
      clear: 'Hapus',
      loading: 'Memuat',
      noData: 'Tidak ada data',
      noMatch: 'Tidak ada data yang cocok',
      results: '{count} hasil',
      trigger: 'Tampilkan opsi'
    },
    banner: {
      close: 'Tutup'
    },
    blogPost: {
      link: 'Tautan postingan'
    },
    breadcrumb: {
      label: 'jejak navigasi'
    },
    button: {
      pending: 'Memuat'
    },
    calendar: {
      monthPicker: 'Pemilih bulan',
      nextMonth: 'Bulan berikutnya',
      nextYear: 'Tahun berikutnya',
      prevMonth: 'Bulan sebelumnya',
      prevYear: 'Tahun sebelumnya',
      yearPicker: 'Pemilih tahun'
    },
    carousel: {
      dots: 'Pilih slide untuk ditampilkan',
      next: 'Berikutnya',
      prev: 'Sebelumnya',
      roledescription: 'korsel',
      slide: 'slide',
      slideLabel: '{slide} dari {total}'
    },
    changelogVersion: {
      link: 'Tautan versi'
    },
    chart: {
      label: 'Grafik'
    },
    chatAttachment: {
      uploading: 'Mengunggah',
      error: 'Gagal mengunggah'
    },
    chatMessages: {
      autoScroll: 'Gulir ke bawah'
    },
    chatPrompt: {
      placeholder: 'Tulis pesan Anda di sini…',
      queue: 'Pesan dalam antrean',
      sendNow: 'Kirim sekarang',
      edit: 'Edit',
      remove: 'Hapus'
    },
    chatPromptSubmit: {
      label: 'Kirim',
      reload: 'Coba lagi',
      stop: 'Hentikan pembuatan'
    },
    chatReasoning: {
      thinking: 'Berpikir…',
      thought: 'Telah berpikir',
      thoughtFor: 'Berpikir selama {duration}'
    },
    checkboxGroup: {
      selectAll: 'Pilih semua'
    },
    colorMode: {
      dark: 'Gelap',
      label: 'Mode warna',
      light: 'Terang',
      switchToDark: 'Beralih ke mode gelap',
      switchToLight: 'Beralih ke mode terang',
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
      lightness: 'Terang',
      red: 'Merah',
      redGreen: 'Merah dan hijau',
      saturation: 'Saturasi',
      saturationBrightness: 'Saturasi dan kecerahan',
      saturationLightness: 'Saturasi dan terang'
    },
    command: {
      back: 'Kembali',
      close: 'Tutup',
      filterPlaceholder: 'Ketik perintah atau cari…',
      loading: 'Memuat',
      noData: 'Tidak ada data',
      noMatch: 'Tidak ada data yang cocok',
      pending: 'Memuat',
      results: '{count} hasil'
    },
    contentSearch: {
      links: 'Tautan',
      search: 'Hasil',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Cari…'
    },
    pageCard: {
      link: 'Tautan kartu'
    },
    pageFeature: {
      link: 'Tautan fitur'
    },
    pageToc: {
      title: 'Pada halaman ini'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Cari…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Ciutkan sidebar',
      expand: 'Perluas sidebar'
    },
    dashboardSidebarToggle: {
      close: 'Tutup sidebar',
      open: 'Buka sidebar'
    },
    drawer: {
      close: 'Tutup',
      pending: 'Memuat',
      resize: 'Ubah ukuran'
    },
    editorDragHandle: {
      label: 'Seret untuk memindahkan'
    },
    editorEmojiMenu: {
      label: 'Emoji'
    },
    editorMentionMenu: {
      label: 'Sebutan'
    },
    editorSuggestionMenu: {
      label: 'Saran'
    },
    error: {
      clear: 'Kembali ke beranda'
    },
    fileInput: {
      removeFile: 'Hapus {filename}'
    },
    header: {
      close: 'Tutup menu',
      open: 'Buka menu'
    },
    datePicker: {
      clear: 'Hapus tanggal',
      trigger: 'Pilih tanggal',
      triggerRange: 'Pilih rentang tanggal'
    },
    combobox: {
      clear: 'Hapus',
      create: 'Buat "{label}"',
      filterPlaceholder: 'Cari…',
      loading: 'Memuat',
      noData: 'Tidak ada data',
      noMatch: 'Tidak ada data yang cocok',
      remove: 'Hapus {label}',
      removed: '{label} dihapus',
      results: '{count} hasil',
      selectAll: 'Pilih semua',
      trigger: 'Tampilkan opsi'
    },
    input: {
      clear: 'Hapus'
    },
    numberInput: {
      decrement: 'Kurangi',
      increment: 'Tambah',
      roledescription: 'bidang angka'
    },
    rating: {
      rate: 'Beri nilai {value} dari {length}',
      rated: 'Dinilai {value} dari {length}'
    },
    resizable: {
      resize: 'Ubah ukuran'
    },
    menu: {
      pending: 'Memuat'
    },
    navigationMenu: {
      more: 'Halaman {label} lainnya'
    },
    listbox: {
      noData: 'Tidak ada data'
    },
    localeSelect: {
      label: 'Bahasa'
    },
    dialog: {
      close: 'Tutup',
      pending: 'Memuat'
    },
    pagination: {
      first: 'Halaman pertama',
      label: 'navigasi halaman',
      last: 'Halaman terakhir',
      next: 'Halaman selanjutnya',
      page: 'Halaman {page}',
      prev: 'Halaman sebelumnya'
    },
    passwordInput: {
      show: 'Tampilkan kata sandi'
    },
    pricingTable: {
      caption: 'Perbandingan Harga',
      included: 'Termasuk',
      notIncluded: 'Tidak termasuk'
    },
    prose: {
      card: {
        link: 'Tautan kartu'
      },
      codeCollapse: {
        closeText: 'Ciutkan',
        label: '{text} {name}',
        name: 'kode',
        openText: 'Perluas'
      },
      collapsible: {
        closeText: 'Sembunyikan',
        label: '{text} {name}',
        name: 'properti',
        openText: 'Tampilkan'
      },
      field: {
        required: 'wajib'
      },
      pre: {
        copy: 'Salin kode ke clipboard'
      },
      prompt: {
        copy: 'Salin prompt',
        openIn: 'Buka di {name}'
      }
    },
    sidebar: {
      close: 'Tutup',
      title: 'Navigasi',
      toggle: 'Alihkan'
    },
    select: {
      clear: 'Hapus',
      filterPlaceholder: 'Cari…',
      loading: 'Memuat',
      more: '{count} lainnya',
      noData: 'Tidak ada data',
      noMatch: 'Tidak ada data yang cocok',
      results: '{count} hasil',
      selectAll: 'Pilih semua'
    },
    skeleton: {
      label: 'memuat'
    },
    slider: {
      max: 'Maksimum',
      min: 'Minimum',
      thumb: 'Penggeser',
      value: 'Nilai {index} dari {total}'
    },
    stepper: {
      announcement: 'Langkah {step} dari {total}',
      label: 'kemajuan'
    },
    table: {
      noData: 'Tidak ada data'
    },
    toast: {
      close: 'Tutup'
    },
    toaster: {
      region: 'Notifikasi',
      viewport: 'Notifikasi ({hotkey})'
    },
    tree: {
      collapsed: 'Diciutkan',
      expanded: 'Diperluas',
      loadFailed: 'Tidak dapat memuat {label}.',
      loading: 'Memuat',
      pending: 'Memuat'
    },
    triggerMenu: {
      loading: 'Memuat',
      noMatch: 'Tidak ada data yang cocok',
      pending: 'Memuat',
      results: '{count} hasil'
    }
  }
})
