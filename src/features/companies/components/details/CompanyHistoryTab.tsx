import React from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/feedback/Skeleton';
import { tr } from '@/i18n';
import { useCompanySubscriptionHistory } from '../../hooks/useCompanies';
import { dateOnly, timeDurationLabel } from '../../utils/companyFormat';

const statusTone = (status?: string) => {
  if (status === 'active') return 'success' as const;
  if (status === 'pending') return 'warning' as const;
  if (status === 'expired' || status === 'canceled') return 'danger' as const;
  return 'neutral' as const;
};

const statusLabel = (status?: string) => {
  const map: Record<string, string> = {
    active: tr('نشط'),
    pending: tr('قيد الانتظار'),
    inactive: tr('غير نشط'),
    expired: tr('منتهي'),
    canceled: tr('ملغي'),
  };
  return status ? map[status] || status : '-';
};

export interface CompanyHistoryTabProps {
  id: string;
}

export const CompanyHistoryTab: React.FC<CompanyHistoryTabProps> = ({ id }) => {
  const { data: rows = [], isPending } = useCompanySubscriptionHistory(id);

  return (
    <Card className="p-5">
      <h3 className="text-sm font-bold text-slate-800 dark:text-dark-text border-b border-slate-100 dark:border-dark-border pb-3 mb-5">
        {tr('تاريخ الاشتراكات')}
      </h3>

      {isPending ? (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} height={40} />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <div className="py-12 text-center text-xs text-slate-400 space-y-1">
          <p className="font-semibold text-slate-500 dark:text-dark-muted">{tr('لا يوجد سجل اشتراكات سابقة')}</p>
          <p>{tr('لم يتم تسجيل أي عمليات اشتراك سابقة لهذه الشركة')}</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-dark-card text-slate-500 dark:text-dark-muted">
                <th className="py-2.5 pr-3 font-medium rounded-r-lg">{tr('اسم الباقة')}</th>
                <th className="py-2.5 font-medium">{tr('المدة الزمنية')}</th>
                <th className="py-2.5 font-medium">{tr('السعر')}</th>
                <th className="py-2.5 font-medium text-center">{tr('الحالة')}</th>
                <th className="py-2.5 pl-3 font-medium rounded-l-lg">{tr('تم الإنشاء في')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-dark-border/40">
              {rows.map((row, index) => {
                const status = row.status;
                return (
                  <tr key={row.id ?? index} className="hover:bg-slate-50/60 dark:hover:bg-dark-cardHover/30">
                    <td className="py-3 pr-3 font-bold text-slate-900 dark:text-dark-text">
                      {row.package?.title || row.package_name || '-'}
                    </td>
                    <td className="py-3 text-slate-600 dark:text-dark-muted">
                      {timeDurationLabel(row.period_type, row.period_days)}
                    </td>
                    <td className="py-3 font-bold text-slate-800 dark:text-dark-text font-sans" dir="ltr">
                      {row.paid_amount !== undefined && row.paid_amount !== null && row.paid_amount !== ''
                        ? `${row.paid_amount} ${tr('ر.س')}`
                        : '-'}
                    </td>
                    <td className="py-3 text-center">
                      <Badge variant={statusTone(status)} size="sm" dot>
                        {statusLabel(status)}
                      </Badge>
                    </td>
                    <td className="py-3 pl-3 text-slate-500 dark:text-dark-muted font-sans" dir="ltr">
                      {dateOnly(row.created_at)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};
