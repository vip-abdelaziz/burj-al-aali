import CollectionTab from './CollectionTab';

// Field layouts for each list section in the dashboard.
const EDITOR_NOTE_PRICED = 'صلاحيتك: تعديل النصوص والأسعار للعناصر الحالية. الإضافة والحذف وإعادة الترتيب وإظهار السعر للأدمن الأساسي.';
const EDITOR_NOTE_TEXT = 'صلاحيتك: تعديل النصوص فقط. الإضافة والحذف وإعادة الترتيب وتغيير الصور للأدمن الأساسي.';

export const CertsTab = () => (
  <CollectionTab collectionKey="certificates" title="الشهادات والتقارير (بأسعار)" lockedNote={EDITOR_NOTE_PRICED}
    itemLabel={(c) => c.title}
    newItem={() => ({ tag: '', title: 'شهادة جديدة', price: '', unit: 'ر.س', points: [], cta: 'طلب عرض سعر', showPrice: true })}
    fields={[
      { key: 'title', label: 'اسم الشهادة / التقرير' },
      { key: 'tag', label: 'الوسم (أعلى البطاقة)' },
      { key: 'price', label: 'السعر', ltr: false },
      { key: 'unit', label: 'الوحدة (مثل: ر.س / شهادة)' },
      { key: 'points', label: 'النقاط', type: 'list' },
      { key: 'cta', label: 'نص الزر' },
      { key: 'showPrice', label: 'إظهار السعر على الموقع', type: 'toggle' },
    ]} />
);

export const PlansTab = () => (
  <CollectionTab collectionKey="plans" title="عقود الصيانة (AMC)" lockedNote={EDITOR_NOTE_PRICED}
    itemLabel={(p) => p.title}
    newItem={() => ({ tag: 'AMC', title: 'عقد صيانة جديد', price: 'حسب حجم المنشأة', points: [], cta: 'طلب عرض سعر', featured: false })}
    fields={[
      { key: 'title', label: 'اسم العقد' },
      { key: 'tag', label: 'الوسم' },
      { key: 'price', label: 'السعر / نص التسعير' },
      { key: 'cta', label: 'نص الزر' },
      { key: 'points', label: 'المزايا', type: 'list' },
      { key: 'featured', label: 'تمييز كـ «الأكثر طلباً»', type: 'toggle' },
    ]} />
);

export const MepTab = () => (
  <CollectionTab collectionKey="mep" title="أعمال MEP" lockedNote={EDITOR_NOTE_PRICED}
    itemLabel={(g) => g.title}
    newItem={() => ({ title: 'مجموعة جديدة', items: [] })}
    fields={[
      { key: 'title', label: 'عنوان المجموعة' },
      { key: 'items', label: 'البنود', type: 'list' },
    ]} />
);

export const TeamTab = () => (
  <CollectionTab collectionKey="team" title="فريق القيادة" lockedNote={EDITOR_NOTE_TEXT} imageFolder="team"
    itemLabel={(m) => `${m.name} — ${m.role}`}
    newItem={() => ({ name: 'اسم جديد', role: '', bio: '', photoUrl: '' })}
    fields={[
      { key: 'name', label: 'الاسم' },
      { key: 'role', label: 'المنصب' },
      { key: 'bio', label: 'نبذة', type: 'textarea' },
      { key: 'photoUrl', label: 'الصورة الشخصية (مربعة يفضل)', type: 'image' },
    ]} />
);

export const GalleryTab = () => (
  <CollectionTab collectionKey="gallery" title="أعمالنا (معرض الصور)" lockedNote={EDITOR_NOTE_TEXT} imageFolder="gallery"
    itemLabel={(g) => g.caption}
    newItem={() => ({ imageUrl: '', caption: '' })}
    fields={[
      { key: 'imageUrl', label: 'الصورة', type: 'image' },
      { key: 'caption', label: 'وصف الصورة' },
    ]} />
);

export const AccredTab = () => (
  <CollectionTab collectionKey="accreditations" title="الشهادات والاعتمادات" lockedNote={EDITOR_NOTE_TEXT}
    itemLabel={(a) => a.title}
    newItem={() => ({ title: 'اعتماد جديد', text: '', status: 'سارية' })}
    fields={[
      { key: 'title', label: 'العنوان' },
      { key: 'status', label: 'الحالة (سارية / مسجل / موثق)' },
      { key: 'text', label: 'الوصف', type: 'textarea' },
    ]} />
);
