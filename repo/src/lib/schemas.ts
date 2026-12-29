import { z } from "zod";
import {
  isCardExpiryNotPast,
  isValidCardNumber,
  parseCardExpiry,
} from "@/lib/card-payment";
import {
  isValidSaudiLocalPhone,
  SAUDI_PHONE_VALIDATION_MESSAGE,
} from "@/lib/phone-input";
import { containsUnicodeNumber } from "@/lib/shared/text";

const subscribeCardFields = {
  cardNumber: z
    .string()
    .min(1, "رقم البطاقة مطلوب")
    .refine(
      (v) => {
        const d = v.replace(/\D/g, "");
        return d.length >= 13 && d.length <= 19;
      },
      "أدخل رقم بطاقة صحيحاً (13–19 رقم)",
    )
    .refine((v) => isValidCardNumber(v), "رقم البطاقة غير صالح"),
  expiryDate: z
    .string()
    .min(1, "تاريخ الانتهاء مطلوب")
    .refine(
      (v) => parseCardExpiry(v) !== null,
      "تاريخ الانتهاء غير صالح (استخدم MM/YY)",
    )
    .refine(
      (v) => isCardExpiryNotPast(v),
      "البطاقة منتهية الصلاحية — اختر تاريخاً لاحقاً",
    ),
  cvv: z
    .string()
    .min(1, "رمز الأمان مطلوب")
    .regex(/^\d+$/, "رمز الأمان يجب أن يحتوي على أرقام فقط")
    .regex(/^\d{3,4}$/, "رمز الأمان غير صالح (3 أو 4 أرقام)"),
  cardHolder: z
    .string()
    .min(1, "اسم حامل البطاقة مطلوب")
    .min(2, "أدخل الاسم كما ظهر على البطاقة")
    .refine(
      (v) => !containsUnicodeNumber(v),
      "اسم حامل البطاقة يجب ألا يحتوي على أرقام",
    ),
};

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "البريد الإلكتروني مطلوب")
    .email("يرجى إدخال بريد إلكتروني صحيح"),
  password: z
    .string()
    .min(1, "كلمة المرور مطلوبة")
    .min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل"),
  remember: z.boolean().optional(),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, "البريد الإلكتروني مطلوب")
    .email("يرجى إدخال بريد إلكتروني صحيح"),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(1, "كلمة المرور مطلوبة")
      .min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل"),
    confirmPassword: z.string().min(1, "تأكيد كلمة المرور مطلوب"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "كلمة المرور وتأكيدها غير متطابقتين",
    path: ["confirmPassword"],
  });

const tenantUsernameField = z
  .string()
  .trim()
  .min(1, "اسم المستخدم مطلوب")
  .min(2, "اسم المستخدم يجب ألا يقل عن حرفين")
  .max(64, "اسم المستخدم يجب ألا يتجاوز 64 حرفاً");

const tenantFirstNameField = z
  .string()
  .min(1, "الاسم الأول مطلوب")
  .min(2, "الاسم الأول يجب ألا يقل عن حرفين")
  .refine(
    (v) => !containsUnicodeNumber(v),
    "الاسم الأول يجب ألا يحتوي على أرقام",
  );

const tenantLastNameField = z
  .string()
  .min(1, "اسم العائلة مطلوب")
  .min(2, "اسم العائلة يجب ألا يقل عن حرفين")
  .refine(
    (v) => !containsUnicodeNumber(v),
    "اسم العائلة يجب ألا يحتوي على أرقام",
  );

const tenantStoreNameField = z
  .string()
  .trim()
  .min(1, "اسم المتجر مطلوب")
  .min(2, "اسم المتجر يجب ألا يقل عن حرفين")
  .refine((v) => !/\s/.test(v), "اسم المتجر يجب أن يكون كلمة واحدة بدون مسافات")
  .refine(
    (v) => !/[\u0600-\u06FF]/.test(v),
    "اسم المتجر يجب ألا يحتوي على حروف عربية",
  );

const tenantPhoneField = z
  .string()
  .min(1, "رقم الجوال مطلوب")
  .refine((v) => isValidSaudiLocalPhone(v), SAUDI_PHONE_VALIDATION_MESSAGE);

export const registerSchema = z
  .object({
    firstName: tenantFirstNameField,
    lastName: tenantLastNameField,
    phone: tenantPhoneField,
    email: z.string().min(1, "البريد الإلكتروني مطلوب").email("يرجى إدخال بريد إلكتروني صحيح"),
    companyName: tenantStoreNameField,
    password: z.string().min(1, "كلمة المرور مطلوبة").min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف"),
    confirmPassword: z.string().min(1, "تأكيد كلمة المرور مطلوب"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "كلمة المرور وتأكيدها غير متطابقتين",
    path: ["confirmPassword"],
  });

export const contactSchema = z.object({
  name: z.string().min(1, "الاسم مطلوب").min(2, "الاسم يجب أن يكون حرفين على الأقل"),
  companyName: z.string().optional(),
  email: z.string().min(1, "البريد الإلكتروني مطلوب").email("يرجى إدخال بريد إلكتروني صحيح"),
  phone: tenantPhoneField,
  subject: z.string().min(1, "الموضوع مطلوب").min(3, "الموضوع يجب أن لا يقل عن 3 أحرف"),
  message: z.string().min(1, "نص الرسالة مطلوب").min(10, "الرسالة يجب أن لا تقل عن 10 أحرف"),
});

export const newsletterSchema = z.object({
  email: z
    .string()
    .min(1, "البريد الإلكتروني مطلوب")
    .email("يرجى إدخال بريد إلكتروني صحيح"),
});

/** نموذج تواصل الصفحة الرئيسية (مطابق لـ Nuxt homeContactSchema) */
export const homeContactSchema = z.object({
  name: z.string().min(1, "الاسم مطلوب").min(2, "الاسم يجب أن يكون حرفين على الأقل"),
  phone: tenantPhoneField,
  email: z.string().min(1, "البريد الإلكتروني مطلوب").email("يرجى إدخال بريد إلكتروني صحيح"),
  message: z.string().min(1, "نص الرسالة مطلوب").min(10, "الرسالة يجب أن لا تقل عن 10 أحرف"),
  });

export const editProfileSchema = z
  .object({
    username: tenantUsernameField,
    firstName: tenantFirstNameField,
    lastName: tenantLastNameField,
    phone: tenantPhoneField,
    email: z.string().min(1, "البريد الإلكتروني مطلوب").email("يرجى إدخال بريد إلكتروني صحيح"),
    companyName: tenantStoreNameField,
    password: z.string().min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف").optional().or(z.literal("")),
    confirmPassword: z.string().optional().or(z.literal("")),
  })
  .refine((d) => !d.password || d.password === d.confirmPassword, {
    message: "كلمة المرور وتأكيدها غير متطابقتين",
    path: ["confirmPassword"],
  });

const subscribeGuestFields = z.object({
  username: tenantUsernameField,
  firstName: tenantFirstNameField,
  lastName: tenantLastNameField,
  phone: tenantPhoneField,
  email: z.string().min(1, "البريد الإلكتروني مطلوب").email("يرجى إدخال بريد إلكتروني صحيح"),
  companyName: tenantStoreNameField,
  password: z.string().min(1, "كلمة المرور مطلوبة").min(8, "كلمة المرور يجب ألا تقل عن 8 أحرف"),
  confirmPassword: z.string().min(1, "تأكيد كلمة المرور مطلوب"),
});

export const subscribeGuestSchema = subscribeGuestFields
  .extend({
    cardNumber: z.string().optional(),
    cvv: z.string().optional(),
    cardHolder: z.string().optional(),
    expiryDate: z.string().optional(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "كلمة المرور وتأكيدها غير متطابقتين",
    path: ["confirmPassword"],
  });

/** ضيف مسجّل جديد + دفع (البطاقة مطلوبة) */
export const subscribeGuestPaySchema = subscribeGuestFields
  .extend({
    cardNumber: subscribeCardFields.cardNumber,
    cvv: subscribeCardFields.cvv,
    cardHolder: subscribeCardFields.cardHolder,
    expiryDate: subscribeCardFields.expiryDate,
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "كلمة المرور وتأكيدها غير متطابقتين",
    path: ["confirmPassword"],
  });

export const subscribeAuthSchema = z.object({
  cardNumber: subscribeCardFields.cardNumber,
  cvv: subscribeCardFields.cvv,
  cardHolder: subscribeCardFields.cardHolder,
  expiryDate: subscribeCardFields.expiryDate,
});

export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type HomeContactInput = z.infer<typeof homeContactSchema>;
export type EditProfileInput = z.infer<typeof editProfileSchema>;
export type SubscribeGuestInput = z.infer<typeof subscribeGuestSchema>;
export type SubscribeGuestPayInput = z.infer<typeof subscribeGuestPaySchema>;
export type SubscribeAuthInput = z.infer<typeof subscribeAuthSchema>;
