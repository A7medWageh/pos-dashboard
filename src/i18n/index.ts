import { arMessages as catalogAr, enMessages as catalogEn } from './messages';
import { MODULE_AR_TO_EN } from './moduleTranslations';
import { EXTRA_AR, EXTRA_EN } from './liveExtras';

export const arMessages: Record<string, string> = { ...catalogAr, ...EXTRA_AR };
export const enMessages: Record<string, string> = { ...catalogEn, ...EXTRA_EN };

export type Lang = 'ar' | 'en';

export const LANG_KEY = 'lang';

export const getStoredLang = (): Lang => (localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar');

// Arabic-source -> English dictionary, built from the live app's key/value pairs so the
// exact wording shipped by the product is reused. Collisions keep the first occurrence.
const AR_TO_EN: Record<string, string> = {};
for (const key of Object.keys(arMessages)) {
  const ar = arMessages[key];
  const en = enMessages[key];
  if (ar && en && !(ar in AR_TO_EN)) AR_TO_EN[ar] = en;
}

// Strings authored in this clone that have no verbatim counterpart in the live catalog.
const EXTRA_AR_TO_EN: Record<string, string> = {
  'تبديل المظهر': 'Toggle theme',
  'ابحث في الصفحات': 'Search pages',
  'تأكيد الحذف': 'Confirm delete',
  'لا يمكن التراجع عن هذا الإجراء.': 'This action cannot be undone.',
  'إلغاء': 'Cancel',
  'حفظ': 'Save',
  'جارٍ التحميل...': 'Loading...',
  'جاري التحميل...': 'Loading...',
  'حدث خطأ': 'Something went wrong',
  'إعادة المحاولة': 'Retry',
  'إعادة تحميل الصفحة': 'Reload page',
  'لا توجد نتائج': 'No results',
  'لا توجد نتائج مطابقة لـ': 'No results matching',
  'الصفحة غير موجودة': 'Page not found',
  'العودة للرئيسية': 'Back to home',
  'مدير النظام': 'System Administrator',
  'بحث بالاسم أو البريد أو الهاتف': 'Search by name, email or phone',
  'الاسم الكامل': 'Full name',
  'المسمى الوظيفي': 'Job title',
  'حفظ التغييرات': 'Save changes',
  'تاريخ الانضمام': 'Joined date',
  'آخر دخول': 'Last login',
  'الدور': 'Role',
  'تغيير الصورة': 'Change photo',
  'كلمة المرور الجديدة': 'New password',
  'تأكيد كلمة المرور الجديدة': 'Confirm new password',
  'اعادة التعيين': 'Reset',
  'تحديث كلمة المرور': 'Update password',
  'الامان': 'Security',
  'اعدادات الملف الشخصي': 'Account settings',
  'الإعدادات العامة': 'General settings',
  'الرئيسية': 'Home',
  'لديك إشعار عاجل جديد': 'You have a new urgent notification',
  'لديك إشعار جديد': 'You have a new notification',
  'تم تعليم جميع الإشعارات كمقروءة': 'All notifications marked as read',
  'اضغط لرفع صورة — PNG': 'Click to upload image — PNG',
  'PNG, JPG حتى 2MB': 'PNG, JPG up to 2MB',
  'المعرف (Slug)': 'Slug',
  'تمت الإضافة بنجاح': 'Added successfully',
  'عرض في الويب سايت': 'Show on website',
};

Object.assign(AR_TO_EN, EXTRA_AR_TO_EN);
Object.assign(AR_TO_EN, MODULE_AR_TO_EN);

export const translate = (lang: Lang, source: string): string => {
  if (lang === 'ar') return source;
  return AR_TO_EN[source.trim()] ?? source;
};

// Hook-free translator for use outside React components (module constants,
// render helpers, non-component files). Safe because switching language
// persists the choice and full-reloads the app.
export const tr = (source: string): string => translate(getStoredLang(), source);

export const translateKey = (lang: Lang, key: string): string => {
  const dict = lang === 'ar' ? arMessages : enMessages;
  return dict[key] ?? arMessages[key] ?? key;
};

export const interpolate = (template: string, vars: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (_, name: string) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : `{${name}}`
  );

export { interpolate as interpolateMessage };
