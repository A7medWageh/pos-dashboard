import { formatApiErrorMessage } from "@/lib/shared/errors";
import type { ApiGet, ApiPost, ApiPut } from "@/lib/http-types";
import type {
  AuthUser,
  LoginOutcome,
  SimpleOutcome,
  TenantEnvelope,
  TenantOwnerProfile,
  TenantProfilePatchFormFields,
  TenantRegisterOutcome,
  TenantRecord,
  RegisterTenantPayload,
  ValidateRegisterPayload,
  VerifyOutcome,
} from "./types";

export const TENANT_OWNER_PATHS = {
  login: "/tenant-owner/login",
  logout: "/tenant-owner/logout",
  sendOtp: "/tenant-owner/send-otp",
  resendOtp: "/tenant-owner/resend-otp",
  verify: "/tenant-owner/verify",
  resetPassword: "/tenant-owner/reset-password",
  validateRegister: "/tenant-owner/validate_register_tenant",
  registerTenant: "/tenant-owner/register_tenant",
  profile: "/tenant-owner/profile",
  tenant: "/tenant-owner/tenant",
} as const;

const tenantPostJson = {
  sendOtp: (email: string) => ({ email }),
  resendOtp: (email: string) => ({ email }),
  verify: (email: string, code: string) => ({ email, code }),
  resetPassword: (
    email: string,
    token: string,
    password: string,
    password_confirmation: string,
  ) => ({ email, token, password, password_confirmation }),
};

function readToken(
  body: Record<string, unknown> | undefined,
): string | null {
  if (!body) return null;
  const t = body.access_token ?? body.token ?? body.accessToken;
  return typeof t === "string" ? t : null;
}

function readUser(
  body: Record<string, unknown> | undefined,
): AuthUser | null {
  if (!body) return null;
  const u = body.user ?? body.tenant_owner ?? body.tenantOwner;
  if (u && typeof u === "object") return u as AuthUser;
  const t = body.tenant;
  if (t && typeof t === "object") {
    const o = t as Record<string, unknown>;
    const company_name =
      typeof o.company_name === "string" ? o.company_name : undefined;
    const username =
      typeof o.username === "string" ? o.username : undefined;
    return {
      id: o.id as string | number | undefined,
      username,
      company_name,
      email: typeof o.email === "string" ? o.email : undefined,
      phone: typeof o.phone === "string" ? o.phone : undefined,
      status: typeof o.status === "string" ? o.status : undefined,
      name: (company_name || username || undefined) as string | undefined,
    };
  }
  return null;
}

export function parseLoginResponse(
  data: TenantEnvelope | null | undefined,
  httpError: unknown,
): LoginOutcome {
  if (httpError) {
    return { success: false, message: formatApiErrorMessage(httpError) };
  }
  if (!data || typeof data !== "object") {
    return { success: false, message: "تعذر إتمام الطلب" };
  }
  if (!data.status) {
    return {
      success: false,
      message: data.message || "بيانات الدخول غير صحيحة",
    };
  }

  const rawBody = data.body;
  const body =
    rawBody && typeof rawBody === "object"
      ? (rawBody as Record<string, unknown>)
      : undefined;
  const rootExtra = data as TenantEnvelope & Record<string, unknown>;
  const token = readToken(body) ?? readToken(rootExtra);
  if (!token) {
    return {
      success: false,
      message: data.message || "لم يتم استلام رمز الجلسة",
    };
  }

  const user = readUser(body) ?? readUser(rootExtra);
  return { success: true, message: data.message, token, user };
}

export function parseSimpleEnvelope(
  data: TenantEnvelope | null | undefined,
  httpError: unknown,
  fallbackFail: string,
  fallbackOk: string,
): SimpleOutcome {
  if (httpError) {
    return { success: false, message: formatApiErrorMessage(httpError) };
  }
  if (!data || typeof data !== "object") {
    return { success: false, message: "تعذر إتمام الطلب" };
  }
  if (!data.status) {
    return {
      success: false,
      message: data.message?.trim() || fallbackFail,
    };
  }
  return { success: true, message: data.message || fallbackOk };
}

export function parseVerifyResponse(
  data: TenantEnvelope | null | undefined,
  httpError: unknown,
): VerifyOutcome {
  if (httpError) {
    return { success: false, message: formatApiErrorMessage(httpError) };
  }
  if (!data || typeof data !== "object") {
    return { success: false, message: "تعذر إتمام الطلب" };
  }
  if (!data.status) {
    return {
      success: false,
      message: data.message?.trim() || "رمز غير صحيح",
    };
  }
  const raw = data.body;
  const body =
    raw && typeof raw === "object"
      ? (raw as Record<string, unknown>)
      : undefined;
  const token = typeof body?.token === "string" ? body.token : null;
  if (!token) {
    return {
      success: false,
      message: data.message || "لم يتم استلام رمز إعادة التعيين",
    };
  }
  return {
    success: true,
    message: data.message || "تم التحقق بنجاح",
    token,
  };
}

export function parseProfileBody(
  data: TenantEnvelope | null | undefined,
): TenantOwnerProfile | null {
  if (!data?.status || !data.body || typeof data.body !== "object")
    return null;
  const b = data.body as Record<string, unknown>;
  if (b.tenant_owner && typeof b.tenant_owner === "object")
    return b.tenant_owner as TenantOwnerProfile;
  if (b.profile && typeof b.profile === "object")
    return b.profile as TenantOwnerProfile;
  if (b.id != null || b.username != null || b.email != null)
    return b as TenantOwnerProfile;
  return null;
}

export function parseTenantBody(
  data: TenantEnvelope | null | undefined,
): TenantRecord | null {
  if (!data?.status || !data.body || typeof data.body !== "object")
    return null;
  const b = data.body as Record<string, unknown>;
  const t = b.tenant;
  if (t && typeof t === "object") return t as TenantRecord;
  return null;
}

/** `pos_link` من API — مثال: asdasdasd32.dev.7lerp.com → https://... */
export function formatTenantStoreUrl(posLink: string | null | undefined): string {
  const s = `${posLink ?? ""}`.trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  return `https://${s.replace(/^\/+/, "")}`;
}

export async function requestTenantLogin(
  post: ApiPost,
  email: string,
  password: string,
) {
  const res = await post<TenantEnvelope>(
    TENANT_OWNER_PATHS.login,
    { email, password },
    { omitAuthorization: true, skipErrorToast: true, skipAuthRedirect: true },
  );
  return parseLoginResponse(res.data, res.error);
}

export async function requestTenantLogout(post: ApiPost) {
  const res = await post<TenantEnvelope>(
    TENANT_OWNER_PATHS.logout,
    {},
    { skipErrorToast: true },
  );
  return parseSimpleEnvelope(
    res.data,
    res.error,
    "تعذر تسجيل الخروج",
    "تم تسجيل الخروج",
  );
}

export async function requestTenantSendOtp(apiPost: ApiPost, email: string) {
  const res = await apiPost<TenantEnvelope>(
    TENANT_OWNER_PATHS.sendOtp,
    tenantPostJson.sendOtp(email),
    { omitAuthorization: true, skipErrorToast: true },
  );
  return parseSimpleEnvelope(
    res.data,
    res.error,
    "تعذر إرسال الرمز",
    "تم إرسال الرمز بنجاح",
  );
}

export async function requestTenantResendOtp(apiPost: ApiPost, email: string) {
  const res = await apiPost<TenantEnvelope>(
    TENANT_OWNER_PATHS.resendOtp,
    tenantPostJson.resendOtp(email),
    { omitAuthorization: true, skipErrorToast: true },
  );
  return parseSimpleEnvelope(
    res.data,
    res.error,
    "تعذر إرسال الرمز",
    "تم إرسال الرمز بنجاح",
  );
}

export async function requestTenantVerify(
  apiPost: ApiPost,
  email: string,
  code: string,
) {
  const res = await apiPost<TenantEnvelope>(
    TENANT_OWNER_PATHS.verify,
    tenantPostJson.verify(email, code),
    { omitAuthorization: true, skipErrorToast: true },
  );
  return parseVerifyResponse(res.data, res.error);
}

export async function requestTenantResetPassword(
  apiPost: ApiPost,
  email: string,
  token: string,
  password: string,
  password_confirmation: string,
) {
  const res = await apiPost<TenantEnvelope>(
    TENANT_OWNER_PATHS.resetPassword,
    tenantPostJson.resetPassword(email, token, password, password_confirmation),
    { omitAuthorization: true, skipErrorToast: true },
  );
  return parseSimpleEnvelope(
    res.data,
    res.error,
    "تعذر تغيير كلمة المرور",
    "تم تغيير كلمة المرور",
  );
}

export async function requestTenantValidateRegister(
  post: ApiPost,
  payload: ValidateRegisterPayload,
) {
  const res = await post<TenantEnvelope>(
    TENANT_OWNER_PATHS.validateRegister,
    payload,
    { omitAuthorization: true, skipErrorToast: true },
  );
  return parseSimpleEnvelope(
    res.data,
    res.error,
    "تعذر إتمام التسجيل",
    "تم التحقق من البيانات بنجاح",
  );
}

export function parseTenantRegisterResponse(
  data: TenantEnvelope | null | undefined,
  httpError: unknown,
): TenantRegisterOutcome {
  if (httpError) {
    return { success: false, message: formatApiErrorMessage(httpError) };
  }
  if (!data || typeof data !== "object") {
    return { success: false, message: "تعذر إتمام الطلب" };
  }
  if (!data.status) {
    return {
      success: false,
      message: data.message?.trim() || "تعذر إتمام إنشاء الحساب",
    };
  }

  const rawBody = data.body;
  const body =
    rawBody && typeof rawBody === "object"
      ? (rawBody as Record<string, unknown>)
      : undefined;
  const rootExtra = data as TenantEnvelope & Record<string, unknown>;
  const token = readToken(body) ?? readToken(rootExtra);

  if (!token) {
    return {
      success: true,
      message: data.message || "تم إنشاء الحساب بنجاح",
      noSession: true as const,
    };
  }

  const user = readUser(body) ?? readUser(rootExtra);
  return { success: true, message: data.message, token, user };
}

export async function requestTenantRegister(
  post: ApiPost,
  payload: RegisterTenantPayload,
) {
  const res = await post<TenantEnvelope>(
    TENANT_OWNER_PATHS.registerTenant,
    payload,
    { omitAuthorization: true, skipErrorToast: true },
  );
  return parseTenantRegisterResponse(res.data, res.error);
}

export async function requestTenantProfile(get: ApiGet) {
  const res = await get<TenantEnvelope>(TENANT_OWNER_PATHS.profile, {
    skipErrorToast: true,
  });
  if (res.error) return null;
  return parseProfileBody(res.data);
}

export function buildTenantProfilePatchFormData(
  fields: TenantProfilePatchFormFields,
  avatarFile?: File | null,
): FormData {
  const fd = new FormData();
  fd.append("_method", "PATCH");
  fd.append("username", fields.username);
  fd.append("email", fields.email);
  fd.append("phone", fields.phone);
  fd.append("first_name", fields.first_name);
  fd.append("last_name", fields.last_name);
  fd.append("company_name", fields.company_name);
  if (fields.password) {
    fd.append("password", fields.password);
    fd.append(
      "password_confirmation",
      fields.password_confirmation || fields.password,
    );
  }
  if (avatarFile) fd.append("avatar", avatarFile);
  return fd;
}

export async function requestTenantProfileMultipartPost(
  post: ApiPost,
  formData: FormData,
) {
  const res = await post<TenantEnvelope>(
    TENANT_OWNER_PATHS.profile,
    formData,
    { skipErrorToast: true },
  );
  return parseSimpleEnvelope(
    res.data,
    res.error,
    "تعذر تحديث الملف الشخصي",
    "تم تحديث الملف الشخصي بنجاح",
  );
}

export async function requestTenantProfileUpdate(
  apiPut: ApiPut,
  body: Record<string, unknown> | FormData,
) {
  const res = await apiPut<TenantEnvelope>(TENANT_OWNER_PATHS.profile, body, {
    skipErrorToast: true,
  });
  return parseSimpleEnvelope(
    res.data,
    res.error,
    "تعذر حفظ الملف الشخصي",
    "تم حفظ التغييرات",
  );
}

export async function requestTenantRecord(apiGet: ApiGet) {
  const res = await apiGet<TenantEnvelope>(TENANT_OWNER_PATHS.tenant, {
    skipErrorToast: true,
  });
  if (res.error) return null;
  return parseTenantBody(res.data);
}

export function profileToAuthUser(p: TenantOwnerProfile): AuthUser {
  const fn = `${p.first_name ?? ""}`.trim();
  const ln = `${p.last_name ?? ""}`.trim();
  const full = `${fn} ${ln}`.trim();
  return {
    id: p.id,
    username: p.username,
    first_name: fn,
    last_name: ln,
    company_name: p.company_name,
    email: p.email,
    phone: p.phone,
    status: p.status,
    avatar: p.avatar,
    created_at: p.created_at,
    subscription_status: p.subscription_status,
    subscription_package_title: p.subscription_package_title,
    subscription_package_created_at: p.subscription_package_created_at,
    name: full || p.company_name || p.username,
  };
}
