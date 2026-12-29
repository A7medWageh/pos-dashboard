const fs = require('fs');
const lines = fs.readFileSync('src/i18n/messages.ts', 'utf8').split('\n');
const arLine = lines.find((l) => l.startsWith('export const arMessages'));
const enLine = lines.find((l) => l.startsWith('export const enMessages'));
const objSlice = (line) => line.slice(line.indexOf('{'), line.lastIndexOf('}') + 1);
const ar = JSON.parse(objSlice(arLine));
const en = JSON.parse(objSlice(enLine));
const AR_TO_EN = {};
for (const k of Object.keys(ar)) {
  const a = ar[k];
  const e = en[k];
  if (a && e && !(a in AR_TO_EN)) AR_TO_EN[a] = e;
}
const q = [
  'الإضافات', 'اضافات', 'قائمة التطبيقات', 'إدارة التطبيقات وباقاتها والإضافات',
  'الاجراءات', 'تم الانشاء  في', 'تم الانشاء في', 'شركة', 'باقة', 'الصورة',
  'الحالة', 'السعر السنوي', 'العنوان', 'الرابط', 'الباقات', 'التطبيقات',
  'الكود التعريفي', 'الشركات المشتركة', 'تطبيق', 'عرض', 'تعديل',
  'بحث بالعنوان أو الرابط...', 'ر.س', 'نشط', 'غير نشط', 'تفاصيل الإضافة',
  'تعديل إضافة', 'حفظ', 'العنوان بالعربي', 'العنوان بالإنجليزي', 'الوصف (عربي)',
  'الرئيسية', 'لا توجد بيانات', 'لا توجد بيانات متاحة', 'قائمة التطبيقات',
];
for (const k of q) console.log(JSON.stringify(k), '=>', JSON.stringify(AR_TO_EN[k]));
console.log('ar applications keys:', JSON.stringify({
  applications: ar.applications,
  applications_subtitle: ar.applications_subtitle,
  applications_list: ar.applications_list,
  addons: ar.addons,
  app_count: ar.app_count,
  addon_count: ar.addon_count,
  yearly_price: ar.yearly_price,
  created_at: ar.created_at,
  identifier_code: ar.identifier_code,
  title: ar.title,
  status: ar.status,
  image: ar.image,
  link: ar.link,
  packages: ar.packages,
}));
