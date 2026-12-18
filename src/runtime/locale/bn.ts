import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'বাংলা',
  code: 'bn',
  messages: {
    alert: {
      close: 'বন্ধ করুন'
    },
    alertDialog: {
      cancel: 'বাতিল',
      confirm: 'চালিয়ে যান',
      pending: 'লোড হচ্ছে'
    },
    authForm: {
      submit: 'চালিয়ে যান'
    },
    autocomplete: {
      clear: 'মুছুন',
      loading: 'লোড হচ্ছে',
      noData: 'কোনো তথ্য নেই',
      noMatch: 'কোনো মিল পাওয়া যায়নি',
      results: '{count}টি ফলাফল',
      trigger: 'বিকল্পগুলি দেখান'
    },
    banner: {
      close: 'বন্ধ করুন'
    },
    blogPost: {
      link: 'পোস্টের লিংক'
    },
    breadcrumb: {
      label: 'ব্রেডক্রাম্ব'
    },
    button: {
      pending: 'লোড হচ্ছে'
    },
    calendar: {
      monthPicker: 'মাস নির্বাচক',
      nextMonth: 'পরবর্তী মাস',
      nextYear: 'পরবর্তী বছর',
      prevMonth: 'পূর্ববর্তী মাস',
      prevYear: 'পূর্ববর্তী বছর',
      yearPicker: 'বছর নির্বাচক'
    },
    carousel: {
      dots: 'প্রদর্শনের জন্য স্লাইড নির্বাচন করুন',
      next: 'পরবর্তী',
      prev: 'পূর্ববর্তী',
      roledescription: 'ক্যারোসেল',
      slide: 'স্লাইড',
      slideLabel: '{total} এর মধ্যে {slide}'
    },
    changelogVersion: {
      link: 'সংস্করণের লিংক'
    },
    chart: {
      label: 'চার্ট'
    },
    chatAttachment: {
      uploading: 'আপলোড হচ্ছে',
      error: 'আপলোড ব্যর্থ হয়েছে'
    },
    chatMessages: {
      autoScroll: 'নিচে স্ক্রোল করুন'
    },
    chatPrompt: {
      placeholder: 'এখানে আপনার বার্তা লিখুন…',
      queue: 'সারিতে থাকা বার্তা',
      sendNow: 'এখনই পাঠান',
      edit: 'সম্পাদনা করুন',
      remove: 'সরান'
    },
    chatPromptSubmit: {
      label: 'প্রেরণ করুন',
      reload: 'আবার চেষ্টা করুন',
      stop: 'তৈরি করা বন্ধ করুন'
    },
    chatReasoning: {
      thinking: 'ভাবছে…',
      thought: 'ভেবেছে',
      thoughtFor: '{duration} ভেবেছে'
    },
    checkboxGroup: {
      selectAll: 'সব নির্বাচন করুন'
    },
    colorMode: {
      dark: 'গাঢ়',
      label: 'রঙের মোড',
      light: 'হালকা',
      switchToDark: 'গাঢ় মোডে পরিবর্তন করুন',
      switchToLight: 'হালকা মোডে পরিবর্তন করুন',
      system: 'সিস্টেম'
    },
    colorPicker: {
      alpha: 'আলফা',
      blue: 'নীল',
      brightness: 'ব্রাইটনেস',
      chroma: 'ক্রোমা',
      chromaLightness: 'ক্রোমা ও উজ্জ্বলতা',
      green: 'সবুজ',
      hue: 'হিউ',
      lightness: 'লাইটনেস',
      red: 'লাল',
      redGreen: 'লাল ও সবুজ',
      saturation: 'স্যাচুরেশন',
      saturationBrightness: 'স্যাচুরেশন ও ব্রাইটনেস',
      saturationLightness: 'স্যাচুরেশন ও লাইটনেস'
    },
    command: {
      back: 'ফিরে যান',
      close: 'বন্ধ করুন',
      filterPlaceholder: 'কমান্ড টাইপ করুন বা অনুসন্ধান করুন…',
      loading: 'লোড হচ্ছে',
      noData: 'কোনো তথ্য নেই',
      noMatch: 'কোনো মিল পাওয়া যায়নি',
      pending: 'লোড হচ্ছে',
      results: '{count}টি ফলাফল'
    },
    contentSearch: {
      links: 'লিংকসমূহ',
      search: 'ফলাফল',
      theme: 'থিম'
    },
    contentSearchButton: {
      label: 'অনুসন্ধান করুন…'
    },
    pageCard: {
      link: 'কার্ডের লিংক'
    },
    pageFeature: {
      link: 'ফিচারের লিংক'
    },
    pageToc: {
      title: 'এই পৃষ্ঠায়'
    },
    dashboardSearch: {
      theme: 'থিম'
    },
    dashboardSearchButton: {
      label: 'অনুসন্ধান করুন…'
    },
    dashboardSidebarCollapse: {
      collapse: 'সাইডবার সংকুচিত করুন',
      expand: 'সাইডবার প্রসারিত করুন'
    },
    dashboardSidebarToggle: {
      close: 'সাইডবার বন্ধ করুন',
      open: 'সাইডবার খুলুন'
    },
    drawer: {
      close: 'বন্ধ করুন',
      pending: 'লোড হচ্ছে',
      resize: 'আকার পরিবর্তন'
    },
    editorDragHandle: {
      label: 'সরাতে টেনে আনুন'
    },
    editorEmojiMenu: {
      label: 'ইমোজি'
    },
    editorMentionMenu: {
      label: 'উল্লেখ'
    },
    editorSuggestionMenu: {
      label: 'পরামর্শ'
    },
    error: {
      clear: 'হোম পেজে ফিরে যান'
    },
    fileInput: {
      removeFile: '{filename} সরান'
    },
    header: {
      close: 'মেনু বন্ধ করুন',
      open: 'মেনু খুলুন'
    },
    datePicker: {
      clear: 'তারিখ মুছুন',
      trigger: 'তারিখ বেছে নিন',
      triggerRange: 'তারিখগুলি বেছে নিন'
    },
    combobox: {
      clear: 'মুছুন',
      create: '"{label}" তৈরি করুন',
      filterPlaceholder: 'অনুসন্ধান করুন…',
      loading: 'লোড হচ্ছে',
      noData: 'কোনো তথ্য নেই',
      noMatch: 'কোনো মিল পাওয়া যায়নি',
      remove: '{label} সরান',
      removed: '{label} সরানো হয়েছে',
      results: '{count}টি ফলাফল',
      selectAll: 'সব নির্বাচন করুন',
      trigger: 'বিকল্পগুলি দেখান'
    },
    input: {
      clear: 'মুছুন'
    },
    numberInput: {
      decrement: 'হ্রাস করুন',
      increment: 'বৃদ্ধি করুন',
      roledescription: 'সংখ্যা ক্ষেত্র'
    },
    rating: {
      rate: '{length}-এর মধ্যে {value} রেটিং দিন',
      rated: '{length}-এর মধ্যে {value} রেটিং পেয়েছে'
    },
    resizable: {
      resize: 'আকার পরিবর্তন'
    },
    menu: {
      pending: 'লোড হচ্ছে'
    },
    navigationMenu: {
      more: '{label}-এর আরও পৃষ্ঠা'
    },
    listbox: {
      noData: 'কোনো তথ্য নেই'
    },
    localeSelect: {
      label: 'ভাষা'
    },
    dialog: {
      close: 'বন্ধ করুন',
      pending: 'লোড হচ্ছে'
    },
    pagination: {
      first: 'প্রথম পৃষ্ঠা',
      label: 'পৃষ্ঠাঙ্কন',
      last: 'শেষ পৃষ্ঠা',
      next: 'পরবর্তী পৃষ্ঠা',
      page: 'পৃষ্ঠা {page}',
      prev: 'পূর্ববর্তী পৃষ্ঠা'
    },
    passwordInput: {
      show: 'পাসওয়ার্ড দেখান'
    },
    pricingTable: {
      caption: 'প্রাইসিং প্ল্যানের তুলনা',
      included: 'অন্তর্ভুক্ত',
      notIncluded: 'অন্তর্ভুক্ত নয়'
    },
    prose: {
      card: {
        link: 'কার্ডের লিংক'
      },
      codeCollapse: {
        closeText: 'সংকুচিত করুন',
        label: '{name} {text}',
        name: 'কোড',
        openText: 'প্রসারিত করুন'
      },
      collapsible: {
        closeText: 'লুকান',
        label: '{name} {text}',
        name: 'বৈশিষ্ট্যসমূহ',
        openText: 'দেখান'
      },
      field: {
        required: 'আবশ্যক'
      },
      pre: {
        copy: 'কোড ক্লিপবোর্ডে কপি করুন'
      },
      prompt: {
        copy: 'প্রম্পট কপি করুন',
        openIn: '{name}-এ খুলুন'
      }
    },
    sidebar: {
      close: 'বন্ধ করুন',
      title: 'নেভিগেশন',
      toggle: 'টগল করুন'
    },
    select: {
      clear: 'মুছুন',
      filterPlaceholder: 'অনুসন্ধান করুন…',
      loading: 'লোড হচ্ছে',
      more: 'আরও {count}টি',
      noData: 'কোনো তথ্য নেই',
      noMatch: 'কোনো মিল পাওয়া যায়নি',
      results: '{count}টি ফলাফল',
      selectAll: 'সব নির্বাচন করুন'
    },
    skeleton: {
      label: 'লোড হচ্ছে'
    },
    slider: {
      max: 'সর্বোচ্চ',
      min: 'সর্বনিম্ন',
      thumb: 'হ্যান্ডেল',
      value: '{total}-এর মধ্যে মান {index}'
    },
    stepper: {
      announcement: '{total}-এর মধ্যে ধাপ {step}',
      label: 'অগ্রগতি'
    },
    table: {
      noData: 'কোনো তথ্য নেই'
    },
    toast: {
      close: 'বন্ধ করুন'
    },
    toaster: {
      region: 'বিজ্ঞপ্তিসমূহ',
      viewport: 'বিজ্ঞপ্তিসমূহ ({hotkey})'
    },
    tree: {
      collapsed: 'সংকুচিত',
      expanded: 'প্রসারিত',
      loadFailed: '{label} লোড করা যায়নি।',
      loading: 'লোড হচ্ছে',
      pending: 'লোড হচ্ছে'
    },
    triggerMenu: {
      loading: 'লোড হচ্ছে',
      noMatch: 'কোনো মিল পাওয়া যায়নি',
      pending: 'লোড হচ্ছে',
      results: '{count}টি ফলাফল'
    }
  }
})
