import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AlertOctagon, Mail, ShieldAlert } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/feedback/Toast';
import { companyService } from '../../services/companyService';
import {
  AdminResetOptions,
  AdminResetState,
  FactoryResetOptions,
  FactoryResetState,
  ResetChannel,
} from '../../types/company.types';
import { cn } from '@/utils/cn';
import { tr } from '@/i18n';

const formatCountdown = (seconds: number) => {
  if (seconds <= 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
};

/** Ticks every second so countdown labels stay live. */
const useTicker = () => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
};

const ChannelList: React.FC<{ channels: ResetChannel[] }> = ({ channels }) => (
  <div className="space-y-1.5">
    {channels.map((c) => (
      <div key={c.channel} className="flex items-center gap-2 text-xs text-slate-600 dark:text-dark-muted">
        <Mail className="w-3.5 h-3.5 shrink-0" />
        <span>{c.label}:</span>
        <span className="font-sans font-semibold text-slate-800 dark:text-dark-text" dir="ltr">
          {c.destination}
        </span>
      </div>
    ))}
  </div>
);

const Note: React.FC<{ tone: 'error' | 'warning' | 'success' | 'info'; children: React.ReactNode }> = ({ tone, children }) => {
  const styles = {
    error: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-950/30 dark:border-red-900/40 dark:text-red-300',
    warning: 'bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950/30 dark:border-amber-900/40 dark:text-amber-300',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950/30 dark:border-emerald-900/40 dark:text-emerald-300',
    info: 'bg-sky-50 border-sky-200 text-sky-800 dark:bg-sky-950/30 dark:border-sky-900/40 dark:text-sky-300',
  };
  return <div className={cn('p-3 rounded-lg border text-[11px] leading-relaxed', styles[tone])}>{children}</div>;
};

// ─────────────────────────── Admin password reset ───────────────────────────

const AdminPasswordResetCard: React.FC<{ id: string }> = ({ id }) => {
  const { success, error } = useToast();
  const now = useTicker();
  const [options, setOptions] = useState<AdminResetOptions | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [reset, setReset] = useState<AdminResetState | null>(null);
  const [accountType, setAccountType] = useState('pos_admin');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(false);
  const offset = useRef(0);

  const applyReset = useCallback((next?: AdminResetState) => {
    if (!next) return;
    if (next.server_time) offset.current = Date.parse(next.server_time) - Date.now();
    setReset(next);
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const opts = await companyService.adminResetOptions(id);
      setOptions(opts ?? null);
      const firstAvailable = opts?.account_types.find((t) => t.available);
      if (firstAvailable) setAccountType(firstAvailable.value);
    } catch (err) {
      setLoadError((err as Error).message || tr('تعذر تحميل بيانات إعادة تعيين كلمة المرور.'));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

  const remaining = (iso?: string | null) => {
    if (!iso) return 0;
    return Math.max(0, Math.ceil((Date.parse(iso) - (now + offset.current)) / 1000));
  };

  const minLength = options?.password_min_length ?? 12;
  const otpLength = options?.otp_length ?? 6;
  const step = reset
    ? reset.status.value === 'pending'
      ? 'verify'
      : reset.status.value === 'verified'
        ? 'password'
        : reset.status.value === 'completed'
          ? 'done'
          : ['locked', 'expired', 'cancelled'].includes(reset.status.value)
            ? 'ended'
            : 'start'
    : 'start';

  const rules = [
    { label: `${minLength} ${tr('حرفًا على الأقل')}`, met: password.length >= minLength },
    { label: tr('حرف كبير وحرف صغير بالإنجليزية'), met: /[a-z]/.test(password) && /[A-Z]/.test(password) },
    { label: tr('رقم واحد على الأقل'), met: /\d/.test(password) },
    { label: tr('رمز واحد على الأقل مثل ! # $ %'), met: /[^A-Za-z0-9]/.test(password) },
  ];
  const passwordValid = rules.every((r) => r.met) && password === confirmation && confirmation.length > 0;
  const otpValid = new RegExp(`^\\d{${otpLength}}$`).test(otp);

  const run = async (fn: () => Promise<AdminResetState | undefined>, doneMsg?: string) => {
    setBusy(true);
    try {
      const next = await fn();
      applyReset(next);
      if (doneMsg) success(doneMsg);
    } catch (err) {
      error((err as Error).message || tr('حدث خطأ غير متوقع'));
    } finally {
      setBusy(false);
    }
  };

  const start = () => run(() => companyService.adminResetStart(id, accountType), tr('تم إرسال رمز التحقق'));
  const resend = () => reset && run(() => companyService.adminResetResend(id, reset.id), tr('تم إعادة إرسال الرمز'));
  const verify = () => reset && otpValid && run(() => companyService.adminResetVerify(id, reset.id, otp), tr('تم التحقق'));
  const complete = () =>
    reset && passwordValid && run(() => companyService.adminResetComplete(id, reset.id, password, confirmation), tr('تم تغيير كلمة المرور'));
  const cancel = () => reset && run(() => companyService.adminResetCancel(id, reset.id), tr('تم إلغاء الطلب'));
  const startOver = () => {
    setReset(null);
    setOtp('');
    setPassword('');
    setConfirmation('');
  };

  return (
    <Card className="p-5 space-y-4">
      <div className="text-right space-y-1">
        <h3 className="text-sm font-bold text-slate-800 dark:text-dark-text">{tr('تغيير كلمة مرور مدير المنشأة')}</h3>
        <p className="text-xs text-slate-400 dark:text-dark-muted leading-relaxed">
          {tr('اختر الحساب المطلوب تغيير كلمة مروره. سيُرسل رمز تحقق واحد إلى صاحب المنشأة على الواتساب والبريد الإلكتروني المسجلين، ويجب أن يعطيك الرمز قبل تعيين كلمة المرور الجديدة.')}
        </p>
      </div>

      {loading ? (
        <p className="text-xs text-slate-400">{tr('جاري التحميل...')}</p>
      ) : loadError ? (
        <div className="space-y-2">
          <Note tone="warning">{loadError}</Note>
          <Button size="sm" variant="outline" onClick={() => void load()}>
            {tr('إعادة المحاولة')}
          </Button>
        </div>
      ) : !options?.can_reset ? (
        <Note tone="warning">{tr('ليس لديك صلاحية تغيير كلمة مرور مديري المنشآت.')}</Note>
      ) : step === 'start' ? (
        <div className="space-y-3">
          <div className="w-full text-right">
            <label className="block text-xs font-semibold text-slate-700 dark:text-dark-text mb-1.5">{tr('الحساب')}</label>
            <div className="flex flex-wrap gap-2">
              {options.account_types.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  disabled={!t.available}
                  onClick={() => setAccountType(t.value)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors',
                    accountType === t.value
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'bg-white dark:bg-dark-surface border-slate-200 dark:border-dark-border text-slate-600 dark:text-dark-muted hover:border-slate-300',
                    !t.available && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {options.channels.length ? (
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold text-slate-700 dark:text-dark-text">{tr('سيُرسل رمز التحقق إلى:')}</h4>
              <ChannelList channels={options.channels} />
            </div>
          ) : (
            <Note tone="error">{tr('لا يوجد رقم واتساب أو بريد إلكتروني مسجل لصاحب المنشأة، لا يمكن إرسال رمز التحقق.')}</Note>
          )}

          <Button size="sm" onClick={start} isLoading={busy} disabled={!options.channels.length}>
            {tr('إرسال رمز التحقق')}
          </Button>
        </div>
      ) : step === 'verify' && reset ? (
        <div className="space-y-3">
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold text-slate-700 dark:text-dark-text">
              {tr('تم إرسال رمز التحقق لتغيير كلمة مرور')} {reset.account_type?.label} {tr('إلى:')}
            </h4>
            <ChannelList channels={reset.channels ?? []} />
            <p className="text-[11px] text-slate-400">{tr('اطلب من صاحب المنشأة قراءة الرمز الذي وصله، ثم أدخله هنا.')}</p>
          </div>

          <div className="max-w-xs space-y-1">
            <Input
              label={tr('رمز التحقق')}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, otpLength))}
              inputMode="numeric"
              dir="ltr"
              maxLength={otpLength}
              autoComplete="one-time-code"
              helperText={
                remaining(reset.expires_at) > 0
                  ? `${tr('ينتهي الرمز خلال')} ${formatCountdown(remaining(reset.expires_at))}`
                  : tr('انتهت صلاحية الرمز، أعد الإرسال')
              }
            />
            <span className="text-[11px] text-slate-400">{tr('المحاولات المتبقية')}: {reset.attempts_left ?? '-'}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" onClick={verify} isLoading={busy} disabled={!otpValid}>
              {tr('تحقق')}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={resend}
              disabled={busy || remaining(reset.resend_available_at) > 0 || reset.resends_left === 0}
            >
              {remaining(reset.resend_available_at) > 0
                ? `${tr('إعادة الإرسال بعد')} ${formatCountdown(remaining(reset.resend_available_at))}`
                : `${tr('إعادة الإرسال')} (${reset.resends_left ?? 0})`}
            </Button>
            <Button size="sm" variant="ghost" onClick={cancel} disabled={busy}>
              {tr('إلغاء')}
            </Button>
          </div>
        </div>
      ) : step === 'password' && reset ? (
        <div className="space-y-3">
          <div className="space-y-0.5">
            <h4 className="text-xs font-bold text-slate-700 dark:text-dark-text">
              {tr('تم التحقق، عيّن كلمة المرور الجديدة لحساب')} {reset.account_type?.label}
            </h4>
            {remaining(reset.password_deadline) > 0 && (
              <p className="text-[11px] text-amber-600">
                {tr('يجب تعيين كلمة المرور خلال')} {formatCountdown(remaining(reset.password_deadline))}
              </p>
            )}
          </div>

          <div className="p-3 rounded-lg bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/40">
            <p className="text-xs font-bold text-amber-900 dark:text-amber-300 mb-1.5">
              {tr('تأكد من استيفاء كلمة المرور لهذه المتطلبات:')}
            </p>
            <ul className="space-y-1 text-[11px]">
              {rules.map((r) => (
                <li key={r.label} className={cn(r.met ? 'text-emerald-600' : 'text-amber-800 dark:text-amber-400')}>
                  {r.met ? '✓ ' : '• '}
                  {r.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
            <Input
              label={tr('كلمة المرور الجديدة')}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              dir="ltr"
              autoComplete="new-password"
            />
            <Input
              label={tr('تأكيد كلمة المرور الجديدة')}
              type="password"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              dir="ltr"
              autoComplete="new-password"
            />
          </div>

          <p className="text-[11px] text-slate-400">
            {tr('بعد التغيير سيتم تسجيل الخروج من كل الجلسات المفتوحة لهذا الحساب، وسيُرسل إشعار لصاحب المنشأة.')}
          </p>

          <div className="flex items-center gap-2">
            <Button size="sm" onClick={complete} isLoading={busy} disabled={!passwordValid}>
              {tr('تغيير كلمة المرور')}
            </Button>
            <Button size="sm" variant="ghost" onClick={cancel} disabled={busy}>
              {tr('إلغاء')}
            </Button>
          </div>
        </div>
      ) : reset ? (
        <div className="space-y-3">
          <Note tone={step === 'done' ? 'success' : 'warning'}>
            <p className="font-bold">{reset.status.label}</p>
            <p>
              {step === 'done'
                ? `${tr('تم تغيير كلمة مرور')} ${reset.account_type?.label}${tr('، وتسجيل الخروج من الجلسات المفتوحة، وإشعار صاحب المنشأة.')}`
                : tr('انتهى هذا الطلب دون تغيير كلمة المرور، يمكنك بدء طلب جديد.')}
            </p>
          </Note>
          <Button size="sm" variant="outline" onClick={startOver}>
            {tr('بدء طلب جديد')}
          </Button>
        </div>
      ) : null}
    </Card>
  );
};

// ─────────────────────────────── Factory reset ──────────────────────────────

const FactoryResetCard: React.FC<{ id: string }> = ({ id }) => {
  const { success, error } = useToast();
  const now = useTicker();
  const [options, setOptions] = useState<FactoryResetOptions | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [reset, setReset] = useState<FactoryResetState | null>(null);
  const [otp, setOtp] = useState('');
  const [acknowledged, setAcknowledged] = useState(false);
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const offset = useRef(0);
  const pollRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const applyReset = useCallback((next?: FactoryResetState | null) => {
    if (!next) {
      setReset(null);
      return;
    }
    if (next.server_time) offset.current = Date.parse(next.server_time) - Date.now();
    setReset(next);
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const opts = await companyService.factoryResetOptions(id);
      setOptions(opts ?? null);
      const current = opts?.current_reset;
      if (current && ['pending', 'in_progress'].includes(current.status.value)) applyReset(current);
    } catch (err) {
      setOptions(null);
      setLoadError((err as Error).message || tr('تعذر تحميل بيانات إعادة ضبط المصنع.'));
    } finally {
      setLoading(false);
    }
  }, [id, applyReset]);

  useEffect(() => {
    void load();
  }, [load]);

  const remaining = (iso?: string | null) => {
    if (!iso) return 0;
    return Math.max(0, Math.ceil((Date.parse(iso) - (Date.now() + offset.current)) / 1000));
  };

  const otpLength = options?.otp_length ?? 6;
  const otpValid = new RegExp(`^\\d{${otpLength}}$`).test(otp);

  const step = reset
    ? reset.status.value === 'pending'
      ? 'verify'
      : reset.status.value === 'in_progress'
        ? 'running'
        : reset.status.value === 'completed'
          ? 'done'
          : reset.status.value === 'failed'
            ? 'failed'
            : ['locked', 'expired', 'cancelled'].includes(reset.status.value)
              ? 'ended'
              : 'start'
    : confirming
      ? 'confirm'
      : 'start';

  const run = async (fn: () => Promise<FactoryResetState | undefined>, doneMsg?: string) => {
    setBusy(true);
    try {
      const next = await fn();
      applyReset(next);
      if (doneMsg) success(doneMsg);
    } catch (err) {
      error((err as Error).message || tr('حدث خطأ غير متوقع'));
    } finally {
      setBusy(false);
    }
  };

  // Poll while the reset runs in the background.
  useEffect(() => {
    if (pollRef.current) {
      clearTimeout(pollRef.current);
      pollRef.current = null;
    }
    if (!reset || reset.status.value !== 'in_progress') return;
    const resetId = reset.id;
    pollRef.current = setTimeout(async () => {
      try {
        const next = await companyService.factoryResetShow(id, resetId);
        if (next) applyReset(next);
      } catch {
        // transient; the next tick retries
      }
    }, 5000);
    return () => {
      if (pollRef.current) clearTimeout(pollRef.current);
    };
  }, [reset, id, applyReset, now]);

  const start = () => run(() => companyService.factoryResetStart(id), tr('تم إرسال رمز التحقق'));
  const resend = () => reset && run(() => companyService.factoryResetResend(id, reset.id), tr('تم إعادة إرسال الرمز'));
  const verify = () => reset && otpValid && run(() => companyService.factoryResetVerify(id, reset.id, otp), tr('تم بدء إعادة ضبط المصنع'));
  const cancel = () => reset && run(() => companyService.factoryResetCancel(id, reset.id), tr('تم إلغاء الطلب'));
  const startOver = () => {
    applyReset(null);
    setOtp('');
    setAcknowledged(false);
    setConfirming(false);
  };

  const canStart = !!options?.can_reset && !!options.channels?.length;

  return (
    <Card className="p-5 space-y-4 border-red-100 dark:border-red-900/30">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400 flex items-center justify-center shrink-0">
          <AlertOctagon className="w-5 h-5" />
        </div>
        <div className="text-right space-y-1">
          <h3 className="text-sm font-bold text-slate-800 dark:text-dark-text">{tr('إعادة ضبط المصنع')}</h3>
          <p className="text-xs text-slate-400 dark:text-dark-muted leading-relaxed">
            {tr('سيتم حذف جميع بيانات المنشأة نهائيًا: الفواتير والمنتجات والعملاء والمستودعات والمستخدمين والإعدادات وبيانات الزاتكا. يبقى الاشتراك وحساب مدير نقطة البيع الرئيسي بنفس اسم المستخدم وكلمة المرور. لا يمكن التراجع عن هذه العملية.')}
          </p>
        </div>
      </div>

      {loading ? (
        <p className="text-xs text-slate-400">{tr('جاري التحميل...')}</p>
      ) : loadError ? (
        <div className="space-y-2">
          <Note tone="error">{loadError}</Note>
          <Button size="sm" variant="outline" onClick={() => void load()}>
            {tr('إعادة المحاولة')}
          </Button>
        </div>
      ) : !options?.can_reset ? (
        <div className="space-y-2">
          {(options?.blockers ?? []).map((b) => (
            <Note key={b.code} tone="error">
              {b.message}
            </Note>
          ))}
        </div>
      ) : step === 'start' || step === 'confirm' ? (
        <div className="space-y-3">
          {(options?.blockers ?? []).map((b) => (
            <Note key={`blocker-${b.code}`} tone="error">
              {b.message}
            </Note>
          ))}
          {(options?.warnings ?? []).map((w) => (
            <Note key={`warning-${w.code}`} tone="warning">
              {w.message}
            </Note>
          ))}

          {step === 'start' ? (
            <Button size="sm" variant="danger" leftIcon={<ShieldAlert className="w-4 h-4" />} onClick={() => setConfirming(true)} disabled={!canStart}>
              {tr('بدء إعادة ضبط المصنع')}
            </Button>
          ) : (
            <div className="space-y-3">
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold text-slate-700 dark:text-dark-text">{tr('سيُرسل رمز التحقق إلى بريد صاحب المنشأة:')}</h4>
                <ChannelList channels={options?.channels ?? []} />
              </div>

              <label className="flex items-start gap-2 text-[11px] text-slate-600 dark:text-dark-muted cursor-pointer">
                <input
                  type="checkbox"
                  checked={acknowledged}
                  onChange={(e) => setAcknowledged(e.target.checked)}
                  className="mt-0.5 accent-red-600"
                />
                <span>{tr('أفهم أن جميع البيانات ستُحذف نهائيًا ولا يمكن استعادتها')}</span>
              </label>

              <div className="flex items-center gap-2">
                <Button size="sm" variant="danger" onClick={start} isLoading={busy} disabled={!canStart || !acknowledged}>
                  {tr('إرسال رمز التحقق')}
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setConfirming(false)} disabled={busy}>
                  {tr('إلغاء')}
                </Button>
              </div>
            </div>
          )}
        </div>
      ) : step === 'verify' && reset ? (
        <div className="space-y-3">
          <div className="space-y-1.5">
            <h4 className="text-xs font-bold text-slate-700 dark:text-dark-text">{tr('تم إرسال رمز التحقق لإعادة ضبط المصنع إلى:')}</h4>
            <ChannelList channels={reset.channels ?? []} />
            <p className="text-[11px] text-slate-400">
              {tr('اطلب من صاحب المنشأة قراءة الرمز الذي وصله، ثم أدخله هنا. تبدأ إعادة الضبط فور التحقق من الرمز.')}
            </p>
          </div>

          <div className="max-w-xs space-y-1">
            <Input
              label={tr('رمز التحقق')}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, otpLength))}
              inputMode="numeric"
              dir="ltr"
              maxLength={otpLength}
              autoComplete="one-time-code"
              helperText={
                remaining(reset.expires_at) > 0
                  ? `${tr('ينتهي الرمز خلال')} ${formatCountdown(remaining(reset.expires_at))}`
                  : tr('انتهت صلاحية الرمز، أعد الإرسال')
              }
            />
            <span className="text-[11px] text-slate-400">{tr('المحاولات المتبقية')}: {reset.attempts_left ?? '-'}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant="danger" onClick={verify} isLoading={busy} disabled={!otpValid}>
              {tr('تحقق وابدأ إعادة الضبط')}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={resend}
              disabled={busy || remaining(reset.resend_available_at) > 0 || reset.resends_left === 0}
            >
              {remaining(reset.resend_available_at) > 0
                ? `${tr('إعادة الإرسال بعد')} ${formatCountdown(remaining(reset.resend_available_at))}`
                : `${tr('إعادة الإرسال')} (${reset.resends_left ?? 0})`}
            </Button>
            <Button size="sm" variant="ghost" onClick={cancel} disabled={busy}>
              {tr('إلغاء')}
            </Button>
          </div>
        </div>
      ) : step === 'running' ? (
        <Note tone="info">
          <p className="font-bold">{tr('جارٍ إعادة ضبط المصنع…')}</p>
          <p>{tr('يتم حذف بيانات المنشأة في الخلفية وقد يستغرق ذلك بضع دقائق. يمكنك مغادرة الصفحة وستستمر العملية.')}</p>
        </Note>
      ) : reset ? (
        <div className="space-y-3">
          <Note tone={step === 'done' ? 'success' : step === 'failed' ? 'error' : 'warning'}>
            <p className="font-bold">{reset.status.label}</p>
            <p>
              {step === 'done'
                ? tr('تمت إعادة ضبط المصنع بنجاح. بقي الاشتراك وحساب مدير نقطة البيع الرئيسي كما هما.')
                : step === 'failed'
                  ? tr('فشلت إعادة ضبط المصنع، يجب على فريق الدعم الفني مراجعتها.')
                  : tr('انتهى هذا الطلب دون حذف أي بيانات، يمكنك بدء طلب جديد.')}
            </p>
          </Note>
          <Button size="sm" variant="outline" onClick={startOver}>
            {tr('بدء طلب جديد')}
          </Button>
        </div>
      ) : null}
    </Card>
  );
};

export interface CompanySecurityTabProps {
  id: string;
}

export const CompanySecurityTab: React.FC<CompanySecurityTabProps> = ({ id }) => (
  <div className="space-y-4">
    <AdminPasswordResetCard id={id} />
    <FactoryResetCard id={id} />
  </div>
);
