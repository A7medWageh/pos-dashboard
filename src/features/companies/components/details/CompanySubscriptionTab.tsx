import React from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/feedback/Skeleton';
import { useCompanySubscription } from '../../hooks/useCompanies';
import { BadgeTone } from '../../types/company.types';
import { dateOnly, timeDurationLabel } from '../../utils/companyFormat';
import { tr } from '@/i18n';

const STATUS_LABEL: Record<string, { label: string; tone: BadgeTone }> = {
  active: { label: tr('نشط'), tone: 'success' },
  expired: { label: tr('منتهي'), tone: 'danger' },
  canceled: { label: tr('ملغي'), tone: 'danger' },
  pending: { label: tr('قيد الانتظار'), tone: 'warning' },
  inactive: { label: tr('غير نشط'), tone: 'neutral' },
};

const Field: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="space-y-1">
    <span className="text-xs text-slate-400 dark:text-dark-muted block">{label}</span>
    <span className="text-sm font-semibold text-slate-900 dark:text-dark-text">{value}</span>
  </div>
);

export interface CompanySubscriptionTabProps {
  id: string;
}

export const CompanySubscriptionTab: React.FC<CompanySubscriptionTabProps> = ({ id }) => {
  const { data, isPending } = useCompanySubscription(id);

  const isEmpty =
    !data || (!data.id && !data.package?.title && !data.status);

  return (
    <Card className="p-5">
      <h3 className="text-sm font-bold text-slate-800 dark:text-dark-text border-b border-slate-100 dark:border-dark-border pb-3 mb-5">
        {tr('تفاصيل الاشتراك الحالي')}
      </h3>

      {isPending ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} height={40} />
          ))}
        </div>
      ) : isEmpty ? (
        <div className="py-12 text-center text-xs text-slate-400 space-y-1">
          <p className="font-semibold text-slate-500 dark:text-dark-muted">{tr('لا يوجد اشتراكات حالية')}</p>
          <p>{tr('لم يتم تسجيل اشتراك نشط لهذه الشركة حالياً')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-6 gap-x-8">
          {/* Column 1 */}
          <div className="space-y-5">
            <Field label={tr('اسم الباقة')} value={data?.package?.title || data?.package_name || '-'} />
            <Field label={tr('المدة الزمنية')} value={timeDurationLabel(data?.period_type, data?.period_days)} />
            <Field
              label={tr('سعر الباقة الحالي')}
              value={
                data?.package?.price !== undefined && data?.package?.price !== null ? (
                  <span dir="ltr">{data.package.price} {tr('ر.س')}</span>
                ) : (
                  '-'
                )
              }
            />
            <Field label={tr('تم الإنشاء في')} value={<span dir="ltr">{dateOnly(data?.created_at)}</span>} />
          </div>

          {/* Column 2 */}
          <div className="space-y-5">
            <Field label={tr('تم الإلغاء في')} value={<span dir="ltr">{data?.canceled_at ? dateOnly(data.canceled_at) : '----'}</span>} />
            <Field
              label={tr('مبلغ الاشتراك')}
              value={
                data?.paid_amount !== undefined && data?.paid_amount !== null ? (
                  <span dir="ltr">{data.paid_amount} {tr('ر.س')}</span>
                ) : (
                  '-'
                )
              }
            />
            <div className="space-y-1">
              <span className="text-xs text-slate-400 dark:text-dark-muted block">{tr('الحالة')}</span>
              {data?.status ? (
                <Badge variant={STATUS_LABEL[data.status]?.tone ?? 'neutral'} size="sm" dot>
                  {STATUS_LABEL[data.status]?.label ?? data.status}
                </Badge>
              ) : (
                <span className="text-sm text-slate-400">-</span>
              )}
            </div>
            <Field label={tr('تم التحديث في')} value={<span dir="ltr">{dateOnly(data?.updated_at)}</span>} />
          </div>

          {/* Column 3 */}
          <div className="space-y-5">
            <Field label={tr('ينتهي في')} value={<span dir="ltr">{data?.ended_at ? dateOnly(data.ended_at) : '----'}</span>} />
          </div>
        </div>
      )}
    </Card>
  );
};
