import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'हिन्दी',
  code: 'hi',
  messages: {
    alert: {
      close: 'बंद करें'
    },
    alertDialog: {
      cancel: 'रद्द करें',
      confirm: 'जारी रखें',
      pending: 'लोड हो रहा है'
    },
    authForm: {
      submit: 'जारी रखें'
    },
    autocomplete: {
      clear: 'साफ़ करें',
      loading: 'लोड हो रहा है',
      noData: 'कोई डेटा नहीं',
      noMatch: 'कोई मेल खाता डेटा नहीं',
      results: '{count} परिणाम',
      trigger: 'विकल्प दिखाएं'
    },
    banner: {
      close: 'बंद करें'
    },
    blogPost: {
      link: 'पोस्ट लिंक'
    },
    breadcrumb: {
      label: 'ब्रेडक्रंब'
    },
    button: {
      pending: 'लोड हो रहा है'
    },
    calendar: {
      monthPicker: 'महीना चयनकर्ता',
      nextMonth: 'अगला महीना',
      nextYear: 'अगला वर्ष',
      prevMonth: 'पिछला महीना',
      prevYear: 'पिछला वर्ष',
      yearPicker: 'वर्ष चयनकर्ता'
    },
    carousel: {
      dots: 'प्रदर्शित करने के लिए स्लाइड चुनें',
      next: 'अगला',
      prev: 'पिछला',
      roledescription: 'कैरोसेल',
      slide: 'स्लाइड',
      slideLabel: '{total} में से {slide}'
    },
    changelogVersion: {
      link: 'संस्करण लिंक'
    },
    chart: {
      label: 'चार्ट'
    },
    chatAttachment: {
      uploading: 'अपलोड हो रहा है',
      error: 'अपलोड विफल रहा'
    },
    chatMessages: {
      autoScroll: 'नीचे स्क्रॉल करें'
    },
    chatPrompt: {
      placeholder: 'यहाँ अपना संदेश लिखें…',
      queue: 'कतार में संदेश',
      sendNow: 'अभी भेजें',
      edit: 'संपादित करें',
      remove: 'हटाएँ'
    },
    chatPromptSubmit: {
      label: 'भेजें',
      reload: 'फिर से कोशिश करें',
      stop: 'जनरेट करना रोकें'
    },
    chatReasoning: {
      thinking: 'सोच रहा है…',
      thought: 'सोचा',
      thoughtFor: '{duration} सोचा'
    },
    checkboxGroup: {
      selectAll: 'सभी चुनें'
    },
    colorMode: {
      dark: 'गहरा',
      label: 'रंग मोड',
      light: 'हल्का',
      switchToDark: 'गहरे मोड में बदलें',
      switchToLight: 'हल्के मोड में बदलें',
      system: 'सिस्टम'
    },
    colorPicker: {
      alpha: 'अल्फा',
      blue: 'नीला',
      brightness: 'चमक',
      chroma: 'क्रोमा',
      chromaLightness: 'क्रोमा और हल्कापन',
      green: 'हरा',
      hue: 'ह्यू',
      lightness: 'हल्कापन',
      red: 'लाल',
      redGreen: 'लाल और हरा',
      saturation: 'संतृप्ति',
      saturationBrightness: 'संतृप्ति और चमक',
      saturationLightness: 'संतृप्ति और हल्कापन'
    },
    command: {
      back: 'वापस',
      close: 'बंद करें',
      filterPlaceholder: 'एक आदेश या खोज टाइप करें…',
      loading: 'लोड हो रहा है',
      noData: 'कोई डेटा नहीं',
      noMatch: 'कोई मेल खाता डेटा नहीं',
      pending: 'लोड हो रहा है',
      results: '{count} परिणाम'
    },
    contentSearch: {
      links: 'लिंक्स',
      search: 'परिणाम',
      theme: 'थीम'
    },
    contentSearchButton: {
      label: 'खोजें…'
    },
    pageCard: {
      link: 'कार्ड लिंक'
    },
    pageFeature: {
      link: 'फ़ीचर लिंक'
    },
    pageToc: {
      title: 'इस पृष्ठ पर'
    },
    dashboardSearch: {
      theme: 'थीम'
    },
    dashboardSearchButton: {
      label: 'खोजें…'
    },
    dashboardSidebarCollapse: {
      collapse: 'साइडबार संकुचित करें',
      expand: 'साइडबार विस्तारित करें'
    },
    dashboardSidebarToggle: {
      close: 'साइडबार बंद करें',
      open: 'साइडबार खोलें'
    },
    drawer: {
      close: 'बंद करें',
      pending: 'लोड हो रहा है',
      resize: 'आकार बदलें'
    },
    editorDragHandle: {
      label: 'खिसकाने के लिए खींचें'
    },
    editorEmojiMenu: {
      label: 'इमोजी'
    },
    editorMentionMenu: {
      label: 'उल्लेख'
    },
    editorSuggestionMenu: {
      label: 'सुझाव'
    },
    error: {
      clear: 'होम पेज पर वापस जाएं'
    },
    fileInput: {
      removeFile: '{filename} हटाएं'
    },
    header: {
      close: 'मेनू बंद करें',
      open: 'मेनू खोलें'
    },
    datePicker: {
      clear: 'तारीख़ साफ़ करें',
      trigger: 'तारीख़ चुनें',
      triggerRange: 'तारीख़ें चुनें'
    },
    combobox: {
      clear: 'साफ़ करें',
      create: '"{label}" बनाएँ',
      filterPlaceholder: 'खोजें…',
      loading: 'लोड हो रहा है',
      noData: 'कोई डेटा नहीं',
      noMatch: 'कोई मेल खाता डेटा नहीं',
      remove: '{label} हटाएँ',
      removed: '{label} हटाया गया',
      results: '{count} परिणाम',
      selectAll: 'सभी चुनें',
      trigger: 'विकल्प दिखाएं'
    },
    input: {
      clear: 'साफ़ करें'
    },
    numberInput: {
      decrement: 'घटाना',
      increment: 'बढ़ाना',
      roledescription: 'संख्या फ़ील्ड'
    },
    rating: {
      rate: '{length} में से {value} रेटिंग दें',
      rated: '{length} में से {value} रेटिंग मिली'
    },
    resizable: {
      resize: 'आकार बदलें'
    },
    menu: {
      pending: 'लोड हो रहा है'
    },
    navigationMenu: {
      more: '{label} के और पेज'
    },
    listbox: {
      noData: 'कोई डेटा नहीं'
    },
    localeSelect: {
      label: 'भाषा'
    },
    dialog: {
      close: 'बंद करें',
      pending: 'लोड हो रहा है'
    },
    pagination: {
      first: 'पहला पृष्ठ',
      label: 'पृष्ठांकन',
      last: 'अंतिम पृष्ठ',
      next: 'अगला पृष्ठ',
      page: 'पृष्ठ {page}',
      prev: 'पिछला पृष्ठ'
    },
    passwordInput: {
      show: 'पासवर्ड दिखाएं'
    },
    pricingTable: {
      caption: 'कीमत योजनाओं की तुलना',
      included: 'शामिल',
      notIncluded: 'शामिल नहीं'
    },
    prose: {
      card: {
        link: 'कार्ड लिंक'
      },
      codeCollapse: {
        closeText: 'संकुचित करें',
        label: '{name} {text}',
        name: 'कोड',
        openText: 'विस्तृत करें'
      },
      collapsible: {
        closeText: 'छिपाएँ',
        label: '{name} {text}',
        name: 'गुण',
        openText: 'दिखाएँ'
      },
      field: {
        required: 'आवश्यक'
      },
      pre: {
        copy: 'कोड को क्लिपबोर्ड पर कॉपी करें'
      },
      prompt: {
        copy: 'प्रॉम्प्ट कॉपी करें',
        openIn: '{name} में खोलें'
      }
    },
    sidebar: {
      close: 'बंद करें',
      title: 'नेविगेशन',
      toggle: 'टॉगल करें'
    },
    select: {
      clear: 'साफ़ करें',
      filterPlaceholder: 'खोजें…',
      loading: 'लोड हो रहा है',
      more: '{count} और',
      noData: 'कोई डेटा नहीं',
      noMatch: 'कोई मेल खाता डेटा नहीं',
      results: '{count} परिणाम',
      selectAll: 'सभी चुनें'
    },
    skeleton: {
      label: 'लोड हो रहा है'
    },
    slider: {
      max: 'अधिकतम',
      min: 'न्यूनतम',
      thumb: 'हैंडल',
      value: '{total} में से मान {index}'
    },
    stepper: {
      announcement: '{total} में से चरण {step}',
      label: 'प्रगति'
    },
    table: {
      noData: 'कोई डेटा नहीं'
    },
    toast: {
      close: 'बंद करें'
    },
    toaster: {
      region: 'सूचनाएं',
      viewport: 'सूचनाएं ({hotkey})'
    },
    tree: {
      collapsed: 'संकुचित',
      expanded: 'विस्तृत',
      loadFailed: '{label} लोड नहीं हो सका।',
      loading: 'लोड हो रहा है',
      pending: 'लोड हो रहा है'
    },
    triggerMenu: {
      loading: 'लोड हो रहा है',
      noMatch: 'कोई मेल खाता डेटा नहीं',
      pending: 'लोड हो रहा है',
      results: '{count} परिणाम'
    }
  }
})
