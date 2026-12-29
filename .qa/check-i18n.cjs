const fs = require('fs');
const s = fs.readFileSync('src/i18n/messages.ts', 'utf8');
const ai = s.indexOf('arMessages');
const ei = s.indexOf('enMessages');
const arPart = s.slice(ai, ei);
const enPart = s.slice(ei);
const parse = (part) => {
  const m = {};
  const re = /"((?:[^"\\]|\\.)*)"\s*:\s*"((?:[^"\\]|\\.)*)"/g;
  let x;
  while ((x = re.exec(part))) m[x[1]] = x[2];
  return m;
};
const ar = parse(arPart);
const en = parse(enPart);
const rev = {};
for (const k of Object.keys(ar)) {
  if (ar[k] && en[k] && !(ar[k] in rev)) rev[ar[k]] = en[k];
}
const wanted = [
  'رجوع', 'تفاصيل المشترك', 'العودة الرئيسية', 'لا توجد نتائج عند البحث بالبيانات المعطاة',
  'النشرة البريدية', 'الرقم التعريفي', 'تم الانشاء  في', 'تم الانشاء في', 'الاجراءات',
  'عرض', 'مسح البحث', 'لا يوجد بيانات', 'جرّب تعديل البحث أو أضف عنصرًا جديدًا',
  'بحث', 'الرئيسية', 'الموقع الإلكتروني', 'التفاصيل', 'الحالة', 'نشط', 'غير نشط',
  'إغلاق', 'البريد الالكتروني',
];
for (const w of wanted) console.log(JSON.stringify(w), '=>', JSON.stringify(rev[w]));
