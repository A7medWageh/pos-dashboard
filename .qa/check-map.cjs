const fs = require('fs');
const s = fs.readFileSync('src/i18n/messages.ts', 'utf8');
const ai = s.indexOf('export const arMessages');
const ei = s.indexOf('export const enMessages');
const arText = s.slice(ai, ei);
const enText = s.slice(ei);
const parse = (t) => {
  const m = {};
  const re = /"([^"]+)":"([^"\\]*(?:\\.[^"\\]*)*)"/g;
  let x;
  while ((x = re.exec(t))) m[x[1]] = x[2];
  return m;
};
const ar = parse(arText);
const en = parse(enText);
const map = {};
for (const k of Object.keys(ar)) {
  const a = ar[k];
  const e = en[k];
  if (a && e && !(a in map)) map[a] = e;
}
const probes = [
  'العنوان',
  'الاجراءات',
  'الصورة',
  'الحالة',
  'التطبيقات',
  'بحث عن تطبيق...',
  'إضافة تطبيق',
  'نشط',
  'لا يوجد بيانات',
  'جرّب تعديل البحث أو أضف عنصرًا جديدًا',
  'الرئيسية',
  'الموقع الإلكتروني',
  'تفاصيل التطبيق',
  'ريال',
];
for (const p of probes) console.log(JSON.stringify(p), '=>', JSON.stringify(map[p]));
