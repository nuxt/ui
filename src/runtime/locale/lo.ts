import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'ລາວ',
  code: 'lo',
  messages: {
    alert: {
      close: 'ປິດ'
    },
    alertDialog: {
      cancel: 'ຍົກເລີກ',
      confirm: 'ດຳເນີນການຕໍ່',
      pending: 'ກຳລັງໂຫຼດ'
    },
    authForm: {
      submit: 'ດຳເນີນການຕໍ່'
    },
    autocomplete: {
      clear: 'ລ້າງ',
      loading: 'ກຳລັງໂຫຼດ',
      noData: 'ບໍ່ມີຂໍ້ມູນ',
      noMatch: 'ບໍ່ພົບຂໍ້ມູນທີ່ກົງກັນ',
      results: 'ຜົນໄດ້ຮັບ {count}',
      trigger: 'ສະແດງຕົວເລືອກ'
    },
    banner: {
      close: 'ປິດ'
    },
    blogPost: {
      link: 'ລິ້ງໂພສ'
    },
    breadcrumb: {
      label: 'ເສັ້ນທາງນຳທາງ'
    },
    button: {
      pending: 'ກຳລັງໂຫຼດ'
    },
    calendar: {
      monthPicker: 'ຕົວເລືອກເດືອນ',
      nextMonth: 'ເດືອນໜ້າ',
      nextYear: 'ປີໜ້າ',
      prevMonth: 'ເດືອນກ່ອນ',
      prevYear: 'ປີກ່ອນ',
      yearPicker: 'ຕົວເລືອກປີ'
    },
    carousel: {
      dots: 'ເລືອກສະໄລ້ທີ່ຈະສະແດງ',
      next: 'ຕໍ່ໄປ',
      prev: 'ກ່ອນໜ້າ',
      roledescription: 'ຄາຣູເຊວ',
      slide: 'ສະໄລ້',
      slideLabel: '{slide} ຈາກ {total}'
    },
    changelogVersion: {
      link: 'ລິ້ງເວີຊັນ'
    },
    chart: {
      label: 'ແຜນພູມ'
    },
    chatAttachment: {
      uploading: 'ກຳລັງອັບໂຫຼດ',
      error: 'ອັບໂຫຼດບໍ່ສຳເລັດ'
    },
    chatMessages: {
      autoScroll: 'ເລື່ອນລົງລຸ່ມສຸດ'
    },
    chatPrompt: {
      placeholder: 'ພິມຂໍ້ຄວາມຂອງທ່ານທີ່ນີ້…',
      queue: 'ຂໍ້ຄວາມທີ່ລໍຖ້າ',
      sendNow: 'ສົ່ງດຽວນີ້',
      edit: 'ແກ້ໄຂ',
      remove: 'ລຶບອອກ'
    },
    chatPromptSubmit: {
      label: 'ສົ່ງຄຳສັ່ງ',
      reload: 'ລອງໃໝ່',
      stop: 'ຢຸດການສ້າງ'
    },
    chatReasoning: {
      thinking: 'ກຳລັງຄິດ…',
      thought: 'ຄິດແລ້ວ',
      thoughtFor: 'ຄິດເປັນເວລາ {duration}'
    },
    checkboxGroup: {
      selectAll: 'ເລືອກທັງໝົດ'
    },
    colorMode: {
      dark: 'ມືດ',
      label: 'ໂໝດສີ',
      light: 'ແຈ້ງ',
      switchToDark: 'ປ່ຽນເປັນໂຫມດມືດ',
      switchToLight: 'ປ່ຽນເປັນໂຫມດແຈ້ງ',
      system: 'ລະບົບ'
    },
    colorPicker: {
      alpha: 'ອັລຟາ',
      blue: 'ສີຟ້າ',
      brightness: 'ຄວາມແຈ້ງ',
      chroma: 'ໂຄຣມາ',
      chromaLightness: 'ໂຄຣມາ ແລະ ຄວາມສະຫວ່າງ',
      green: 'ສີຂຽວ',
      hue: 'ໂທນສີ',
      lightness: 'ຄວາມສະຫວ່າງ',
      red: 'ສີແດງ',
      redGreen: 'ສີແດງ ແລະ ສີຂຽວ',
      saturation: 'ຄວາມອີ່ມຕົວ',
      saturationBrightness: 'ຄວາມອີ່ມຕົວ ແລະ ຄວາມແຈ້ງ',
      saturationLightness: 'ຄວາມອີ່ມຕົວ ແລະ ຄວາມສະຫວ່າງ'
    },
    command: {
      back: 'ກັບຄືນ',
      close: 'ປິດ',
      filterPlaceholder: 'ພິມຄຳສັ່ງ ຫຼື ຄົ້ນຫາ…',
      loading: 'ກຳລັງໂຫຼດ',
      noData: 'ບໍ່ມີຂໍ້ມູນ',
      noMatch: 'ບໍ່ພົບຂໍ້ມູນທີ່ກົງກັນ',
      pending: 'ກຳລັງໂຫຼດ',
      results: 'ຜົນໄດ້ຮັບ {count}'
    },
    contentSearch: {
      links: 'ລິ້ງ',
      search: 'ຜົນໄດ້ຮັບ',
      theme: 'ທີມ'
    },
    contentSearchButton: {
      label: 'ຄົ້ນຫາ…'
    },
    pageCard: {
      link: 'ລິ້ງບັດ'
    },
    pageFeature: {
      link: 'ລິ້ງຄຸນສົມບັດ'
    },
    pageToc: {
      title: 'ໃນໜ້ານີ້'
    },
    dashboardSearch: {
      theme: 'ທີມ'
    },
    dashboardSearchButton: {
      label: 'ຄົ້ນຫາ…'
    },
    dashboardSidebarCollapse: {
      collapse: 'ຫຍໍ້ແຖບດ້ານຂ້າງ',
      expand: 'ຂະຫຍາຍແຖບດ້ານຂ້າງ'
    },
    dashboardSidebarToggle: {
      close: 'ປິດແຖບດ້ານຂ້າງ',
      open: 'ເປີດແຖບດ້ານຂ້າງ'
    },
    drawer: {
      close: 'ປິດ',
      pending: 'ກຳລັງໂຫຼດ',
      resize: 'ປັບຂະໜາດ'
    },
    editorDragHandle: {
      label: 'ລາກເພື່ອຍ້າຍ'
    },
    editorEmojiMenu: {
      label: 'ອີໂມຈິ'
    },
    editorMentionMenu: {
      label: 'ການກ່າວເຖິງ'
    },
    editorSuggestionMenu: {
      label: 'ຄຳແນະນຳ'
    },
    error: {
      clear: 'ກັບໄປໜ້າຫຼັກ'
    },
    fileInput: {
      removeFile: 'ລົບ {filename}'
    },
    header: {
      close: 'ປິດເມນູ',
      open: 'ເປີດເມນູ'
    },
    datePicker: {
      clear: 'ລ້າງວັນທີ',
      trigger: 'ເລືອກວັນທີ',
      triggerRange: 'ເລືອກຊ່ວງວັນທີ'
    },
    combobox: {
      clear: 'ລ້າງ',
      create: 'ສ້າງ "{label}"',
      filterPlaceholder: 'ຄົ້ນຫາ…',
      loading: 'ກຳລັງໂຫຼດ',
      noData: 'ບໍ່ມີຂໍ້ມູນ',
      noMatch: 'ບໍ່ພົບຂໍ້ມູນທີ່ກົງກັນ',
      remove: 'ລຶບ {label} ອອກ',
      removed: 'ລຶບ {label} ອອກແລ້ວ',
      results: 'ຜົນໄດ້ຮັບ {count}',
      selectAll: 'ເລືອກທັງໝົດ',
      trigger: 'ສະແດງຕົວເລືອກ'
    },
    input: {
      clear: 'ລ້າງ'
    },
    numberInput: {
      decrement: 'ຫຼຸດລົງ',
      increment: 'ເພີ່ມຂຶ້ນ',
      roledescription: 'ຊ່ອງຕົວເລກ'
    },
    rating: {
      rate: 'ໃຫ້ຄະແນນ {value} ຈາກ {length}',
      rated: 'ໄດ້ຄະແນນ {value} ຈາກ {length}'
    },
    resizable: {
      resize: 'ປັບຂະໜາດ'
    },
    menu: {
      pending: 'ກຳລັງໂຫຼດ'
    },
    navigationMenu: {
      more: 'ໜ້າ {label} ເພີ່ມເຕີມ'
    },
    listbox: {
      noData: 'ບໍ່ມີຂໍ້ມູນ'
    },
    localeSelect: {
      label: 'ພາສາ'
    },
    dialog: {
      close: 'ປິດ',
      pending: 'ກຳລັງໂຫຼດ'
    },
    pagination: {
      first: 'ໜ້າທຳອິດ',
      label: 'ການແບ່ງໜ້າ',
      last: 'ໜ້າສຸດທ້າຍ',
      next: 'ໜ້າຕໍ່ໄປ',
      page: 'ໜ້າ {page}',
      prev: 'ໜ້າກ່ອນໜ້າ'
    },
    passwordInput: {
      show: 'ສະແດງລະຫັດຜ່ານ'
    },
    pricingTable: {
      caption: 'ປຽບທຽບແພັກເກັດລາຄາ',
      included: 'ລວມຢູ່',
      notIncluded: 'ບໍ່ລວມ'
    },
    prose: {
      card: {
        link: 'ລິ້ງບັດ'
      },
      codeCollapse: {
        closeText: 'ຫຍໍ້',
        label: '{text} {name}',
        name: 'ໂຄ້ດ',
        openText: 'ຂະຫຍາຍ'
      },
      collapsible: {
        closeText: 'ເຊື່ອງ',
        label: '{text} {name}',
        name: 'ຄຸນສົມບັດ',
        openText: 'ສະແດງ'
      },
      field: {
        required: 'ຈຳເປັນ'
      },
      pre: {
        copy: 'ຄັດລອກໂຄ້ດ'
      },
      prompt: {
        copy: 'ຄັດລອກຄຳສັ່ງ',
        openIn: 'ເປີດໃນ {name}'
      }
    },
    sidebar: {
      close: 'ປິດ',
      title: 'ການນຳທາງ',
      toggle: 'ສະລັບ'
    },
    select: {
      clear: 'ລ້າງ',
      filterPlaceholder: 'ຄົ້ນຫາ…',
      loading: 'ກຳລັງໂຫຼດ',
      more: 'ອີກ {count}',
      noData: 'ບໍ່ມີຂໍ້ມູນ',
      noMatch: 'ບໍ່ພົບຂໍ້ມູນທີ່ກົງກັນ',
      results: 'ຜົນໄດ້ຮັບ {count}',
      selectAll: 'ເລືອກທັງໝົດ'
    },
    skeleton: {
      label: 'ກຳລັງໂຫຼດ'
    },
    slider: {
      max: 'ສູງສຸດ',
      min: 'ຕ່ຳສຸດ',
      thumb: 'ຕົວເລື່ອນ',
      value: 'ຄ່າທີ {index} ຈາກ {total}'
    },
    stepper: {
      announcement: 'ຂັ້ນຕອນທີ {step} ຈາກ {total}',
      label: 'ຄວາມຄືບໜ້າ'
    },
    table: {
      noData: 'ບໍ່ມີຂໍ້ມູນ'
    },
    toast: {
      close: 'ປິດ'
    },
    toaster: {
      region: 'ການແຈ້ງເຕືອນ',
      viewport: 'ການແຈ້ງເຕືອນ ({hotkey})'
    },
    tree: {
      collapsed: 'ຫຍໍ້ແລ້ວ',
      expanded: 'ຂະຫຍາຍແລ້ວ',
      loadFailed: 'ບໍ່ສາມາດໂຫຼດ {label} ໄດ້.',
      loading: 'ກຳລັງໂຫຼດ',
      pending: 'ກຳລັງໂຫຼດ'
    },
    triggerMenu: {
      loading: 'ກຳລັງໂຫຼດ',
      noMatch: 'ບໍ່ພົບຂໍ້ມູນທີ່ກົງກັນ',
      pending: 'ກຳລັງໂຫຼດ',
      results: 'ຜົນໄດ້ຮັບ {count}'
    }
  }
})
