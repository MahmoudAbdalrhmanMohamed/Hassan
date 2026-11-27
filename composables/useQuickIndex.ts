import { ref, computed, type Ref } from 'vue'
import { HASSAN_DATA } from './portfolioContent'

export interface QuickIndexItem {
  id: string
  title: string
  subtitle: string
  category: 'pages' | 'standards' | 'protocols' | 'games' | 'faq' | 'contact'
  categoryLabel: string
  href: string
  badge?: string
  icon: 'home' | 'clipboard' | 'book' | 'game' | 'cv' | 'mail' | 'shield' | 'check' | 'phone' | 'thermometer'
  keywords: string[]
}

// Global singleton state so opening from header, mobile drawer, or keyboard shortcut shares exact state
const isOpen = ref(false)
const searchQuery = ref('')
const activeCategory = ref<'ALL' | 'pages' | 'standards' | 'protocols' | 'games' | 'faq' | 'contact'>('ALL')
const isLoading = ref(false)
const isError = ref(false)
const errorMessage = ref('')
const focusedIndex = ref(0)
const indexCache = new Map<string, QuickIndexItem[]>()

export function buildIndexItems(locale: 'ar' | 'en'): QuickIndexItem[] {
  const profile = HASSAN_DATA[locale] || HASSAN_DATA.ar
  const isAr = locale === 'ar'
  const prefix = isAr ? '' : '/en'

  const items: QuickIndexItem[] = [
    // 1. Core Pages
    {
      id: 'page-overview',
      title: isAr ? 'الرئيسية (نظرة عامة)' : 'Home (Overview)',
      subtitle: isAr ? 'الملف المهني الرسمي • بكالوريوس زراعة عين شمس ونظم سلامة الغذاء' : 'Executive Overview • Ain Shams Agri B.Sc. & FSMS Specialist',
      category: 'pages',
      categoryLabel: isAr ? 'الصفحات' : 'Pages',
      href: isAr ? '/' : '/en',
      icon: 'home',
      keywords: isAr ? ['الرئيسية', 'نظرة عامة', 'الملف', 'عين شمس', 'السيرة', 'أخصائي'] : ['home', 'overview', 'profile', 'specialist']
    },
    {
      id: 'page-protocols',
      title: isAr ? 'بروتوكولات التفتيش' : 'Inspection Protocols',
      subtitle: isAr ? 'مسارات التفتيش وضبط الجودة (HACCP, ISO 22000, SSOPs, CAPA)' : 'Standard Operating Inspection Protocols & Critical Limit Workflows',
      category: 'pages',
      categoryLabel: isAr ? 'الصفحات' : 'Pages',
      href: `${prefix}/procedures`,
      icon: 'clipboard',
      keywords: isAr ? ['بروتوكولات', 'تفتيش', 'مسارات', 'هاسب', 'ايزو', 'نظافة', 'إجراءات'] : ['protocols', 'inspection', 'haccp', 'iso', 'ssop', 'capa']
    },
    {
      id: 'page-faq',
      title: isAr ? 'دليل الجودة (FAQ)' : 'QA Guide (FAQ)',
      subtitle: isAr ? 'المرجع العلمي والتنظيمي لسلامة الأغذية واشتراطات الهيئة (NFSA)' : 'Food Safety & Regulatory QA Knowledge Base (NFSA, Codex, Cold Chain)',
      category: 'pages',
      categoryLabel: isAr ? 'الصفحات' : 'Pages',
      href: `${prefix}/faq`,
      icon: 'book',
      keywords: isAr ? ['دليل', 'جودة', 'أسئلة', 'شائعة', 'هيئة', 'سلامة', 'الغذاء', 'كودكس'] : ['faq', 'guide', 'qa', 'nfsa', 'standards', 'codex']
    },
    {
      id: 'page-games',
      title: isAr ? 'مختبر الألعاب التفاعلي' : 'QA Lab Games Arena',
      subtitle: isAr ? '٣ محاكيات عملية: شجرة قرارات الهاسب، فرز المخاطر، وفحص سلسلة التبريد' : '3 Interactive Simulators: HACCP Decision Tree, Hazard Sorter, Cold Chain',
      category: 'pages',
      categoryLabel: isAr ? 'الصفحات' : 'Pages',
      href: `${prefix}/games`,
      icon: 'game',
      keywords: isAr ? ['ألعاب', 'مختبر', 'محاكاة', 'تفاعلي', 'شجرة', 'فرز', 'تبريد', 'هاسب'] : ['games', 'simulator', 'lab', 'hazard', 'sorter', 'cold', 'chain']
    },
    {
      id: 'page-cv',
      title: isAr ? 'السيرة الذاتية القياسية (ATS)' : 'ATS Resume (CV)',
      subtitle: isAr ? 'معاينة وتحميل السيرة الذاتية الرسمية بمدى قياسي ATS (PDF / Word)' : 'Standard ATS Single-Column Resume Preview & Direct Downloads',
      category: 'pages',
      categoryLabel: isAr ? 'الصفحات' : 'Pages',
      href: `${prefix}/cv`,
      icon: 'cv',
      keywords: isAr ? ['سيرة', 'ذاتية', 'تحميل', 'pdf', 'word', 'ats', 'ملف'] : ['cv', 'resume', 'pdf', 'word', 'ats', 'download']
    },
    {
      id: 'page-contact',
      title: isAr ? 'تواصل مباشر' : 'Direct Contact',
      subtitle: isAr ? 'إرسال استفسار فني أو طلب مقابلة توظيف لأخصائي سلامة الغذاء' : 'Dispatch QA Recruitment Offer, Consultation, or Technical Inquiry',
      category: 'pages',
      categoryLabel: isAr ? 'الصفحات' : 'Pages',
      href: `${prefix}/contact`,
      icon: 'mail',
      keywords: isAr ? ['تواصل', 'بريد', 'هاتف', 'توظيف', 'مقابلة', 'استشارة'] : ['contact', 'email', 'phone', 'hire', 'interview']
    }
  ]

  // 2. Standards & Systems
  profile.standards.forEach((std) => {
    items.push({
      id: `std-${std.code.toLowerCase().replace(/[^a-z0-9]/g, '-')}`,
      title: `${std.code} — ${std.title}`,
      subtitle: std.desc,
      category: 'standards',
      categoryLabel: isAr ? 'المعايير والنظم' : 'Standards & Systems',
      href: isAr ? '/#standards' : '/en#standards',
      badge: std.code,
      icon: 'shield',
      keywords: [std.code, std.title, std.desc, 'معايير', 'نظم', 'standards']
    })
  })

  // 3. Inspection Protocols
  profile.procedures.forEach((proc, idx) => {
    items.push({
      id: `proc-${proc.id}`,
      title: `${idx + 1}. ${proc.title}`,
      subtitle: `${proc.badge} • ${proc.subtitle}`,
      category: 'protocols',
      categoryLabel: isAr ? 'بروتوكولات التفتيش' : 'Protocols',
      href: `${prefix}/procedures`,
      badge: proc.badge,
      icon: 'clipboard',
      keywords: [proc.title, proc.badge, proc.subtitle, ...proc.steps.map(s => s.step)]
    })
  })

  // 4. Interactive Simulation Games
  items.push(
    {
      id: 'game-haccp',
      title: isAr ? 'محاكي شجرة قرارات الهاسب (Codex CAC/GL 69)' : 'HACCP Decision Tree Simulator (Codex CAC/GL 69)',
      subtitle: isAr ? 'تطبيق أسئلة الكودكس الأربعة لتحديد نقاط التحكم الحرجة (CCPs) و (OPRPs)' : 'Apply 4 Codex questions to systematically classify CCPs, OPRPs, and PRPs',
      category: 'games',
      categoryLabel: isAr ? 'مختبر الألعاب' : 'QA Games',
      href: `${prefix}/games`,
      badge: 'HACCP CCP',
      icon: 'game',
      keywords: isAr ? ['هاسب', 'شجرة', 'قرارات', 'كودكس', 'ccp', 'oprp'] : ['haccp', 'decision', 'tree', 'codex', 'ccp', 'oprp']
    },
    {
      id: 'game-sorter',
      title: isAr ? 'تحدي فرز المخاطر الغذائية (Hazard Sorter)' : 'Food Hazard Sorter Challenge',
      subtitle: isAr ? 'فرز الملوثات السريعة: مخاطر بيولوجية، كيميائية، فيزيائية، ومسببات حساسية' : 'Classify 12 food industry hazards into Bio, Chem, Phys, and Allergen categories',
      category: 'games',
      categoryLabel: isAr ? 'مختبر الألعاب' : 'QA Games',
      href: `${prefix}/games`,
      badge: 'Hazard Sorter',
      icon: 'game',
      keywords: isAr ? ['فرز', 'مخاطر', 'بيولوجي', 'كيميائي', 'فيزيائي', 'حساسية'] : ['hazard', 'sorter', 'biological', 'chemical', 'physical', 'allergen']
    },
    {
      id: 'game-cold-chain',
      title: isAr ? 'فاحص ومعاير سلسلة التبريد (Cold Chain Inspector)' : 'Cold Chain Inspector & Calibrator',
      subtitle: isAr ? 'معايرة درجات الحرارة وفق المواصفات المصرية EOS 2613 وتجنب منطقة الخطر 5-60°م' : 'Calibrate temperature limits per Egyptian Standards EOS 2613 and avoid 5-60°C Danger Zone',
      category: 'games',
      categoryLabel: isAr ? 'مختبر الألعاب' : 'QA Games',
      href: `${prefix}/games`,
      badge: 'EOS 2613',
      icon: 'thermometer',
      keywords: isAr ? ['سلسلة', 'تبريد', 'معايرة', 'حرارة', 'تجميد', 'بسترة'] : ['cold', 'chain', 'temperature', 'danger', 'zone', 'pasteurization']
    }
  )

  // 5. Technical FAQs
  profile.faqs.forEach((faq, idx) => {
    items.push({
      id: `faq-${idx}`,
      title: faq.q,
      subtitle: faq.a.slice(0, 110) + '...',
      category: 'faq',
      categoryLabel: isAr ? 'دليل الجودة' : 'QA Guide',
      href: `${prefix}/faq`,
      icon: 'book',
      keywords: [faq.q, faq.a]
    })
  })

  // 6. Direct Contact & CV Actions
  items.push(
    {
      id: 'action-call',
      title: isAr ? 'الاتصال الهاتفي المباشر (+20 114 312 5143)' : 'Direct Phone Call (+20 114 312 5143)',
      subtitle: isAr ? 'متاح للاتصال الفوري ومقابلات العمل والمشاورات الفنية' : 'Available for immediate recruitment calls and technical QA interviews',
      category: 'contact',
      categoryLabel: isAr ? 'الاتصال والملفات' : 'Contact & CV',
      href: 'tel:+201143125143',
      badge: '+201143125143',
      icon: 'phone',
      keywords: isAr ? ['هاتف', 'اتصال', 'موبايل', 'رقم'] : ['call', 'phone', 'mobile']
    },
    {
      id: 'action-email',
      title: isAr ? 'مراسلة البريد الإلكتروني (hm6574062@gmail.com)' : 'Direct Email Dispatch (hm6574062@gmail.com)',
      subtitle: isAr ? 'إرسال عروض التوظيف ومواصفات مصانع الأغذية رسمياً' : 'Dispatch formal employment inquiries and food quality audit specs',
      category: 'contact',
      categoryLabel: isAr ? 'الاتصال والملفات' : 'Contact & CV',
      href: 'mailto:hm6574062@gmail.com',
      badge: 'Email',
      icon: 'mail',
      keywords: isAr ? ['بريد', 'إيميل', 'رسالة'] : ['email', 'mail']
    },
    {
      id: 'action-pdf-ar',
      title: isAr ? 'تحميل السيرة الذاتية الرسمية بالعربية (PDF)' : 'Download Official Arabic CV (PDF)',
      subtitle: isAr ? 'ملف السيرة الذاتية المهني المعتمد والمطبوع' : 'Certified Food Safety & QA/QC Curriculum Vitae (Arabic PDF)',
      category: 'contact',
      categoryLabel: isAr ? 'الاتصال والملفات' : 'Contact & CV',
      href: '/El_Hassan_Mohamed_Arabic_CV.pdf',
      badge: 'PDF',
      icon: 'cv',
      keywords: isAr ? ['تحميل', 'pdf', 'عربي', 'سيرة'] : ['download', 'pdf', 'arabic']
    },
    {
      id: 'action-docx-ar',
      title: isAr ? 'تحميل السيرة الذاتية الرسمية بالعربية (Word DOCX)' : 'Download Official Arabic CV (Word DOCX)',
      subtitle: isAr ? 'ملف السيرة الذاتية القابل للتحرير والتعديل' : 'Editable Food Safety & QA/QC Curriculum Vitae (Arabic DOCX)',
      category: 'contact',
      categoryLabel: isAr ? 'الاتصال والملفات' : 'Contact & CV',
      href: '/El_Hassan_Mohamed_Arabic_CV.docx',
      badge: 'DOCX',
      icon: 'cv',
      keywords: isAr ? ['تحميل', 'word', 'docx', 'عربي', 'سيرة'] : ['download', 'word', 'docx', 'arabic']
    },
    {
      id: 'action-pdf-en',
      title: isAr ? 'تحميل السيرة الذاتية بالإنجليزية (English PDF)' : 'Download Official English CV (PDF)',
      subtitle: isAr ? 'النسخة الإنجليزية القياسية للشركات متعددة الجنسيات' : 'Standard English ATS version for multinational food corporations',
      category: 'contact',
      categoryLabel: isAr ? 'الاتصال والملفات' : 'Contact & CV',
      href: '/El_Hassan_Mohamed_CV.pdf',
      badge: 'PDF',
      icon: 'cv',
      keywords: isAr ? ['إنجليزي', 'english', 'pdf'] : ['english', 'pdf', 'download']
    },
    {
      id: 'action-docx-en',
      title: isAr ? 'تحميل السيرة الذاتية بالإنجليزية (English Word DOCX)' : 'Download Official English CV (Word DOCX)',
      subtitle: isAr ? 'النسخة الإنجليزية بصيغة مايكروسوفت وورد القياسية' : 'Standard English editable version in Microsoft Word format',
      category: 'contact',
      categoryLabel: isAr ? 'الاتصال والملفات' : 'Contact & CV',
      href: '/El_Hassan_Mohamed_CV.docx',
      badge: 'DOCX',
      icon: 'cv',
      keywords: isAr ? ['إنجليزي', 'english', 'word', 'docx'] : ['english', 'word', 'docx', 'download']
    }
  )

  return items
}

export function useQuickIndex(localeRef?: Ref<'ar' | 'en'>) {
  const currentLocale = computed(() => localeRef?.value || 'ar')

  async function loadIndex(force = false) {
    const loc = currentLocale.value
    if (!force && indexCache.has(loc)) {
      return indexCache.get(loc)!
    }

    isLoading.value = true
    isError.value = false
    errorMessage.value = ''

    try {
      await new Promise((resolve) => setTimeout(resolve, 60))
      const items = buildIndexItems(loc)
      indexCache.set(loc, items)
      return items
    } catch (err: any) {
      isError.value = true
      errorMessage.value = err?.message || (loc === 'ar' ? 'فشل تحميل بيانات الفهرس' : 'Failed to load index data')
      return []
    } finally {
      isLoading.value = false
    }
  }

  function open() {
    isOpen.value = true
    focusedIndex.value = 0
    loadIndex()
  }

  function close() {
    isOpen.value = false
    searchQuery.value = ''
    activeCategory.value = 'ALL'
    focusedIndex.value = 0
  }

  function retry() {
    loadIndex(true)
  }

  function selectCategory(cat: 'ALL' | 'pages' | 'standards' | 'protocols' | 'games' | 'faq' | 'contact') {
    activeCategory.value = cat
    focusedIndex.value = 0
  }

  const allItems = computed(() => {
    const loc = currentLocale.value
    return indexCache.get(loc) || buildIndexItems(loc)
  })

  const filteredItems = computed(() => {
    const query = searchQuery.value.trim().toLowerCase()
    const cat = activeCategory.value
    let list = allItems.value

    if (cat !== 'ALL') {
      list = list.filter((item) => item.category === cat)
    }

    if (!query) {
      return list
    }

    return list.filter((item) => {
      const inTitle = item.title.toLowerCase().includes(query)
      const inSub = item.subtitle.toLowerCase().includes(query)
      const inBadge = item.badge ? item.badge.toLowerCase().includes(query) : false
      const inCat = item.categoryLabel.toLowerCase().includes(query)
      const inKeywords = item.keywords.some((k) => k.toLowerCase().includes(query))
      return inTitle || inSub || inBadge || inCat || inKeywords
    })
  })

  const resultsCount = computed(() => filteredItems.value.length)
  const isEmpty = computed(() => !isLoading.value && !isError.value && resultsCount.value === 0)

  return {
    isOpen,
    searchQuery,
    activeCategory,
    isLoading,
    isError,
    errorMessage,
    focusedIndex,
    allItems,
    filteredItems,
    resultsCount,
    isEmpty,
    open,
    close,
    retry,
    selectCategory,
    loadIndex
  }
}
