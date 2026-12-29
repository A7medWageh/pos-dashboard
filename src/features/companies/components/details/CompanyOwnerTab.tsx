import React from 'react';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/feedback/Skeleton';
import { tr } from '@/i18n';
import { useCompanySubscription } from '../../hooks/useCompanies';

export interface CompanyOwnerTabProps {
  id: string;
}

export const CompanyOwnerTab: React.FC<CompanyOwnerTabProps> = ({ id }) => {
  const { data, isPending } = useCompanySubscription(id);
  const owner = data?.tenant_owner;

  const fields = [
    { label: tr('اسم المستخدم'), value: owner?.username || '-' },
    { label: tr('البريد الإلكتروني'), value: owner?.email || '-' },
    { label: tr('رقم الهاتف'), value: owner?.phone || '-' },
  ];

  return (
    <Card className="p-5">
      <h3 className="text-sm font-bold text-slate-800 dark:text-dark-text border-b border-slate-100 dark:border-dark-border pb-3 mb-4">
        {tr('تفاصيل المالك')}
      </h3>

      {isPending ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} height={36} />
          ))}
        </div>
      ) : (
        <div className="divide-y divide-slate-50 dark:divide-dark-border/40 max-w-lg">
          {fields.map((f) => (
            <div key={f.label} className="flex items-center justify-between gap-3 py-2.5">
              <span className="text-xs text-slate-400 dark:text-dark-muted">{f.label}</span>
              <span className="text-xs font-semibold text-slate-800 dark:text-dark-text" dir="auto">
                {f.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};
