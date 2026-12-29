import React from 'react';
import { Eye, Edit2, ExternalLink, Phone, MessageCircle, Copy, ArrowUp, ArrowDown } from 'lucide-react';
import { CompanyItem } from '../types/company.types';
import { Badge } from '@/components/ui/Badge';
import { SkeletonTable } from '@/components/feedback/Skeleton';
import { EmptyState } from '@/components/feedback/EmptyState';
import { useToast } from '@/components/feedback/Toast';
import { tr } from '@/i18n';
import {
  dateOnly,
  expiryBadge,
  lastLoginTitle,
  relativeTimeArabic,
} from '../utils/companyFormat';
import { cn } from '@/utils/cn';

export interface CompanyTableProps {
  companies?: CompanyItem[];
  isLoading: boolean;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onSort: (key: string) => void;
  onOpen: (company: CompanyItem) => void;
  onEdit: (company: CompanyItem) => void;
}

const daysToneClass: Record<string, string> = {
  danger: 'text-red-600 dark:text-red-400',
  warning: 'text-amber-600 dark:text-amber-400',
  muted: 'text-slate-400 dark:text-dark-muted',
};

export const CompanyTable: React.FC<CompanyTableProps> = ({
  companies = [],
  isLoading,
  sortBy,
  sortOrder,
  onSort,
  onOpen,
  onEdit,
}) => {
  const { success } = useToast();

  if (isLoading) {
    return <SkeletonTable rows={8} />;
  }

  if (companies.length === 0) {
    return (
      <EmptyState
        title={tr('لا توجد شركات في هذا التصنيف')}
        description={tr('جرب اختيار تصنيف آخر أو قم بتعديل معايير البحث.')}
      />
    );
  }

  const copyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      success(tr('تم نسخ البريد الإلكتروني'));
    } catch {
      /* clipboard unavailable */
    }
  };

  const copyPhone = async (phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      success(tr('تم نسخ رقم الهاتف'));
    } catch {
      /* clipboard unavailable */
    }
  };

  const SortHead: React.FC<{ label: string; sortKey?: string; className?: string }> = ({
    label,
    sortKey,
    className,
  }) => {
    const active = Boolean(sortKey && sortBy === sortKey);
    return (
      <th className={cn('pb-3 font-medium', className)}>
        {sortKey ? (
          <button
            type="button"
            onClick={() => onSort(sortKey)}
            className="inline-flex items-center gap-1 hover:text-slate-600 dark:hover:text-dark-text transition-colors"
          >
            <span>{label}</span>
            {active && (sortOrder === 'asc' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />)}
          </button>
        ) : (
          label
        )}
      </th>
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-right text-xs">
        <thead>
          <tr className="border-b border-slate-100 dark:border-dark-border/60 text-slate-400 dark:text-dark-muted">
            <th className="pb-3 w-6" aria-label={tr('فتح')} />
            <SortHead label={tr('الرابط')} sortKey="slug" className="pr-2" />
            <SortHead label={tr('اسم المستخدم')} sortKey="username" />
            <SortHead label={tr('رقم الهاتف')} sortKey="phone" />
            <SortHead label={tr('نوع الباقة')} sortKey="plan" />
            <SortHead label={tr('مصدر الاشتراك')} sortKey="registration_source" />
            <SortHead label={tr('حالة الإنشاء')} sortKey="creating_status_utility" />
            <SortHead label={tr('حالة الاشتراك')} sortKey="subscription_status" />
            <SortHead label={tr('تم الانشاء في')} sortKey="created_at" />
            <SortHead label={tr('تاريخ الانتهاء')} sortKey="subscription_end_date" />
            <SortHead label={tr('آخر دخول')} sortKey="last_login_at" />
            <th className="pb-3 pl-4 font-medium text-center">{tr('عرض')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-dark-border/40">
          {companies.map((c) => {
            const badge = expiryBadge(c.subscriptionEndDate);
            return (
              <tr
                key={c.id}
                onClick={() => onOpen(c)}
                className="hover:bg-slate-50/60 dark:hover:bg-dark-cardHover/30 transition-colors cursor-pointer"
              >
                <td className="py-3.5">
                  <button
                    type="button"
                    aria-label={tr('فتح تفاصيل الشركة')}
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpen(c);
                    }}
                    className="text-brand-600 dark:text-sky-400 hover:text-brand-700 p-0.5"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2Z" />
                    </svg>
                  </button>
                </td>

                <td className="py-3.5 pr-2 font-sans" dir="ltr">
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-slate-600 dark:text-dark-muted hover:text-brand-600 dark:hover:text-sky-400 transition-colors"
                  >
                    <span>{c.slug}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                </td>

                <td className="py-3.5">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-brand-500/10 text-brand-600 dark:bg-brand-950/40 dark:text-sky-400 flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden">
                      {c.avatarUrl ? (
                        <img src={c.avatarUrl} alt={c.username} className="w-full h-full object-cover" />
                      ) : (
                        c.avatarLetter
                      )}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpen(c);
                        }}
                        className="font-semibold text-slate-800 dark:text-dark-text font-sans text-right"
                        dir="ltr"
                      >
                        {c.username}
                      </button>
                      {c.email && (
                        <button
                          type="button"
                          title={tr('نسخ البريد')}
                          dir="ltr"
                          onClick={(e) => {
                            e.stopPropagation();
                            copyEmail(c.email);
                          }}
                          className="text-[10px] text-slate-400 dark:text-dark-muted hover:text-brand-600 dark:hover:text-sky-400 text-right truncate max-w-[160px] font-sans"
                        >
                          {c.email}
                        </button>
                      )}
                    </div>
                  </div>
                </td>

                <td className="py-3.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-500 dark:text-dark-muted font-sans" dir="ltr">
                      {c.phone || '-'}
                    </span>
                    {c.phone && (
                      <div className="flex items-center gap-0.5 text-slate-400">
                        <a
                          href={`https://wa.me/${c.phone.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-1 hover:text-emerald-600"
                          aria-label={`${tr('واتساب')} ${c.phone}`}
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={`tel:${c.phone}`}
                          onClick={(e) => e.stopPropagation()}
                          className="p-1 hover:text-brand-600"
                          aria-label={`${tr('اتصال')} ${c.phone}`}
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            copyPhone(c.phone);
                          }}
                          className="p-1 hover:text-slate-700 dark:hover:text-dark-text"
                          aria-label={tr('نسخ الهاتف')}
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </td>

                <td className="py-3.5">
                  <Badge variant={c.plan === 'paid' ? 'purple' : 'neutral'} size="sm">
                    {c.packageLabel}
                  </Badge>
                </td>

                <td className="py-3.5 text-slate-600 dark:text-dark-muted">{c.sourceLabel}</td>

                <td className="py-3.5">
                  <Badge variant={c.creationStatusTone} size="sm" dot>
                    {c.creationStatusLabel}
                  </Badge>
                </td>

                <td className="py-3.5">
                  <div className="flex flex-col gap-1 items-start">
                    <Badge variant={c.subscriptionStatusTone} size="sm" dot>
                      {c.subscriptionStatusLabel}
                    </Badge>
                    {c.isAccountBlocked && (
                      <span
                        className="text-[10px] text-red-500 dark:text-red-400"
                        title={tr('حالة الحساب توقف الشركة رغم وجود اشتراك سارٍ')}
                      >
                        {tr('حالة الحساب')}: {c.accountStatusLabel}
                      </span>
                    )}
                  </div>
                </td>

                <td className="py-3.5 text-slate-500 dark:text-dark-muted font-sans" dir="ltr">
                  {dateOnly(c.createdAt)}
                </td>

                <td className="py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 dark:text-dark-muted font-sans" dir="ltr">
                      {dateOnly(c.subscriptionEndDate)}
                    </span>
                    {badge && (
                      <span className={cn('text-[10px] font-semibold', daysToneClass[badge.tone])}>
                        {badge.text}
                      </span>
                    )}
                  </div>
                </td>

                <td className="py-3.5">
                  {c.lastLoginAt ? (
                    <span
                      className="text-slate-500 dark:text-dark-muted"
                      title={lastLoginTitle(c.lastLoginAt)}
                    >
                      {relativeTimeArabic(c.lastLoginAt)}
                    </span>
                  ) : (
                    <span className="text-slate-300 dark:text-dark-muted">{tr('لم يسجل دخول')}</span>
                  )}
                </td>

                <td className="py-3.5 pl-4 text-center">
                  <div className="flex items-center justify-center gap-1.5 text-slate-400">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpen(c);
                      }}
                      className="p-1.5 rounded-lg hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-dark-cardHover dark:hover:text-dark-text transition-colors"
                      title={tr('عرض')}
                      aria-label={tr('عرض')}
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit(c);
                      }}
                      className="p-1.5 rounded-lg hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-dark-cardHover dark:hover:text-dark-text transition-colors"
                      title={tr('تعديل')}
                      aria-label={tr('تعديل')}
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
