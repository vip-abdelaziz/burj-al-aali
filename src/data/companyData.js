// Default content for the whole site. Everything here can be overridden live from
// the Admin Dashboard (and persisted to Supabase when configured).

export const SITE_URL = 'https://burjalaali.com';

export const DEFAULT_SETTINGS = {
  nameAr: 'مؤسسة برج الأعالي للأمن والسلامة',
  nameEn: 'Burj Al Aali For Security & Safety Est.',
  shortAr: 'برج الأعالي',
  shortEn: 'BURJ AL AAALI',
  domain: 'burjalaali.com',
  email: 'info@burjalaali.com',
  phones: ['+966 56 673 3400', '+966 56 899 2558', '+966 54 566 3275'],
  whatsapp: '966566733400',
  addressAr: 'المملكة العربية السعودية - جدة - حي العزيزية - شارع غرناطة - مركز السيدير',
  addressEn: 'KSA - Jeddah - Al Aziziyah District - Granada Street - Solidere Center',
  mapQuery: 'Granada Street, Al Aziziyah, Jeddah, Saudi Arabia',
  showPrices: false,
};

export const DEFAULT_TEXTS = {
  heroBadge: 'تغطية شاملة لجميع مناطق المملكة العربية السعودية',
  heroTitle: 'برج الأعالي… أمانك يبدأ من هنا',
  heroSubtitle: 'نُصمّم الأمان ونحمي المكان',
  heroDescription:
    'شريككم الهندسي في توريد وتركيب وتشغيل وصيانة أنظمة الإطفاء والإنذار المبكر والسلامة، وإنهاء معاملات واعتمادات الدفاع المدني للشركات والمنشآت التجارية والصحية والصناعية وفق الكود السعودي SBC ومعايير NFPA.',
  aboutTitle: 'من نحن',
  aboutBody:
    'مؤسسة برج الأعالي للأمن والسلامة مؤسسة سعودية متخصصة في حلول الحماية من الحريق وأنظمة السلامة والأمن، مقرها جدة وتخدم عملاءها في جميع مناطق المملكة. نقدم خدماتنا للشركات وأصحاب المنشآت من مرحلة التصميم والتوريد حتى التركيب والتشغيل والصيانة الدورية، مع الالتزام الكامل بالكود السعودي للبناء SBC ومعايير NFPA وUL وASTM واشتراطات المديرية العامة للدفاع المدني.',
  vision:
    'أن نكون الخيار الأول للشركات والمنشآت في المملكة في مجال أنظمة الأمن والسلامة، عبر حلول هندسية موثوقة تحمي الأرواح والممتلكات وتدعم مستهدفات رؤية المملكة 2030.',
  mission:
    'تقديم أنظمة حماية متكاملة بأعلى معايير الجودة، بفريق فني مؤهل وتقنيات حديثة، وسرعة في التنفيذ والاستجابة، مع إنهاء اعتمادات الدفاع المدني بكفاءة.',
  goals:
    'رفع مستوى السلامة في المنشآت، الالتزام بالأنظمة والاشتراطات المحلية والدولية، وبناء شراكات طويلة الأمد قائمة على الثقة وجودة الخدمة.',
  quoteIntro:
    'أخبرنا عن منشأتك والأنظمة المطلوبة، وسيتواصل معك فريقنا الهندسي بعرض سعر مفصل خلال يوم عمل.',
  footerAbout:
    'حلول متكاملة لأنظمة الإطفاء والإنذار والسلامة واعتمادات الدفاع المدني في جميع مناطق المملكة العربية السعودية.',
};

export const COMPLIANCE = ['SBC', 'NFPA', 'NFPA 101', 'UL', 'ASTM', 'UBC', 'الدفاع المدني'];

export const STRENGTHS = [
  { icon: 'Zap', title: 'القوة والكفاءة', text: 'فرق تنفيذ ميدانية قادرة على إدارة مشاريع متعددة في وقت واحد وبجداول زمنية دقيقة.' },
  { icon: 'Award', title: 'الخبرة الواسعة', text: 'سجل حافل مع جهات حكومية وبنوك ومستشفيات وفنادق ومصانع في مختلف مناطق المملكة.' },
  { icon: 'Cpu', title: 'التقنيات الحديثة', text: 'أنظمة معنونة وذكية وغازات نظيفة معتمدة عالمياً من موردين موثوقين.' },
  { icon: 'ShieldCheck', title: 'الالتزام التام', text: 'تنفيذ مطابق لاشتراطات الدفاع المدني والكود السعودي ومعايير NFPA وUL.' },
];

export const DEFAULT_SERVICES = [
  {
    id: 'sim',
    icon: 'Wrench',
    title: 'التوريد والتركيب والتشغيل والصيانة',
    titleEn: 'Supply, Installation, Operation & Maintenance',
    summary: 'خدمات متكاملة تغطي دورة حياة النظام كاملة من التوريد حتى الصيانة الدورية وعقود التشغيل.',
    specs: [
      'توريد معدات معتمدة UL / FM من موردين موثوقين',
      'تركيب واختبار وتشغيل وفق NFPA 25 و NFPA 72',
      'عقود صيانة دورية ووقائية وطارئة',
      'تقارير فحص معتمدة لتجديد الترخيص',
    ],
    referencePrice: '',
    showPrice: false,
  },
  {
    id: 'civil-defense',
    icon: 'FileCheck2',
    title: 'معاملات واعتمادات الدفاع المدني',
    titleEn: 'Civil Defense Transactions & Approvals',
    summary: 'إدخال ومتابعة معاملات السلامة وتراخيص الدفاع المدني للمنشآت الجديدة والقائمة.',
    specs: [
      'دراسة المخططات ومطابقتها مع اشتراطات الدفاع المدني',
      'إعداد مخططات السلامة والإخلاء',
      'متابعة المعاملة حتى صدور الاعتماد',
      'شهادات سلامة وتجديد تراخيص',
    ],
    referencePrice: '',
    showPrice: false,
  },
  {
    id: 'sprinklers',
    icon: 'Droplets',
    title: 'شبكات الإطفاء والرش الآلي ومضخات الحريق',
    titleEn: 'Fire Pumps, Valves & Automatic Sprinkler Networks',
    summary: 'تصميم وتنفيذ شبكات الإطفاء المائية بكامل مكوناتها من المضخات حتى الرشاشات.',
    specs: [
      'مضخات حريق كهربائية وديزل ومضخات Jockey وBooster',
      'محابس Gate Valves و Alarm Check Valves',
      'رشاشات Pendent / Upright / Concealed / Sidewall',
      'حنفيات حريق Hydrants وصناديق خراطيم',
    ],
    referencePrice: '',
    showPrice: false,
  },
  {
    id: 'fire-alarm',
    icon: 'BellRing',
    title: 'شبكات الإنذار المبكر من الحريق',
    titleEn: 'Fire Early Warning & Alarm Systems',
    summary: 'أنظمة إنذار تقليدية ومعنونة وذكية ولاسلكية لكشف الحريق مبكراً وإدارة الإخلاء.',
    specs: [
      'أنظمة Conventional / Addressable / Intelligent / Wireless',
      'كواشف دخان وحرارة و Beam و Duct Detectors',
      'لوحات تحكم رئيسية وفرعية ولوحات Repeater',
      'صفارات وأجهزة إنذار ضوئية ونقاط كسر زجاج',
    ],
    referencePrice: '',
    showPrice: false,
  },
  {
    id: 'clean-agent',
    icon: 'Wind',
    title: 'أنظمة الإطفاء بالغازات النظيفة والخاصة',
    titleEn: 'Clean Agent & Specialized Fire Suppression',
    summary: 'حلول إطفاء بدون ماء للمواقع الحساسة: مراكز البيانات وغرف الاتصالات والمحولات.',
    specs: [
      'FM200 (HFC-227ea): آمن للأماكن المأهولة ولا يترك أثراً',
      'Novec 1230: صديق للبيئة لمراكز البيانات وغرف UPS والمنشآت الطبية',
      'CO2: للمحولات ومحطات التحويل والتوربينات وممرات الكابلات',
      'Aerosol: لمراكز البيانات وغرف الكهرباء',
    ],
    referencePrice: '',
    showPrice: false,
  },
  {
    id: 'kitchen-foam',
    icon: 'Flame',
    title: 'أنظمة إطفاء المطابخ والرغوة والبودرة الجافة',
    titleEn: 'Kitchen Hood, Foam & Dry Powder Systems',
    summary: 'أنظمة مطابقة لـ UL 300 و NFPA 96 للفنادق والمطاعم ومخاطر المنشآت الصناعية.',
    specs: [
      'أنظمة إطفاء شفاطات المطابخ Kitchen Hood (Wet Chemical)',
      'أنظمة الرغوة Foam لخزانات الوقود والمستودعات',
      'أنظمة البودرة الجافة Dry Powder للمخاطر الخاصة',
      'طفايات حريق بجميع الأنواع والأحجام',
    ],
    referencePrice: '',
    showPrice: false,
  },
  {
    id: 'exits-cctv',
    icon: 'Cctv',
    title: 'مخارج الطوارئ وأنظمة المراقبة',
    titleEn: 'Emergency Exits & Surveillance Cameras',
    summary: 'مسارات إخلاء آمنة وفق Life Safety Code (NFPA 101) وأنظمة كاميرات مراقبة CCTV.',
    specs: [
      'إضاءة طوارئ ولوحات مخارج Exit Signs',
      'أبواب مقاومة للحريق وتجهيزات مخارج الطوارئ',
      'كاميرات IP و Analog وأنظمة تسجيل NVR / DVR',
      'ربط ومراقبة عن بعد وتكامل مع أنظمة الإنذار',
    ],
    referencePrice: '',
    showPrice: false,
  },
];

export const SECTORS = [
  { icon: 'Hospital', title: 'المستشفيات والعيادات', text: 'حماية المرضى والأجهزة الحساسة بأنظمة غازات نظيفة وإنذار ذكي.' },
  { icon: 'Landmark', title: 'المباني الحكومية', text: 'حلول متوافقة مع اشتراطات الجهات الحكومية والدفاع المدني.' },
  { icon: 'GraduationCap', title: 'الجامعات والمدارس', text: 'أنظمة إنذار وإخلاء آمنة لبيئات تعليمية مزدحمة.' },
  { icon: 'Hotel', title: 'الفنادق والمنتجعات', text: 'أنظمة رش آلي وإطفاء مطابخ وإنذار لراحة النزلاء وسلامتهم.' },
  { icon: 'Factory', title: 'المصانع والمستودعات', text: 'أنظمة رغوة وبودرة وCO2 لمخاطر صناعية عالية.' },
  { icon: 'Building2', title: 'المباني التجارية والخاصة', text: 'حلول متكاملة للأبراج والمراكز التجارية والمجمعات السكنية.' },
];

export const CLIENT_CATEGORIES = [
  { id: 'all', label: 'الكل' },
  { id: 'gov', label: 'البنوك والجهات الحكومية' },
  { id: 'medical', label: 'القطاع الطبي' },
  { id: 'hospitality', label: 'الضيافة والترفيه' },
  { id: 'industrial', label: 'الصناعة والمقاولات والتجزئة' },
];

// Notable clients from the company profile. Add the rest of the client list
// here or from the Admin Dashboard → "المشاريع والعملاء".
export const DEFAULT_CLIENTS = [
  { id: 'c1', name: 'بنك البلاد', category: 'gov', city: 'جدة', featured: true },
  { id: 'c2', name: 'هيئة الهلال الأحمر السعودي', category: 'gov', city: 'جدة', featured: true },
  { id: 'c3', name: 'المركز الوطني للأرصاد', category: 'gov', city: 'جدة', featured: true },
  { id: 'c4', name: 'جلاكسو سميث كلاين', category: 'medical', city: 'جدة', featured: true },
  { id: 'c5', name: 'عيادات رام الطبية', category: 'medical', city: 'جدة', featured: true },
  { id: 'c6', name: 'فنادق راديسون بلو', category: 'hospitality', city: 'جدة', featured: true },
  { id: 'c7', name: 'كمبينسكي ينبع', category: 'hospitality', city: 'ينبع', featured: true },
  { id: 'c8', name: 'هوليداي إن', category: 'hospitality', city: 'جدة', featured: true },
  { id: 'c9', name: 'فوكو', category: 'hospitality', city: 'جدة', featured: false },
  { id: 'c10', name: 'هايبربيس بوليفارد سيتي الرياض', category: 'hospitality', city: 'الرياض', featured: true },
  { id: 'c11', name: 'مجموعة عبد المحسن الحكير', category: 'hospitality', city: 'جدة', featured: true },
  { id: 'c12', name: 'أسواق عبد الله العثيم', category: 'industrial', city: 'جدة', featured: true },
  { id: 'c13', name: 'مصنع مراعي الوطن', category: 'industrial', city: 'جدة', featured: true },
];

export const KSA_REGIONS = [
  'منطقة مكة المكرمة (جدة، مكة، الطائف)',
  'منطقة الرياض',
  'المنطقة الشرقية (الدمام، الخبر، الجبيل)',
  'منطقة المدينة المنورة (المدينة، ينبع)',
  'منطقة القصيم',
  'منطقة عسير',
  'منطقة تبوك',
  'منطقة حائل',
  'منطقة الحدود الشمالية',
  'منطقة جازان',
  'منطقة نجران',
  'منطقة الباحة',
  'منطقة الجوف',
];

export const FACILITY_SIZES = ['أقل من 500 م²', '500 - 2,000 م²', '2,000 - 10,000 م²', 'أكثر من 10,000 م²', 'عدة مواقع / فروع'];

export const NAV_LINKS = [
  { href: '#home', label: 'الرئيسية' },
  { href: '#about', label: 'من نحن' },
  { href: '#services', label: 'خدماتنا' },
  { href: '#sectors', label: 'القطاعات' },
  { href: '#clients', label: 'عملاؤنا' },
  { href: '#contact', label: 'تواصل معنا' },
];

// Demo accounts for local mode only (no Supabase). In production, accounts live in
// Supabase Auth + the `admin_profiles` table and these are never used.
export const DEMO_ADMINS = [
  { id: 'a1', name: 'المدير العام', email: 'super@burjalaali.com', password: 'Super@2025', role: 'super_admin' },
  { id: 'a2', name: 'محرر المحتوى', email: 'editor@burjalaali.com', password: 'Editor@2025', role: 'editor' },
];
