export interface NavItem {
  label: string
  path: string
}

export interface MetricItem {
  num: string
  label: string
  sub: string
}

export interface StandardItem {
  code: string
  title: string
  category: 'iso' | 'program' | 'system'
  desc: string
}

export interface ExperienceItem {
  role: string
  org: string
  period: string
  bullets: string[]
}

export interface ProjectItem {
  title: string
  subtitle: string
  bullets: string[]
}

export interface ProcedureTrack {
  id: string
  title: string
  badge: string
  subtitle: string
  steps: { step: string; desc: string }[]
  documentation: string[]
}

export interface FaqItem {
  q: string
  a: string
}

export interface CvData {
  title: string
  previewEyebrow: string
  previewTitle: string
  previewDesc: string
  name: string
  locationAndPhone: string
  email: string
  linkedin: string
  linkedinUrl: string
  downloadPdf: string
  downloadDocx: string
  printLabel: string
  summaryHeading: string
  summaryText: string
  educationHeading: string
  educationDegreeLabel: string
  educationDegree: string
  educationUniversityLabel: string
  educationUniversity: string
  educationGraduationLabel: string
  educationGraduation: string
  experienceHeading: string
  experienceItems: {
    titleLabel: string
    title: string
    orgLabel: string
    org: string
    durationLabel?: string
    duration?: string
    respLabel: string
    bullets: string[]
  }[]
  projectsHeading: string
  projectsProjectLabel: string
  projectsProjectTitle: string
  projectsBullets: string[]
  certificationsHeading: string
  certificationsList: string[]
  technicalSkillsHeading: string
  technicalSkillsList: string[]
  computerSkillsHeading: string
  computerSkillsList: string[]
  languagesHeading: string
  languagesList: string[]
}

export interface HassanProfile {
  topBadge: string
  colorPickerLabel: string
  name: string
  degreeBadge: string
  role: string
  phone: string
  email: string
  linkedin: string
  linkedinUrl: string
  location: string
  nav: NavItem[]
  heroSubtitle: string
  heroLede: string
  btnPdf: string
  btnDocx: string
  btnCvPreview: string
  btnLinkedin: string
  btnContact: string
  metrics: MetricItem[]
  standardsHeading: string
  standardsSubtitle: string
  standardsFilterAll: string
  standardsFilterIso: string
  standardsFilterProgram: string
  standards: StandardItem[]
  experienceHeading: string
  experienceItems: ExperienceItem[]
  projectsHeading: string
  projectsItems: ProjectItem[]
  certificationsHeading: string
  certificationsItems: string[]
  techCompetenciesHeading: string
  techCompetenciesItems: string[]
  compSkillsHeading: string
  compSkillsItems: string[]
  languagesHeading: string
  languagesItems: string[]
  proceduresHeading: string
  proceduresSubtitle: string
  procedures: ProcedureTrack[]
  faqHeading: string
  faqSubtitle: string
  faqs: FaqItem[]
  contactHeading: string
  contactSubtitle: string
  contactFormName: string
  contactFormEmail: string
  contactFormCompany: string
  contactFormSubject: string
  contactFormMessage: string
  contactFormSubmit: string
  contactFormSuccess: string
  footerPrimary: string
  footerLocation: string
  cv: CvData
}

export const HASSAN_DATA: Record<'ar' | 'en', HassanProfile> = {
  ar: {
    topBadge: 'خريج زراعة عين شمس ۲۰۲٤ • جاهز للعمل بالجيزة والقاهرة',
    colorPickerLabel: 'اللون:',
    name: 'الحسن محمد عبد الله عبد الغني',
    degreeBadge: 'بكالوريوس زراعة عين شمس ٢٠٢٤',
    role: 'أخصائي توكيد وجودة الأغذية وسلامة الغذاء (QA/QC & FSMS) • معتمد في ISO 22000 و HACCP و GMP',
    phone: '01143125143',
    email: 'hm6574062@gmail.com',
    linkedin: 'alhassan-mohamed',
    linkedinUrl: 'https://www.linkedin.com/in/alhassan-mohamed-184a8a286/',
    location: 'الجيزة، مصر',
    nav: [
      { label: 'الرئيسية', path: '/' },
      { label: 'بروتوكولات التفتيش', path: '/procedures' },
      { label: 'دليل الجودة', path: '/faq' },
      { label: 'مختبر الألعاب', path: '/games' },
      { label: 'السيرة الذاتية', path: '/cv' },
      { label: 'تواصل', path: '/contact' }
    ],
    heroSubtitle: 'أخصائي توكيد الجودة (QA) ومراقبة الجودة (QC) وسلامة الغذاء • بكالوريوس العلوم الزراعية (جامعة عين شمس، 2024)',
    heroLede: 'خريج كلية الزراعة بجامعة عين شمس حاصل على تدريب مكثف نظري وعملي في نظم إدارة جودة وسلامة الغذاء. يمتلك خبرة تطبيقية في تصميم خطط سلامة الغذاء، وإجراء تحليلات المخاطر البيولوجية والكيميائية والفيزيائية، وتطبيق معايير ISO 22000:2018 و ISO 50001:2018 و ISO 14001 ونظام HACCP وبرامج المتطلبات المسبقة (PRPs) والممارسات التصنيعية الجيدة (GMP/GHP)، وتنفيذ تحليلات الأسباب الجذرية (RCA) والإجراءات التصحيحية والوقائية (CAPA) في المنشآت الغذائية.',
    btnPdf: 'تحميل السيرة الذاتية (PDF)',
    btnDocx: 'تحميل النسخة القابلة للتعديل (Word)',
    btnCvPreview: 'عرض السيرة الذاتية القياسية ATS',
    btnLinkedin: 'الملف الشخصي على LinkedIn',
    btnContact: 'تواصل مباشر',
    metrics: [
      { num: '7', label: 'معايير قياسية ونظم جودة', sub: 'ISO 22000:2018 و ISO 50001 و ISO 14001 و HACCP و PRPs و GMP و GHP.' },
      { num: '2024', label: 'جامعة عين شمس', sub: 'بكالوريوس العلوم الزراعية مع شهادة تدريب معهد الجودة وسلامة الغذاء.' },
      { num: '100%', label: 'مطابقة لأنظمة ATS العالمية', sub: 'تنسيق قياسي معتمد من عمود واحد وجدول متوافق تماماً مع محركات فرز السير الذاتية.' },
      { num: 'الجيزة', label: 'الجيزة والقاهرة الكبرى', sub: 'مقيم بالجيزة، جاهز ومتاح فوراً للانضمام لفرق توكيد ومراقبة الجودة والتفتيش الغذائي.' }
    ],
    standardsHeading: 'المعايير الدولية وبرامج سلامة الغذاء المعتمدة',
    standardsSubtitle: 'منظومة الجودة المتكاملة للتحكم في سلاسل الإنتاج والتصنيع الغذائي والرقابة البيئية',
    standardsFilterAll: 'الكل (7)',
    standardsFilterIso: 'معايير الأيزو (3)',
    standardsFilterProgram: 'برامج سلامة الغذاء (4)',
    standards: [
      { code: 'ISO 22000:2018', title: 'نظم إدارة سلامة الغذاء (FSMS)', category: 'iso', desc: 'التحكم الشامل في مخاطر السلسلة الغذائية، والتواصل التفاعلي، وإدارة المنظومة وبرامج المتطلبات المسبقة.' },
      { code: 'ISO 50001:2018', title: 'نظم إدارة الطاقة (EnMS)', category: 'iso', desc: 'تحسين كفاءة استخدام الطاقة وترشيد الاستهلاك واستدامة الموارد بمصانع الأغذية.' },
      { code: 'ISO 14001', title: 'نظم الإدارة البيئية (EMS)', category: 'iso', desc: 'الامتثال للمعايير البيئية، والحد من الهدر والنفايات، والتشغيل الصناعي المستدام.' },
      { code: 'HACCP', title: 'تحليل المخاطر ونقاط التحكم الحرجة', category: 'program', desc: 'المبادئ السبعة لتحديد المخاطر البيولوجية والكيميائية والفيزيائية، ومراقبة نقاط التحكم الحرجة والتحقق.' },
      { code: 'PRPs', title: 'برامج المتطلبات المسبقة', category: 'program', desc: 'الاشتراطات البيئية والصحية الأساسية اللازمة للحفاظ على بيئة تصنيع نظيفة وآمنة.' },
      { code: 'GMP', title: 'الممارسات التصنيعية الجيدة', category: 'program', desc: 'ضبط العمليات، ومعايرة أجهزة القياس، ومنع التلوث التبادلي، والتوثيق الدقيق للدفعات.' },
      { code: 'GHP', title: 'ممارسات النظافة الصحية الجيدة', category: 'program', desc: 'النظافة الشخصية، وجداول التطهير والتعقيم، ومكافحة الآفات، وإدارة مسببات الحساسية.' }
    ],
    experienceHeading: 'الخبرة المهنية والبرامج التدريبية',
    experienceItems: [
      {
        role: 'متدرب جودة وسلامة الغذاء (برنامج تدريب نظم جودة وسلامة الأغذية)',
        org: 'معهد الجودة وسلامة الغذاء',
        period: '2024',
        bullets: [
          'مراجعة وتدقيق أطر الامتثال للجودة وإجراءات النظافة والتطهير وفق 3 معايير دولية (ISO 22000:2018 و ISO 50001:2018 و ISO 14001) وبرامج PRPs والممارسات التصنيعية الجيدة (GMP/GHP).',
          'قيادة تقييم المخاطر عبر أكثر من 5 خطوط إنتاج صناعية محاكاة، وتحديد ما يزيد عن 12 خطراً ميكروبيولوجياً وكيميائياً، وتأسيس ضوابط وقائية لتحقيق امتثال كامل لاشتراطات النظافة الغذائية.'
        ]
      },
      {
        role: 'متدرب إنتاج دواجن (تدريب ميداني)',
        org: 'مزارع الصد لإنتاج الدواجن – مصر',
        period: 'تدريب عملي',
        bullets: [
          'الإشراف الميداني على دورات التشغيل اليومية، وفحوصات السلامة البيطرية للقطيع، وضبط بيئة العنابر لعنابر تجارية تضم أكثر من 10,000 طائر.',
          'تطبيق بروتوكولات الأمان الحيوي الصارمة، وبرامج التطهير ثلاثية المراحل، وتدابير الوقاية من الأمراض عبر 4+ عنابر، ومنع حوادث التلوث التبادلي والحفاظ على معدل بقاء يتجاوز 98%.'
        ]
      },
      {
        role: 'ممثل مبيعات محادثات رقمية',
        org: 'أكاديمية لانس (LANS Academy)',
        period: '2022 – 2023',
        bullets: [
          'تقديم الاستشارات الأكاديمية والمهنية لأكثر من 40 طالباً وباحثاً أسبوعياً عبر المحادثة المباشرة بشأن دورات التحاليل الطبية، وتحويل 20% من الاستفسارات إلى اشتراكات مؤكدة.',
          'المشاركة في حملات التواصل الرقمي لأكثر من 5 برامج تدريبية بالتعاون مع فريق المبيعات، مما أسهم في زيادة تسجيل الطلاب بنسبة 25%.'
        ]
      },
      {
        role: 'مسؤول دعم عمليات وتنسيق طلبات',
        org: 'طلبات (Talabat)',
        period: '2021 – 2022',
        bullets: [
          'إدارة ومعالجة أكثر من 80 استفساراً تشغيلياً يومياً للعملاء ومناديب التوصيل في بيئة عالية الكثافة، وخفض متوسط زمن الحل إلى أقل من 3 دقائق بنسبة رضا تفوق 95%.',
          'تنسيق المتابعة الحية واستعادة المسارات التشغيلية لأكثر من 50 مطعماً ومندوب توصيل لكل وردية، وتقليص حالات تأخير التوصيل بنسبة 15%.'
        ]
      }
    ],
    projectsHeading: 'المشاريع التطبيقية والأكاديمية المعتمدة',
    projectsItems: [
      {
        title: 'مشروع تصميم نظام سلامة الغذاء المتكامل – مشروع تدريبي',
        subtitle: 'معهد الجودة وسلامة الغذاء • 2024',
        bullets: [
          'تصميم خطة سلامة غذاء متكاملة (HACCP/FSMS) لخطوط تصنيع متعددة المراحل، وتطوير 6 مخططات تدفق تفصيلية، وبرامج متطلبات مسبقة (PRPs)، ومصفوفات تحليل المخاطر.',
          'تحديد 4 نقاط تحكم حرجة (CCPs) تشمل المحددات البيولوجية والكيميائية والفيزيائية، وتحديد الحدود الحرجة القياسية ونماذج المراقبة المستمرة بنسبة 100%.',
          'هندسة مسارات تحليل الأسباب الجذرية (RCA) وصياغة 8 بروتوكولات للإجراءات التصحيحية والوقائية (CAPA) لمنع تكرار حالات عدم المطابقة التصنيعية.'
        ]
      }
    ],
    certificationsHeading: 'الشهادات المعتمدة والمؤهلات المهنية',
    certificationsItems: [
      'ISO 22000:2018 – نظم إدارة سلامة الغذاء (FSMS)',
      'ISO 50001:2018 – نظم إدارة الطاقة (EnMS)',
      'ISO 14001 – نظم الإدارة البيئية (EMS)',
      'HACCP – نظام تحليل المخاطر ونقاط التحكم الحرجة',
      'PRPs – برامج المتطلبات المسبقة للمنشآت الغذائية',
      'GMP – الممارسات التصنيعية الجيدة',
      'GHP – ممارسات النظافة الصحية الجيدة',
      'برنامج تدريب جودة وسلامة الأغذية – معهد الجودة وسلامة الغذاء',
      'ICDL – الرخصة الدولية لقيادة الحاسب الآلي (تطبيقات Microsoft Office)'
    ],
    techCompetenciesHeading: 'الجدارات الفنية لتوكيد ومراقبة الجودة (QA/QC)',
    techCompetenciesItems: [
      'مبادئ الهاسب وتحليل المخاطر (HACCP)',
      'تقييم المخاطر البيولوجية والكيميائية والفيزيائية',
      'تصميم وتوثيق نظم إدارة سلامة الغذاء (FSMS)',
      'برامج المتطلبات المسبقة (PRPs)',
      'الممارسات التصنيعية الجيدة (GMP)',
      'ممارسات النظافة الصحية الجيدة (GHP)',
      'إدارة البيئة والطاقة (ISO 14001 & ISO 50001)',
      'تحليل الأسباب الجذرية (RCA)',
      'الإجراءات التصحيحية والوقائية (CAPA)',
      'إجراءات التشغيل القياسية (SOPs) والتدقيق الداخلي',
      'ضبط حالات عدم المطابقة والتفتيش النوعي'
    ],
    compSkillsHeading: 'مهارات الحاسب الآلي وتوثيق الجودة',
    compSkillsItems: [
      'شهادة ICDL المعتمدة',
      'مايكروسوفت وورد (صياغة وتوثيق إجراءات SOPs)',
      'مايكروسوفت إكسل (سجلات التفتيش والمخططات البيانية)',
      'مايكروسوفت باوربوينت (العروض التدريبية وتقارير التدقيق)'
    ],
    languagesHeading: 'اللغات',
    languagesItems: [
      'اللغة العربية: اللغة الأم (إتقان تام)',
      'اللغة الإنجليزية: مستوى متقدم مهنياً'
    ],
    proceduresHeading: 'بروتوكولات التفتيش ونظم سلامة الغذاء',
    proceduresSubtitle: 'المسارات الإجرائية المنهجية المطبقة في فحص خطوط الإنتاج والامتثال لسلامة الغذاء',
    procedures: [
      {
        id: 'haccp-lifecycle',
        title: 'دورة المبادئ السبعة لنظام الهاسب (HACCP)',
        badge: 'HACCP Codex Alimentarius',
        subtitle: 'المنهجية القياسية المعتمدة من الكودكس أليمنتاريوس للتحكم في المخاطر الحرجة',
        steps: [
          { step: 'تحليل المخاطر (Hazard Analysis)', desc: 'تحديد وتوصيف المخاطر البيولوجية والكيميائية والفيزيائية ومسببات الحساسية لكل مرحلة تصنيعية.' },
          { step: 'تحديد نقاط التحكم الحرجة (CCPs)', desc: 'استخدام شجرة قرارات الهاسب لتحديد الخطوات التي يمكن فيها منع الخطر أو إزالته أو خفضه لحد مقبول.' },
          { step: 'تحديد الحدود الحرجة (Critical Limits)', desc: 'وضع معايير قياسية دقيقة قابلة للقياس (درجة حرارة، زمن، درجة حموضة pH، رطوبة).' },
          { step: 'إنشاء نظام المراقبة (Monitoring)', desc: 'تحديد إجراءات وتكرار القياس والمسؤول عن رصد كل نقطة تحكم حرجة باستمرار.' },
          { step: 'الإجراءات التصحيحية (CAPA)', desc: 'تحديد التدابير الفورية الواجب اتخاذها عند تجاوز أي حد حرج مع عزل المنتج المتأثر.' },
          { step: 'إجراءات التحقق (Verification)', desc: 'إجراء الفحوصات الدورية والمعايرة والاختبارات المعملية للتأكد من فاعلية المنظومة.' },
          { step: 'التوثيق وحفظ السجلات (Documentation)', desc: 'حفظ سجلات الرصد، وعدم المطابقة، وشهادات المعايرة، وإجراءات التدقيق لمراجعة جهات الاعتماد.' }
        ],
        documentation: ['سجل نقاط التحكم الحرجة (CCP Log)', 'خطة الهاسب المعتمدة (HACCP Plan)', 'سجل الإجراءات التصحيحية (CAPA Report)']
      },
      {
        id: 'iso22000-fsms',
        title: 'دورة التدقيق والتحسين المستمر (ISO 22000:2018 PDCA)',
        badge: 'ISO 22000:2018 FSMS',
        subtitle: 'منظومة إدارة سلامة الغذاء القائمة على التفكير المبني على المخاطر والتحسين المستمر',
        steps: [
          { step: 'سياق المنظمة والقيادة (Context & Leadership)', desc: 'تحديد الأطراف المعنية والسياسات العامة والأهداف الاستراتيجية لسلامة الغذاء.' },
          { step: 'التخطيط وإدارة المخاطر (Planning & Risk Control)', desc: 'تحديد المخاطر والفرص وتصميم أهداف الجودة الموزعة على أقسام الإنتاج.' },
          { step: 'الدعم والعمليات (Support & Operations)', desc: 'توفير الكفاءات، وضبط بيئة العمل، وصيانة المعدات، وإدارة سلاسل التوريد والـ PRPs.' },
          { step: 'تقييم الأداء والتدقيق الداخلي (Evaluation & Audit)', desc: 'تنفيذ خطة المراجعة الداخلية ومؤشرات الأداء ومراجعة الإدارة الدورية.' }
        ],
        documentation: ['دليل سلامة الغذاء (FSMS Manual)', 'تقارير المراجعة الداخلية (Internal Audit Reports)', 'محاضر مراجعة الإدارة (Management Review)']
      },
      {
        id: 'ssop-prps',
        title: 'برامج المتطلبات المسبقة وإجراءات النظافة الصحية (SSOPs)',
        badge: 'PRPs & SSOPs Compliance',
        subtitle: 'الضوابط الصحية والهندسية الأساسية لبيئة المنشأة الغذائية لمنع التلوث',
        steps: [
          { step: 'سلامة المياه والثلج (Water Quality)', desc: 'الفحص الدوري لصلاحية مياه الشرب المستخدمة في التصنيع والغسيل ومصادر البخار.' },
          { step: 'نظافة الأسطح الملامسة للغذاء (Contact Surfaces)', desc: 'تطبيق جداول التطهير الثلاثية (شطف، صابون غذائي، تعقيم معتمد) والمسحات البكتيرية.' },
          { step: 'منع التلوث التبادلي (Cross-Contamination)', desc: 'الفصل التام بين مناطق تداول المواد الخام والمنتج النهائي والتحكم في حركة العاملين.' },
          { step: 'مكافحة الآفات وإدارة المخلفات (Pest Control & Waste)', desc: 'التعاقد مع شركات مكافحة معتمدة، وتوزيع المصائد الضوئية، والتخلص الآمن من المخلفات.' }
        ],
        documentation: ['سجل مسحات الأسطح (Swab Test Log)', 'جدول التطهير اليومي (Sanitation Checklist)', 'سجل تقارير مكافحة الآفات (Pest Control File)']
      },
      {
        id: 'capa-rca',
        title: 'بروتوكول معالجة حالات عدم المطابقة وتحليل السبب الجذري (RCA)',
        badge: 'RCA & CAPA Framework',
        subtitle: 'المنهجية الفنية للتعامل مع المنتجات المعيبة وضمان عدم تكرار الأخطاء التصنيعية',
        steps: [
          { step: 'الاحتواء والتحريز الفوري (Immediate Containment)', desc: 'عزل الدفعة المتأثرة ووضع بطاقات الحجز الأحمر (Red Tagged) لمنع خروجها للسوق.' },
          { step: 'تحليل السبب الجذري (Root Cause Analysis)', desc: 'تطبيق تقنية الأسئلة الخمسة (5-Whys) ومخطط عظم السمكة (Ishikawa) لتشخيص الخلل الأساسي.' },
          { step: 'خطة الإجراء التصحيحي (Corrective Action)', desc: 'تعديل المعايير التشغيلية أو صيانة الماكينة أو إعادة تدريب العاملين للقضاء على السبب.' },
          { step: 'التحقق من الفاعلية (Effectiveness Check)', desc: 'متابعة الدفعات اللاحقة لمدة محددة للتحقق من زوال المشكلة نهائياً وإغلاق التقرير.' }
        ],
        documentation: ['نموذج تقرير عدم المطابقة (NCR Form)', 'مصفوفة تحليل 5-Whys', 'سجل إغلاق الإجراء الوقائي (CAPA Closure Log)']
      }
    ],
    faqHeading: 'دليل المعرفة والأسئلة الشائعة في سلامة الغذاء والجودة',
    faqSubtitle: 'إجابات علمية موثقة حول اشتراطات الهيئة القومية لسلامة الغذاء والمعايير الرقابية',
    faqs: [
      {
        q: 'ما هو الفرق التطبيقي بين نقاط التحكم الحرجة (CCPs) والمتطلبات المسبقة التشغيلية (OPRPs) والـ PRPs؟',
        a: 'برامج المتطلبات المسبقة (PRPs) هي الاشتراطات الأساسية للبيئة والبنية التحتية للمصنع (مثل نظافة المياه ومكافحة الآفات). أما الـ OPRP فهو إجراء تحكم أساسي لتقليل احتمالية حدوث خطر محدد ولكن بدون حد حرج رقمي صارم يمكن قياسه في ثوانٍ. بينما نقطة التحكم الحرجة (CCP) هي خطوة تصنيعية محددة لها حدود حرجة دقيقة قابلة للقياس الفوري (مثل درجة حرارة البسطرة 72°م لمدة 15 ثانية أو جهاز الكشف عن المعادن) والتي إذا فُقدت السيطرة عليها يصبح المنتج خطراً صحياً فورياً.'
      },
      {
        q: 'كيف تتوافق مؤهلات الحسن محمد مع اشتراطات الهيئة القومية لسلامة الغذاء (NFSA)؟',
        a: 'خريج كلية الزراعة جامعة عين شمس (2024) ببرامج متخصصة في سلامة وجودة الأغذية ومعتمد في نظم ISO 22000 و HACCP و GMP و GHP. يمتلك المعرفة الكاملة باشتراطات القائمة البيضاء (White List) للمصانع، ودليل فحص المنشآت الغذائية، والتسجيل لدى الهيئة، وتطبيق برامج التتبع وسحب المنتجات.'
      },
      {
        q: 'كيف يتم التعامل مع مخاطر مسببات الحساسية (Food Allergens) في خطوط الإنتاج الغذائي؟',
        a: 'من خلال مصفوفة إدارة مسببات الحساسية: تخصيص أدوات ومعدات مُميزة بالألوان لكل مسبب حساسية، وجدولة تشغيل المنتجات الخالية من الحساسية أولاً في بداية الوردية، وإجراء تنظيف وتطهير معتمد مع فحص مسحات بروتينات الحساسية (Allergen Lateral Flow Test) قبل تشغيل المنتجات الأخرى، وتدريب العمال على منع التلامس العرضي (Cross-Contact).'
      },
      {
        q: 'ما هي منهجية ضبط سلسلة التبريد (Cold Chain) للمنتجات الغذائية سريعة التلف؟',
        a: 'الالتزام التام بالمنطقة الآمنة لحفظ الأغذية المبردة (بين 0 إلى 4 درجات مئوية) والمجمدة (-18 درجة مئوية فأقل)، والابتعاد التام عن "منطقة الخطر الحراري" (Danger Zone بين 5 إلى 60 درجة مئوية) التي يتضاعف فيها النمو البكتيري سريعاً، مع الرصد المستمر عبر مسجلات درجات الحرارة الرقمية (Data Loggers) أثناء النقل والتخزين.'
      },
      {
        q: 'كيف يمكن للمصانع أو الشركات التواصل المباشر مع الحسن محمد لمناقشة فرص العمل؟',
        a: 'يمكن التواصل الفوري عبر الهاتف والمحادثة على الرقم 01143125143 أو عبر البريد الإلكتروني hm6574062@gmail.com أو عبر صفحة التواصل بالموقع. كما تتوفر نسخ السيرة الذاتية الرسمية بصيغتي PDF و Word للتحميل المباشر.'
      }
    ],
    contactHeading: 'تواصل مباشر واستفسارات التوظيف',
    contactSubtitle: 'متاح للعمل والانضمام المباشر لفرق توكيد الجودة (QA) ومراقبة الجودة (QC) بمصانع الأغذية',
    contactFormName: 'الاسم الكامل',
    contactFormEmail: 'البريد الإلكتروني',
    contactFormCompany: 'اسم الشركة / المنشأة الغذائية',
    contactFormSubject: 'الموضوع / المنصب المعني',
    contactFormMessage: 'تفاصيل الرسالة أو الاستفسار',
    contactFormSubmit: 'إرسال الرسالة عبر البريد',
    contactFormSuccess: 'تم تجهيز رسالتك وسيتم تحويلك لإرسالها مباشرة.',
    footerPrimary: 'الحسن محمد عبد الله عبد الغني — أخصائي توكيد وجودة الأغذية وسلامة الغذاء',
    footerLocation: 'الجيزة والقاهرة الكبرى، مصر • +201143125143 • hm6574062@gmail.com',
    cv: {
      title: 'السيرة الذاتية القياسية (ATS CV) | الحسن محمد عبد الله',
      previewEyebrow: 'نسخة طبق الأصل ومطابقة لأنظمة الفرز الآلي (ATS)',
      previewTitle: 'معاينة السيرة الذاتية القياسية بجدول خط كاليبري',
      previewDesc: 'تنسيق قياسي من عمود واحد بحدود جدول معتمدة، مُهيأ خصيصاً لاجتياز محركات قراءة السير الذاتية بالشركات العالمية والمحلية بنسبة 100%.',
      name: 'الحسن محمد عبد الله عبد الغني',
      locationAndPhone: 'الجيزة، مصر   01143125143 (20+)',
      email: 'hm6574062@gmail.com',
      linkedin: 'https://www.linkedin.com/in/alhassan-mohamed-184a8a286/',
      linkedinUrl: 'https://www.linkedin.com/in/alhassan-mohamed-184a8a286/',
      downloadPdf: 'تحميل السيرة الذاتية (PDF)',
      downloadDocx: 'تحميل النسخة القابلة للتعديل (Word)',
      printLabel: 'طباعة السيرة الذاتية',
      summaryHeading: 'الملخص المهني',
      summaryText: 'خريج كلية الزراعة (بكالوريوس 2024) متدرب في مجالات توكيد ومراقبة جودة وسلامة الأغذية (QA/QC) وفق 3 معايير أيزو رئيسية (ISO 22000:2018 و ISO 50001:2018 و ISO 14001)، وأطر نظام تحليل المخاطر ونقاط التحكم الحرجة (HACCP) والممارسات التصنيعية والصحية الجيدة (GMP/GHP). يمتلك خبرة في إجراء تحليلات المخاطر البيولوجية والكيميائية، وتصميم 6+ مخططات تدفق تصنيعية، وصياغة إجراءات التشغيل القياسية (SOPs)، وتدقيق برامج المتطلبات المسبقة (PRPs) في نماذج التصنيع الغذائي وعمليات الإنتاج الداجني التجاري.',
      educationHeading: 'المؤهل الدراسي',
      educationDegreeLabel: 'الدرجة العلمية:',
      educationDegree: 'بكالوريوس العلوم الزراعية',
      educationUniversityLabel: 'الجامعة:',
      educationUniversity: 'جامعة عين شمس – جمهورية مصر العربية',
      educationGraduationLabel: 'سنة التخرج:',
      educationGraduation: '2024',
      experienceHeading: 'الخبرة العملية والتدريب الميداني',
      experienceItems: [
        {
          titleLabel: 'المسمى الوظيفي:',
          title: 'متدرب جودة وسلامة الغذاء (برنامج تدريب نظم جودة وسلامة الأغذية)',
          orgLabel: 'الجهة:',
          org: 'معهد الجودة وسلامة الغذاء',
          respLabel: 'المسؤوليات والإنجازات:',
          bullets: [
            'تدقيق أطر الامتثال للجودة وإجراءات النظافة والتطهير وفق 3 معايير دولية (ISO 22000:2018 و ISO 50001:2018 و ISO 14001) والـ PRPs والممارسات التصنيعية الجيدة (GMP/GHP).',
            'قيادة تقييم المخاطر عبر 5+ خطوط إنتاج محاكاة، وتحديد ما يزيد عن 12 خطراً ميكروبيولوجياً وكيميائياً، ووضع الضوابط الوقائية لتحقيق امتثال كامل لاشتراطات النظافة الغذائية.'
          ]
        },
        {
          titleLabel: 'المسمى الوظيفي:',
          title: 'متدرب إنتاج دواجن',
          orgLabel: 'الشركة:',
          org: 'مزارع الصد لإنتاج الدواجن – مصر',
          respLabel: 'المسؤوليات والإنجازات:',
          bullets: [
            'الإشراف على دورات التشغيل اليومية وفحوصات سلامة القطيع وضبط بيئة العنابر لعنابر تجارية تضم أكثر من 10,000 طائر في منشأة دواجن نشطة.',
            'تطبيق بروتوكولات الأمان الحيوي وبرامج التطهير ثلاثية المراحل وتدابير الوقاية من الأمراض عبر 4+ عنابر، ومنع التلوث التبادلي والحفاظ على معدل بقاء يتجاوز 98%.'
          ]
        },
        {
          titleLabel: 'المسمى الوظيفي:',
          title: 'ممثل مبيعات – محادثات رقمية',
          orgLabel: 'الشركة:',
          org: 'أكاديمية لانس (LANS Academy)',
          durationLabel: 'الفترة:',
          duration: '2022 – 2023',
          respLabel: 'المسؤوليات والإنجازات:',
          bullets: [
            'تقديم الاستشارات لأكثر من 40 طالباً أسبوعياً عبر المحادثة المباشرة بشأن دورات التحاليل الطبية، وتحويل 20% من الاستفسارات إلى اشتراكات مدفوعة.',
            'تنسيق حملات التواصل الرقمي لأكثر من 5 برامج تدريبية بالتعاون مع فريق المبيعات، مما أسهم في زيادة تسجيل الطلاب بنسبة 25%.'
          ]
        },
        {
          titleLabel: 'الشركة:',
          title: 'مسؤول دعم عمليات وتوصيل',
          orgLabel: 'الشركة:',
          org: 'طلبات (Talabat)',
          durationLabel: 'الفترة:',
          duration: '2021 – 2022',
          respLabel: 'المسؤوليات والإنجازات:',
          bullets: [
            'معالجة أكثر من 80 استفساراً تشغيلياً يومياً للعملاء ومناديب التوصيل في بيئة عالية الكثافة، وخفض متوسط زمن الحل إلى أقل من 3 دقائق بنسبة رضا تفوق 95%.',
            'تنسيق المتابعة الحية لأكثر من 50 شريكاً من المطاعم ومناديب التوصيل لكل وردية، وتقليص حالات تأخير التوصيل بنسبة 15%.'
          ]
        }
      ],
      projectsHeading: 'المشاريع التطبيقية والأكاديمية',
      projectsProjectLabel: 'المشروع:',
      projectsProjectTitle: 'مشروع تصميم نظام سلامة الغذاء – مشروع تدريبي',
      projectsBullets: [
        'تصميم وتطوير خطة سلامة غذاء متكاملة (HACCP/FSMS) لخطوط تصنيع متعددة المراحل، وتطوير 6 مخططات تدفق تشغيلية، وبرامج متطلبات مسبقة (PRPs)، ومصفوفات تحليل المخاطر.',
        'تحديد 4 نقاط تحكم حرجة (CCPs) تشمل المحددات البيولوجية والكيميائية والفيزيائية، وتحديد الحدود الحرجة القياسية ونماذج المراقبة المستمرة بنسبة 100%.',
        'تصميم مسارات تحليل الأسباب الجذرية (RCA) وصياغة 8 بروتوكولات للإجراءات التصحيحية والوقائية (CAPA) لمنع تكرار حالات عدم المطابقة التصنيعية.'
      ],
      certificationsHeading: 'الشهادات المعتمدة',
      certificationsList: [
        'ISO 22000:2018 – نظم إدارة سلامة الغذاء (FSMS)',
        'ISO 50001:2018 – نظم إدارة الطاقة (EnMS)',
        'ISO 14001 – نظم الإدارة البيئية (EMS)',
        'HACCP – نظام تحليل المخاطر ونقاط التحكم الحرجة',
        'PRPs – برامج المتطلبات المسبقة للمنشآت الغذائية',
        'GMP – الممارسات التصنيعية الجيدة',
        'GHP – ممارسات النظافة الصحية الجيدة',
        'برنامج تدريب جودة وسلامة الأغذية – معهد الجودة وسلامة الغذاء',
        'ICDL – الرخصة الدولية لقيادة الحاسب الآلي (تطبيقات Microsoft Office)'
      ],
      technicalSkillsHeading: 'المهارات الفنية',
      technicalSkillsList: [
        'مبادئ الهاسب وتحليل المخاطر (HACCP)',
        'تقييم المخاطر البيولوجية والكيميائية',
        'نظم إدارة سلامة الغذاء (ISO 22000:2018)',
        'برامج المتطلبات المسبقة (PRPs)',
        'الممارسات التصنيعية الجيدة (GMP)',
        'ممارسات النظافة الصحية الجيدة (GHP)',
        'إدارة البيئة والطاقة (ISO 14001 & ISO 50001)',
        'تحليل الأسباب الجذرية (RCA) وإجراءات CAPA',
        'إجراءات التشغيل القياسية (SOPs) والتدقيق النوعي',
        'ضبط حالات عدم المطابقة والتفتيش الدوري'
      ],
      computerSkillsHeading: 'مهارات الحاسب الآلي',
      computerSkillsList: [
        'شهادة ICDL المعتمدة',
        'برامج مايكروسوفت إكسل و وورد و باوربوينت'
      ],
      languagesHeading: 'اللغات',
      languagesList: [
        'اللغة العربية: اللغة الأم (إتقان تام)',
        'اللغة الإنجليزية: مستوى متقدم'
      ]
    }
  },
  en: {
    topBadge: 'Ain Shams Agriculture 2024 Graduate • Available for QA/QC Roles in Giza & Cairo',
    colorPickerLabel: 'Theme:',
    name: 'El Hassan Mohamed Abd Alla Abd ElGhani',
    degreeBadge: 'B.Sc. in Agriculture (Ain Shams University, 2024)',
    role: 'Food Safety & Quality Assurance (QA/QC) Specialist • ISO 22000, HACCP, GMP & GHP Certified',
    phone: '+201143125143',
    email: 'hm6574062@gmail.com',
    linkedin: 'alhassan-mohamed',
    linkedinUrl: 'https://www.linkedin.com/in/alhassan-mohamed-184a8a286/',
    location: 'Giza, Egypt',
    nav: [
      { label: 'Overview', path: '/en' },
      { label: 'Protocols', path: '/en/procedures' },
      { label: 'QA Guide', path: '/en/faq' },
      { label: 'QA Lab Games', path: '/en/games' },
      { label: 'ATS Resume', path: '/en/cv' },
      { label: 'Contact', path: '/en/contact' }
    ],
    heroSubtitle: 'Food Safety, Quality Assurance (QA) & Quality Control (QC) Specialist • B.Sc. in Agriculture (Ain Shams University, 2024)',
    heroLede: 'Agriculture graduate with intensive theoretical and practical training in Food Safety and Quality Management Systems. Experienced in designing food safety systems, conducting biological, chemical, and physical hazard analysis, implementing ISO 22000:2018, ISO 50001:2018, ISO 14001, HACCP, PRPs, GMP, and GHP, and executing structured root cause investigation (RCA) and corrective actions (CAPA) for food manufacturing plants.',
    btnPdf: 'Download CV (PDF)',
    btnDocx: 'Download Editable (.DOCX)',
    btnCvPreview: 'Preview Formatted ATS CV',
    btnLinkedin: 'LinkedIn Profile',
    btnContact: 'Direct Contact',
    metrics: [
      { num: '7', label: 'Food Safety Standards', sub: 'ISO 22000:2018, ISO 50001, ISO 14001, HACCP, PRPs, GMP & GHP.' },
      { num: '2024', label: 'Ain Shams University', sub: 'B.Sc. in Agriculture with Food Quality & Safety Institute certification.' },
      { num: '100%', label: 'ATS-Compliant CV', sub: 'Standard single-column tabular layout matching corporate ATS parsers.' },
      { num: 'GZ/CAI', label: 'Giza & Greater Cairo', sub: 'Local resident, available immediately for full-time manufacturing QA/QC roles.' }
    ],
    standardsHeading: 'Core Standards & Food Safety Programs',
    standardsSubtitle: 'Comprehensive quality control frameworks for food processing lines and environmental compliance',
    standardsFilterAll: 'All (7)',
    standardsFilterIso: 'ISO Standards (3)',
    standardsFilterProgram: 'Food Safety Programs (4)',
    standards: [
      { code: 'ISO 22000:2018', title: 'Food Safety Management Systems (FSMS)', category: 'iso', desc: 'End-to-end food chain hazard control, interactive communication, system management, and PRPs.' },
      { code: 'ISO 50001:2018', title: 'Energy Management Systems (EnMS)', category: 'iso', desc: 'Systematic energy performance optimization and resource efficiency in food manufacturing plants.' },
      { code: 'ISO 14001', title: 'Environmental Management Systems (EMS)', category: 'iso', desc: 'Environmental compliance, waste reduction, and sustainable manufacturing operations.' },
      { code: 'HACCP', title: 'Hazard Analysis & Critical Control Points', category: 'program', desc: '7 principles of biological, chemical, and physical hazard identification, CCP monitoring, and verification.' },
      { code: 'PRPs', title: 'Prerequisite Programs', category: 'program', desc: 'Foundational sanitary and operational conditions required across food processing environments.' },
      { code: 'GMP', title: 'Good Manufacturing Practices', category: 'program', desc: 'Process control, equipment calibration, cross-contamination prevention, and batch documentation.' },
      { code: 'GHP', title: 'Good Hygiene Practices', category: 'program', desc: 'Personal hygiene, cleaning & sanitization schedules, pest control, and allergen management.' }
    ],
    experienceHeading: 'Professional Experience & Training',
    experienceItems: [
      {
        role: 'Food Quality and Safety Trainee (Food Quality and Safety Training Program)',
        org: 'Quality and Food Safety Institute',
        period: '2024',
        bullets: [
          'Audited quality compliance frameworks and sanitation procedures across 3 international standards (ISO 22000:2018, ISO 50001:2018, ISO 14001), PRPs, and Good Manufacturing Practices (GMP/GHP).',
          'Spearheaded hazard assessments across 5+ simulated plant production lines, identifying 12+ biological and chemical contamination risks and establishing preventive controls to achieve 100% food hygiene compliance.'
        ]
      },
      {
        role: 'Poultry Production Trainee',
        org: 'Al-Sad Poultry Production Farms – Egypt',
        period: 'Practical Training',
        bullets: [
          'Supervised daily production workflows, flock health inspections, and environmental housing controls for commercial batches of 10,000+ birds in an active poultry facility.',
          'Executed farm biosecurity protocols, 3-stage sanitation routines, and disease prevention measures across 4+ housing units, eliminating cross-contamination incidents and maintaining a 98%+ flock survival rate.'
        ]
      },
      {
        role: 'Sales Representative – Chat Sales',
        org: 'LANS Academy',
        period: '2022 – 2023',
        bullets: [
          'Advised 40+ prospective students weekly via live chat on medical analysis curricula, converting 20% of inquiries into paid course enrollments.',
          'Coordinated digital outreach campaigns across 5+ training programs in collaboration with a 4-member sales team, increasing student registration volume by 25%.'
        ]
      },
      {
        role: 'Operations & Customer Support Associate',
        org: 'Talabat',
        period: '2021 – 2022',
        bullets: [
          'Resolved 80+ live customer and dispatch inquiries daily in a high-volume delivery environment, cutting average resolution time to under 3 minutes and achieving a 95%+ satisfaction score.',
          'Directed real-time order recovery across 50+ restaurant partners and delivery couriers per shift, reducing late-delivery exceptions by 15%.'
        ]
      }
    ],
    projectsHeading: 'Academic & Practical Projects',
    projectsItems: [
      {
        title: 'Food Safety System Design – Training Project',
        subtitle: 'Quality and Food Safety Institute • 2024',
        bullets: [
          'Engineered a complete Food Safety Plan (HACCP/FSMS) for multi-stage food processing lines, developing 6 operational flowcharts, prerequisite programs (PRPs), and hazard analysis matrices.',
          'Established 4 Critical Control Points (CCPs) across biological, chemical, and physical parameters, defining measurable critical limits and 100% continuous monitoring logs.',
          'Designed root-cause analysis (RCA) workflows and 8 Corrective and Preventive Action (CAPA) protocols to eliminate recurring manufacturing nonconformities.'
        ]
      }
    ],
    certificationsHeading: 'Verified Certifications',
    certificationsItems: [
      'ISO 22000:2018 – Food Safety Management Systems (FSMS)',
      'ISO 50001:2018 – Energy Management Systems (EnMS)',
      'ISO 14001 – Environmental Management Systems (EMS)',
      'HACCP (Hazard Analysis and Critical Control Points)',
      'PRPs (Prerequisite Programs)',
      'GMP (Good Manufacturing Practices)',
      'GHP (Good Hygiene Practices)',
      'Food Quality and Safety Training Program – Quality and Food Safety Institute',
      'ICDL – Microsoft Office Applications'
    ],
    techCompetenciesHeading: 'Technical QA / QC Competencies',
    techCompetenciesItems: [
      'HACCP Principles & Hazard Analysis',
      'Biological & Chemical Risk Assessment',
      'FSMS System Design (ISO 22000:2018)',
      'Prerequisite Programs (PRPs)',
      'Good Manufacturing Practices (GMP)',
      'Good Hygiene Practices (GHP)',
      'Environmental & Energy Management (ISO 14001 & ISO 50001)',
      'Root Cause Analysis (RCA) & CAPA',
      'Standard Operating Procedures (SOPs) & Quality Auditing',
      'Nonconformity Control & Quality Inspection'
    ],
    compSkillsHeading: 'Computer Proficiency',
    compSkillsItems: [
      'ICDL Certified',
      'Microsoft Word (QA/SOP Documentation)',
      'Microsoft Excel (Inspection Logs & Metrics)',
      'Microsoft PowerPoint (Audit Presentations)'
    ],
    languagesHeading: 'Languages',
    languagesItems: [
      'Arabic — Native',
      'English — Advanced Professional'
    ],
    proceduresHeading: 'Food Safety & QA Inspection Protocols',
    proceduresSubtitle: 'Rigorous engineering methodologies for process verification, CCP validation, and food compliance',
    procedures: [
      {
        id: 'haccp-lifecycle',
        title: 'HACCP 7-Principle Implementation Lifecycle',
        badge: 'Codex Alimentarius HACCP',
        subtitle: 'Standardized international framework for biological, chemical, and physical hazard elimination',
        steps: [
          { step: '1. Conduct Hazard Analysis', desc: 'Identify biological, chemical, physical, and allergen hazards associated with all production steps.' },
          { step: '2. Determine Critical Control Points (CCPs)', desc: 'Apply the Codex decision tree to identify steps where control can be applied to prevent or eliminate hazards.' },
          { step: '3. Establish Critical Limits', desc: 'Define measurable criteria (temperature, time, pH, aw) that separate acceptability from unacceptability.' },
          { step: '4. Establish Monitoring Procedures', desc: 'Execute continuous automated and manual observation schedules to ensure CCPs remain within limits.' },
          { step: '5. Establish Corrective Actions', desc: 'Pre-planned corrective protocols executed immediately whenever a deviation from critical limits occurs.' },
          { step: '6. Establish Verification Procedures', desc: 'Perform calibration, microbial testing, and record reviews to confirm the HACCP system works effectively.' },
          { step: '7. Establish Documentation & Record Keeping', desc: 'Maintain complete traceability records, monitoring sheets, deviations, and audit logs.' }
        ],
        documentation: ['HACCP Master Plan', 'Critical Control Point Logs', 'Corrective Action (CAPA) Records']
      },
      {
        id: 'iso22000-fsms',
        title: 'ISO 22000:2018 FSMS PDCA Audit Cycle',
        badge: 'ISO 22000:2018 FSMS',
        subtitle: 'Risk-based management system aligning operational PRPs with strategic quality governance',
        steps: [
          { step: 'Plan: Context, Leadership & Hazard Control', desc: 'Determine external/internal issues, assign food safety roles, and formulate food safety policies.' },
          { step: 'Do: Operational Planning & PRPs', desc: 'Implement PRPs, trace systems, emergency preparedness, and OPRP/CCP hazard control plans.' },
          { step: 'Check: Performance Evaluation & Internal Audit', desc: 'Conduct internal audits, evaluate monitoring results, and analyze nonconformities.' },
          { step: 'Act: Continual Improvement', desc: 'Update the FSMS based on management reviews, audit findings, and updated regulatory standards.' }
        ],
        documentation: ['FSMS Manual', 'Internal Audit Schedules', 'Management Review Records']
      },
      {
        id: 'ssop-prps',
        title: 'Sanitation Standard Operating Procedures (SSOPs) & PRPs',
        badge: 'PRPs & SSOPs Compliance',
        subtitle: 'Foundational facility hygiene protocols preventing environmental contamination',
        steps: [
          { step: 'Water & Ice Potability Verification', desc: 'Routine chlorine residual testing and microbiological testing of all process water supplies.' },
          { step: 'Food-Contact Surface Cleanliness', desc: 'Three-stage sanitation regimen (rinse, food-grade detergent, chemical sanitization) verified with ATP bioluminescence.' },
          { step: 'Cross-Contamination Prevention', desc: 'Strict segregation of raw vs ready-to-eat processing zones, dedicated utensils, and controlled personnel traffic.' },
          { step: 'Pest Exclusion & Waste Disposal', desc: 'Sealed facility perimeters, ultrasonic/light insect traps, and daily locked waste removal.' }
        ],
        documentation: ['Daily Sanitation Checklists', 'ATP Swab Test Reports', 'Pest Control Service Manifests']
      },
      {
        id: 'capa-rca',
        title: 'Nonconformity Control & Root Cause Analysis (RCA)',
        badge: 'RCA & CAPA Framework',
        subtitle: 'Engineering methodology for defect quarantine, root cause discovery, and recurrence prevention',
        steps: [
          { step: 'Immediate Containment & Quarantine', desc: 'Apply red tags, halt affected processing lots, and segregate inventory to prevent release.' },
          { step: 'Root Cause Investigation (5-Whys / Fishbone)', desc: 'Interrogate machine, method, material, measurement, and man variables to find the underlying failure.' },
          { step: 'Corrective Action Deployment', desc: 'Repair calibration, adjust SOPs, or retrain operators to eliminate the root cause.' },
          { step: 'Verification of Effectiveness', desc: 'Audit subsequent 3 production batches to ensure the nonconformity has not reoccurred before case closure.' }
        ],
        documentation: ['Nonconformity Report (NCR)', '5-Whys Analysis Worksheet', 'CAPA Sign-Off Certificate']
      }
    ],
    faqHeading: 'Food Safety, QA/QC & Regulatory Knowledge Guide',
    faqSubtitle: 'Authoritative answers to critical food safety management, testing, and compliance questions',
    faqs: [
      {
        q: 'What is the practical distinction between CCPs, OPRPs, and PRPs?',
        a: 'Prerequisite Programs (PRPs) represent foundational conditions and sanitary infrastructure across the whole facility (e.g. facility cleaning, pest control, personal hygiene). Operational PRPs (OPRPs) are specific control measures designed to prevent significant hazards or reduce them to acceptable levels, but without measurable critical limits that can be monitored within seconds. Critical Control Points (CCPs) are specific points where a measurable, numerical critical limit (e.g. heating to 72°C for 15s or metal detection sensitivity of 1.5mm) must be maintained, and any loss of control requires immediate product quarantine.'
      },
      {
        q: 'How do El Hassan Mohamed\'s credentials align with Egyptian NFSA (National Food Safety Authority) requirements?',
        a: 'El Hassan holds a B.Sc. in Agriculture from Ain Shams University (2024) with specialized training in Food Safety and Quality Management Systems (ISO 22000:2018, HACCP, GMP, GHP). His training directly covers the NFSA facility registration checklist, traceability mandates, food factory White List compliance, and standard operating procedures required by Egyptian regulatory inspectors.'
      },
      {
        q: 'How are major food allergens managed on shared food manufacturing lines?',
        a: 'Through comprehensive allergen control plans: color-coded dedicated utensils, scheduling allergen-free runs at the start of shifts, validated wet/dry cleaning protocols verified via allergen-specific lateral flow test strips, and complete ingredient supplier documentation to prevent undeclared allergen cross-contact.'
      },
      {
        q: 'What is the standard methodology for maintaining cold chain integrity for perishable foods?',
        a: 'Strict adherence to temperature control: chilled perishable foods kept between 0°C and 4°C, and frozen inventory at -18°C or colder. This prevents food from entering the Temperature Danger Zone (5°C to 60°C) where pathogenic bacteria such as Salmonella and Clostridium perfringens multiply exponentially. Continuous monitoring via calibrated digital data loggers ensures end-to-end compliance.'
      },
      {
        q: 'How can employers or manufacturing plants contact El Hassan Mohamed for interviews?',
        a: 'Direct contact is available by phone at +201143125143, by email at hm6574062@gmail.com, or through the online inquiry form. ATS-compliant CVs in both PDF and Word (.DOCX) formats can be downloaded directly from the /cv page.'
      }
    ],
    contactHeading: 'Direct Contact & Employment Inquiries',
    contactSubtitle: 'Available immediately for full-time Food Safety, QA, and QC roles across Giza and Greater Cairo',
    contactFormName: 'Full Name',
    contactFormEmail: 'Email Address',
    contactFormCompany: 'Company / Food Facility',
    contactFormSubject: 'Subject / Role Details',
    contactFormMessage: 'Message / Inquiry Details',
    contactFormSubmit: 'Send Inquiry via Email',
    contactFormSuccess: 'Your message has been prepared and will open in your email client.',
    footerPrimary: 'El Hassan Mohamed Abd Alla Abd ElGhani — Food Safety & QA/QC Specialist',
    footerLocation: 'Giza & Greater Cairo, Egypt • +201143125143 • hm6574062@gmail.com',
    cv: {
      title: 'ATS CV | El Hassan Mohamed — Food Safety & QA/QC Specialist',
      previewEyebrow: 'ATS-Compliant Document Replica',
      previewTitle: 'Exact Bordered Calibri CV Preview',
      previewDesc: 'Matches the single-column bordered table format. Optimized for applicant tracking systems.',
      name: 'El Hassan Mohamed Abd Alla Abd ElGhani',
      locationAndPhone: 'Giza, Egypt  +201143125143',
      email: 'hm6574062@gmail.com',
      linkedin: 'https://www.linkedin.com/in/alhassan-mohamed-184a8a286/',
      linkedinUrl: 'https://www.linkedin.com/in/alhassan-mohamed-184a8a286/',
      downloadPdf: 'Download PDF CV',
      downloadDocx: 'Download Editable DOCX',
      printLabel: 'Print CV',
      summaryHeading: 'Summary',
      summaryText: 'Agriculture graduate (B.Sc., 2024) trained in Food Safety and Quality Assurance (QA/QC) across 3 core ISO standards (ISO 22000:2018, ISO 50001:2018, ISO 14001), HACCP, and GMP/GHP frameworks. Experienced in conducting biological and chemical hazard analyses, designing 6+ process flowcharts, drafting Standard Operating Procedures (SOPs), and auditing Prerequisite Programs (PRPs) across food processing models and commercial poultry operations.',
      educationHeading: 'Education',
      educationDegreeLabel: 'Degree:',
      educationDegree: "Bachelor's Degree in Agriculture (Bachelor of Agriculture)",
      educationUniversityLabel: 'University:',
      educationUniversity: 'Ain Shams University (ASU) – Egypt',
      educationGraduationLabel: 'Graduation Year:',
      educationGraduation: '2024',
      experienceHeading: 'Work Experience',
      experienceItems: [
        {
          titleLabel: 'Job Title:',
          title: 'Food Quality and Safety Trainee (Food Quality and Safety Training Program)',
          orgLabel: 'Organization:',
          org: 'Quality and Food Safety Institute',
          respLabel: 'Responsibilities & Achievements:',
          bullets: [
            'Audited quality compliance frameworks and sanitation procedures across 3 international standards (ISO 22000:2018, ISO 50001:2018, ISO 14001), PRPs, and Good Manufacturing Practices (GMP/GHP).',
            'Spearheaded hazard assessments across 5+ simulated plant production lines, identifying 12+ biological and chemical contamination risks and establishing preventive controls to achieve 100% food hygiene compliance.'
          ]
        },
        {
          titleLabel: 'Job Title:',
          title: 'Poultry Production Trainee',
          orgLabel: 'Company:',
          org: 'Al-Sad Poultry Production Farms – Egypt',
          respLabel: 'Responsibilities & Achievements:',
          bullets: [
            'Supervised daily production workflows, flock health inspections, and environmental housing controls for commercial batches of 10,000+ birds in an active poultry facility.',
            'Executed farm biosecurity protocols, 3-stage sanitation routines, and disease prevention measures across 4+ housing units, eliminating cross-contamination incidents and maintaining a 98%+ flock survival rate.'
          ]
        },
        {
          titleLabel: 'Job Title:',
          title: 'Sales Representative – Chat Sales',
          orgLabel: 'Company:',
          org: 'LANS Academy',
          durationLabel: 'Duration:',
          duration: '2022 – 2023',
          respLabel: 'Responsibilities & Achievements:',
          bullets: [
            'Advised 40+ prospective students weekly via live chat on medical analysis curricula, converting 20% of inquiries into paid course enrollments.',
            'Coordinated digital outreach campaigns across 5+ training programs in collaboration with a 4-member sales team, increasing student registration volume by 25%.'
          ]
        },
        {
          titleLabel: 'Company:',
          title: 'Talabat',
          orgLabel: 'Company:',
          org: 'Talabat',
          durationLabel: 'Duration:',
          duration: '2021 – 2022',
          respLabel: 'Responsibilities & Achievements:',
          bullets: [
            'Resolved 80+ live customer and dispatch inquiries daily in a high-volume delivery environment, cutting average resolution time to under 3 minutes and achieving a 95%+ satisfaction score.',
            'Directed real-time order recovery across 50+ restaurant partners and delivery couriers per shift, reducing late-delivery exceptions by 15%.'
          ]
        }
      ],
      projectsHeading: 'Academic & Practical Projects',
      projectsProjectLabel: 'Project:',
      projectsProjectTitle: 'Food Safety System Design – Training Project',
      projectsBullets: [
        'Engineered a complete Food Safety Plan (HACCP/FSMS) for multi-stage food processing lines, developing 6 operational flowcharts, prerequisite programs (PRPs), and hazard analysis matrices.',
        'Established 4 Critical Control Points (CCPs) across biological, chemical, and physical parameters, defining measurable critical limits and 100% continuous monitoring logs.',
        'Designed root-cause analysis (RCA) workflows and 8 Corrective and Preventive Action (CAPA) protocols to eliminate recurring manufacturing nonconformities.'
      ],
      certificationsHeading: 'Certifications',
      certificationsList: [
        'ISO 22000:2018 – Food Safety Management Systems (FSMS)',
        'ISO 50001:2018 – Energy Management Systems (EnMS)',
        'ISO 14001 – Environmental Management Systems (EMS)',
        'HACCP (Hazard Analysis and Critical Control Points)',
        'PRPs (Prerequisite Programs)',
        'GMP (Good Manufacturing Practices)',
        'GHP (Good Hygiene Practices)',
        'Food Quality and Safety Training Program – Quality and Food Safety Institute',
        'ICDL – Microsoft Office Applications'
      ],
      technicalSkillsHeading: 'Technical Skills',
      technicalSkillsList: [
        'HACCP & Hazard Analysis',
        'Biological & Chemical Risk Assessment',
        'Food Safety Management Systems (ISO 22000:2018)',
        'Prerequisite Programs (PRPs)',
        'Good Manufacturing Practices (GMP)',
        'Good Hygiene Practices (GHP)',
        'Environmental & Energy Management (ISO 14001 & ISO 50001)',
        'Root Cause Analysis (RCA) & CAPA',
        'Standard Operating Procedures (SOPs) & Quality Auditing',
        'Nonconformity Control & Quality Inspection'
      ],
      computerSkillsHeading: 'Computer Skills',
      computerSkillsList: [
        'ICDL (International Computer Driving License)',
        'Microsoft Excel, Word, and PowerPoint'
      ],
      languagesHeading: 'Languages',
      languagesList: [
        'Arabic: Native',
        'English: Advanced'
      ]
    }
  }
}
