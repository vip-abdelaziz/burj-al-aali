// Default content for the whole site. Everything here can be overridden live from
// the Admin Dashboard (and persisted to Supabase when configured).

import {
  HERO, STATS_STRIP, ABOUT_EXTRA, CERTIFICATES, INSPECTION, MAINTENANCE_PLANS, MAINTENANCE_NOTE,
  WORKS_GALLERY, TEAM, WHY_US, ACCREDITATIONS, ACCREDITATIONS_NOTE, CTA_BAND, ALL_CLIENTS, NAV_LINKS_V3,
} from './extraContent.js';

export { INSPECTION, CTA_BAND };

export const SITE_URL = 'https://burjalaali.com';

export const DEFAULT_SETTINGS = {
  nameAr: 'مؤسسة برج الأعالي للأمن والسلامة',
  nameEn: 'Burj Al Aali For Security & Safety Est.',
  shortAr: 'برج الأعالي',
  shortEn: 'BURJ AL AAALI',
  domain: 'burjalaali.com',
  email: 'info@burjalaali.com',
  // Owner decision (2026-11-30): one number only, used for calls and WhatsApp.
  phones: ['+966 56 163 7871'],
  whatsapp: '966561637871',
  addressAr: 'المملكة العربية السعودية - جدة - حي العزيزية - شارع غرناطة - مركز سوليدير',
  addressEn: 'KSA - Jeddah - Al Aziziyah District - Granada Street - Solidere Center',
  mapsUrl: 'https://maps.app.goo.gl/3PRZDQ3pSYM5DCTTA',
  showPrices: false,
};

// Every string here (and the two lists) is editable from Admin → النصوص.
export const DEFAULT_TEXTS = {
  heroBadge: HERO.badge,
  heroTitle: HERO.title,
  heroSubtitle: HERO.accent,
  heroDescription: HERO.description,
  aboutTitle: 'من نحن',
  aboutHeading: ABOUT_EXTRA.title,
  aboutLead: ABOUT_EXTRA.lead,
  aboutBody: ABOUT_EXTRA.body,
  aboutBody2: ABOUT_EXTRA.body2,
  aboutSectors: ABOUT_EXTRA.sectors,
  vision:
    'أن نكون الخيار الأول للشركات والمنشآت في المملكة في مجال أنظمة الأمن والسلامة، عبر حلول هندسية موثوقة تحمي الأرواح والممتلكات وتدعم مستهدفات رؤية المملكة 2030.',
  mission:
    'تقديم أنظمة حماية متكاملة بأعلى معايير الجودة، بفريق فني مؤهل وتقنيات حديثة، وسرعة في التنفيذ والاستجابة، مع إنهاء اعتمادات الدفاع المدني بكفاءة.',
  goals:
    'رفع مستوى السلامة في المنشآت، الالتزام بالأنظمة والاشتراطات المحلية والدولية، وبناء شراكات طويلة الأمد قائمة على الثقة وجودة الخدمة.',
  inspectionBadge: INSPECTION.badge,
  inspectionTitle: INSPECTION.title,
  inspectionIntro: INSPECTION.intro,
  inspectionNote: INSPECTION.note,
  maintenanceNote: MAINTENANCE_NOTE,
  accreditationsNote: ACCREDITATIONS_NOTE,
  ctaTitle: CTA_BAND.title,
  ctaText: CTA_BAND.text,
  workingHours: 'السبت – الخميس · واستجابة للطوارئ على مدار الساعة',
  quoteIntro:
    'أخبرنا عن منشأتك والأنظمة المطلوبة، وسيتواصل معك فريقنا الهندسي بعرض سعر مفصل خلال يوم عمل.',
  footerAbout:
    'حلول متكاملة لأنظمة الإطفاء والإنذار والسلامة واعتمادات الدفاع المدني في جميع مناطق المملكة العربية السعودية.',
  statsStrip: STATS_STRIP,
  whyUs: WHY_US,
};

export const COMPLIANCE = ['SBC', 'NFPA', 'NFPA 101', 'UL', 'ASTM', 'UBC', 'الدفاع المدني'];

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
  {
    id: 'drawings',
    icon: 'DraftingCompass',
    title: 'تصميم المخططات الهندسية للأمن والسلامة',
    titleEn: 'Shop Drawings & As-Built',
    summary: 'إعداد مخططات التنفيذ \u2066(Shop\u00a0Drawings)\u2069 والمخططات النهائية \u2066(As\u2011Built)\u2069، والتقارير الهندسية والحسابات الهيدروليكية معتمدة من مكتب الإستشارات الهندسية.',
    specs: [
      'إعداد مخططات التنفيذ \u2066(Shop\u00a0Drawings)\u2069',
      'إعداد المخططات النهائية \u2066(As\u2011Built)\u2069',
      'التقارير الهندسية',
      'الحسابات الهيدروليكية',
      'معتمدة من مكتب الإستشارات الهندسية',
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
  { id: 'industrial', label: 'الصناعة والمقاولات والتجارة' },
  { id: 'services', label: 'الخدمات والعقار والاستشارات' },
];

// Sector per client name; names not listed here fall under الصناعة والمقاولات والتجارة.
const CLIENT_SECTOR = {
  gov: ['المركز الوطني للأرصاد الجوية', 'بنك البلاد', 'هيئة الهلال الأحمر'],
  medical: ['شركة عيادات رام الطبية', 'مجمع عيادات رام للجلدية والأسنان', 'عيادات الصفوة الطبية', 'عيادات فيتالي الطبية',
    'شركة الإشراقات الصحية الأهلية', 'شركة الإسكان الطبي', 'شركة حيوية الجمال الطبية', 'شركة جلاكسو سميث كلاين'],
  hospitality: ['الشركة العربية الراقية لخدمات السفر', 'شركة مجموعة عبد المحسن الحكير للتنمية والسياحة', 'فندق راديسون بلو الكورنيش',
    'فندق راديسون بلو بلازا', 'قاعة راديسون النسيم', 'فندق كيمبنش ينبع', 'فندق هوليداي ان', 'فندق WA', 'فندق فوكو',
    'مؤسسة الجمل الصغير للترفيه', 'هايبر سبيس - البوليفارد سيتي الرياض'],
  services: ['شركة مدرسة المعرفة العالمية المحدودة', 'شركة ملتقى التجار لحاضنات ومسرعات الأعمال',
    'شركة ديار الرأفة للاستثمار والتطوير العقاري المحدودة', 'شركة فنون الهندسة', 'شركة بيتس أرابيا', 'شركة المنطقة السادسة للخدمات التجارية',
    'شركة رئال للتطوير العقاري', 'شركة سكوير روت للخدمات اللوجستية', 'شركة سكوير روت للخدمات البحرية', 'شركة إيرون ماونتن المحدودة',
    'شركة الخبراء المميزين للاستشارات الهندسية', 'شركة فئة للاستشارات الهندسية', 'شركة سي بي آر إي للخدمات الاستشارية المحدودة',
    'شركة العوفي للشحن العالمي', 'شركة الساقية الذهبية'],
};
// The clients that were already featured before the full list was added.
const FEATURED = new Set(['المركز الوطني للأرصاد الجوية', 'بنك البلاد', 'هيئة الهلال الأحمر', 'شركة عيادات رام الطبية',
  'شركة جلاكسو سميث كلاين', 'شركة مجموعة عبد المحسن الحكير للتنمية والسياحة', 'أسواق عبدالله العثيم - المنطقة الغربية',
  'فندق راديسون بلو الكورنيش', 'فندق راديسون بلو بلازا', 'فندق كيمبنش ينبع', 'فندق هوليداي ان',
  'مصنع مراعي الوطن للصناعات الغذائية', 'هايبر سبيس - البوليفارد سيتي الرياض']);

const sectorOf = (name) => Object.keys(CLIENT_SECTOR).find((k) => CLIENT_SECTOR[k].includes(name)) || 'industrial';
const pad = (n) => String(n).padStart(2, '0');

// Kept in the exact order of the company profile (ALL_CLIENTS) — never re-sorted in code.
export const DEFAULT_CLIENTS = ALL_CLIENTS.map((name, i) => ({
  id: `cl-${pad(i + 1)}`,
  name,
  category: sectorOf(name),
  city: '',
  project: '',
  featured: FEATURED.has(name),
  sortOrder: i,
}));

/* ------------------------- new editable collections ------------------------- */
export const DEFAULT_CERTIFICATES = CERTIFICATES.map((c, i) => ({ id: `cert-${i + 1}`, showPrice: true, ...c, sortOrder: i }));
export const DEFAULT_PLANS = MAINTENANCE_PLANS.map((p, i) => ({ id: `amc-${i + 1}`, featured: false, ...p, sortOrder: i }));
export const DEFAULT_TEAM = TEAM.map((t, i) => ({ id: `team-${i + 1}`, name: t.name, role: t.role, bio: t.bio, photoUrl: `/images/team/${t.photo}`, sortOrder: i }));
export const DEFAULT_GALLERY = WORKS_GALLERY.map((g, i) => ({ id: `work-${i + 1}`, imageUrl: `/images/gallery/${g.file}`, caption: g.caption, sortOrder: i }));
export const DEFAULT_ACCREDITATIONS = ACCREDITATIONS.map((a, i) => ({ id: `accred-${i + 1}`, ...a, sortOrder: i }));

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

export const NAV_LINKS = NAV_LINKS_V3;

// Demo accounts for demo mode only (no Supabase keys). They live in demoAdmins.json and
// vite.config.js injects them as __DEMO_ADMINS__ only when the build has no Supabase keys,
// so the published (Supabase) build never contains them. In production, accounts live in
// Supabase Auth + the `admin_profiles` table.
/* global __DEMO_ADMINS__ */
export const DEMO_ADMINS = typeof __DEMO_ADMINS__ !== 'undefined' ? __DEMO_ADMINS__ : [];
