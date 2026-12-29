import React from 'react';
import { Pencil } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { tr } from '@/i18n';
import { CompanyItem } from '../../types/company.types';
import { dateOnly, dateTimeLabel } from '../../utils/companyFormat';

const ACCOUNT_STATUS_TONE: Record<string, 'success' | 'info' | 'warning' | 'danger' | 'neutral'> = {
  activated: 'success',
  default_subscribe: 'info',
  under_review: 'warning',
  expired: 'danger',
};

const PLAN_LABEL: Record<string, string> = {
  free: tr('مجانية'),
  basic: tr('أساسية'),
  premium: tr('مميزة'),
  pro: tr('احترافية'),
  paid: tr('مدفوعة'),
};

export interface CompanyBioPanelProps {
  company: CompanyItem;
  onEdit: () => void;
}

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div className="flex items-center justify-between gap-3 py-1.5">
    <span className="text-xs text-slate-400 dark:text-dark-muted shrink-0">{label}</span>
    <span className="text-xs font-semibold text-slate-800 dark:text-dark-text text-left" dir="auto">
      {children}
    </span>
  </div>
);

export const CompanyBioPanel: React.FC<CompanyBioPanelProps> = ({ company, onEdit }) => {
  const planLabel = PLAN_LABEL[company.plan] || company.packageLabel;
  const accountTone = ACCOUNT_STATUS_TONE[company.accountStatusKey] || 'neutral';
  const initial = (company.username || company.slug || 'A').charAt(0).toUpperCase();

  return (
    <Card className="p-5">
      {/* Identity */}
      <div className="flex flex-col items-center text-center gap-3 pb-5 border-b border-slate-100 dark:border-dark-border">
        {company.avatarUrl ? (
          <img
            src={company.avatarUrl}
            alt={company.username}
            className="w-[70px] h-[70px] rounded-2xl object-cover"
          />
        ) : (
          <div className="w-[70px] h-[70px] rounded-2xl bg-brand-500/10 text-brand-600 dark:bg-brand-950/40 dark:text-sky-400 flex items-center justify-center font-extrabold text-2xl">
            {initial}
          </div>
        )}
        <h3 className="text-base font-bold text-slate-900 dark:text-dark-text">{company.username}</h3>
        <Badge variant="warning" size="sm">
          {planLabel}
        </Badge>
      </div>

      {/* Section header */}
      <div className="flex items-center justify-between py-4">
        <h4 className="text-sm font-bold text-slate-900 dark:text-dark-text">{tr('تفاصيل الشركة')}</h4>
        <button
          type="button"
          onClick={onEdit}
          title={tr('تعديل')}
          className="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-slate-100 dark:hover:bg-dark-cardHover transition-colors"
        >
          <Pencil className="w-4 h-4" />
        </button>
      </div>

      {/* 13 fields */}
      <div className="divide-y divide-slate-50 dark:divide-dark-border/40">
        <Field label={tr('اسم المستخدم')}>{company.username || '-'}</Field>
        <Field label={tr('رقم الهاتف')}>
          <span dir="ltr">{company.phone || '-'}</span>
        </Field>
        <Field label={tr('البريد الإلكتروني')}>
          <span dir="ltr">{company.email || '-'}</span>
        </Field>

        <div className="flex items-center justify-between gap-3 py-1.5">
          <span className="text-xs text-slate-400 dark:text-dark-muted">{tr('حالة الحساب')}</span>
          <Badge variant={accountTone} size="sm">
            {company.accountStatusLabel || '-'}
          </Badge>
        </div>

        <div className="flex items-center justify-between gap-3 py-1.5">
          <span className="text-xs text-slate-400 dark:text-dark-muted">{tr('حالة الاشتراك')}</span>
          <Badge variant={company.subscriptionStatusTone} size="sm">
            {company.subscriptionStatusLabel}
          </Badge>
        </div>

        {company.isAccountBlocked && (
          <p className="py-2 text-[11px] leading-relaxed text-red-500">
            {tr('حالة الحساب توقف الشركة عن استخدام النظام رغم أن الاشتراك ما زال ساريًا. تُغيَّر من تعديل بيانات الشركة.')}
          </p>
        )}

        <Field label={tr('النوع')}>{company.type || '-'}</Field>
        <Field label={tr('مصدر التسجيل')}>{company.sourceLabel || '-'}</Field>
        <Field label={tr('آخر تسجيل دخول')}>
          <span dir="ltr">{company.lastLoginAt ? dateOnly(company.lastLoginAt) : tr('لم يسجل دخول')}</span>
        </Field>
        <Field label={tr('عدد الفواتير')}>{company.invoicesCount ?? 0}</Field>

        <div className="flex items-center justify-between gap-3 py-1.5">
          <span className="text-xs text-slate-400 dark:text-dark-muted">{tr('حالة الإنشاء')}</span>
          <Badge variant="success" size="sm">
            {company.creationStatusLabel || '-'}
          </Badge>
        </div>
        <Field label={tr('تم الإنشاء في')}>
          <span dir="ltr">{dateTimeLabel(company.createdAt)}</span>
        </Field>

        <div className="flex items-center justify-between gap-3 py-1.5">
          <span className="text-xs text-slate-400 dark:text-dark-muted">{tr('حالة التحديث')}</span>
          <Badge variant="success" size="sm">
            {company.updatingStatusLabel || '-'}
          </Badge>
        </div>
        <Field label={tr('تم التحديث في')}>
          <span dir="ltr">{dateTimeLabel(company.updatedAt)}</span>
        </Field>
        <Field label={tr('الإصدار')}>
          <span dir="ltr">{company.version || '-'}</span>
        </Field>
      </div>
    </Card>
  );
};
