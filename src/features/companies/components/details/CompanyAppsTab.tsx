import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Skeleton } from '@/components/feedback/Skeleton';
import { tr } from '@/i18n';
import { useTenantFeatures } from '../../hooks/useCompanies';
import { TenantFeatureRow } from '../../types/company.types';
import {
  appPackageName,
  appPlanDuration,
  appPlanTier,
  parseAppPlan,
} from '../../utils/companyFormat';

const displaySlug = (slug?: string) => {
  if (!slug) return '-';
  return slug.startsWith('/') ? slug : `/${slug}`;
};

const featureTitle = (raw: TenantFeatureRow) => raw.translation?.title?.ar || raw.title || raw.slug || '-';

export interface CompanyAppsTabProps {
  id: string;
  tenantOwnerId?: string | number;
  onAddApp: () => void;
}

export const CompanyAppsTab: React.FC<CompanyAppsTabProps> = ({ id, tenantOwnerId, onAddApp }) => {
  const { data: features = [], isPending } = useTenantFeatures(id, tenantOwnerId);
  const [selected, setSelected] = useState<TenantFeatureRow | null>(null);

  const rows = features.map((f) => f.raw ?? f);
  const selectedRaw = selected ? selected.raw ?? selected : null;
  const selectedPlan = selectedRaw ? parseAppPlan(selectedRaw.current_app_plan) : null;

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="text-right">
          <h3 className="text-sm font-bold text-slate-800 dark:text-dark-text">{tr('قائمة التطبيقات الخاصة')}</h3>
          <p className="text-xs text-slate-400 dark:text-dark-muted">{tr('التطبيقات والخدمات المفعلة لهذه الشركة')}</p>
        </div>
        <Button size="sm" leftIcon={<Plus className="w-4 h-4" />} onClick={onAddApp}>
          {tr('إضافة تطبيق')}
        </Button>
      </div>

      {isPending ? (
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} height={40} />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <div className="py-12 text-center text-xs text-slate-400">{tr('لا توجد تطبيقات مفعلة لهذه الشركة')}</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-right text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-dark-card text-slate-500 dark:text-dark-muted">
                <th className="py-2.5 pr-3 rounded-r-lg w-10" />
                <th className="py-2.5 font-medium">{tr('العنوان')}</th>
                <th className="py-2.5 font-medium">{tr('الرابط')}</th>
                <th className="py-2.5 font-medium">{tr('الخطة')}</th>
                <th className="py-2.5 font-medium">{tr('اسم الباقة')}</th>
                <th className="py-2.5 font-medium">{tr('المدة')}</th>
                <th className="py-2.5 pl-3 font-medium rounded-l-lg">{tr('التواريخ')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-dark-border/40">
              {rows.map((raw) => {
                const plan = parseAppPlan(raw.current_app_plan);
                const tier = appPlanTier(raw.current_app_plan);
                return (
                  <tr key={String(raw.id ?? raw.slug)} className="hover:bg-slate-50/60 dark:hover:bg-dark-cardHover/30">
                    <td className="py-3 pr-3">
                      <button
                        type="button"
                        onClick={() => setSelected(raw)}
                        className="w-7 h-7 rounded-md flex items-center justify-center text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-950/40"
                        title={tr('التفاصيل')}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </td>
                    <td className="py-3 font-semibold text-slate-800 dark:text-dark-text">{featureTitle(raw)}</td>
                    <td className="py-3 font-sans text-brand-600 dark:text-sky-400" dir="ltr">
                      {displaySlug(raw.slug)}
                    </td>
                    <td className="py-3 text-slate-600 dark:text-dark-muted">{tier === 'paid' ? tr('مدفوعة') : tr('مجانية')}</td>
                    <td className="py-3">
                      <Badge variant="warning" size="sm">
                        {appPackageName(raw.current_app_plan)}
                      </Badge>
                    </td>
                    <td className="py-3 text-slate-600 dark:text-dark-muted">{appPlanDuration(raw.current_app_plan)}</td>
                    <td className="py-3 pl-3 text-[11px] text-slate-500 dark:text-dark-muted font-sans" dir="ltr">
                      {plan?.subscription_start_date || plan?.subscription_end_date ? (
                        <div className="space-y-0.5">
                          <div>{tr('بداية الاشتراك')}: {plan?.subscription_start_date || '-'}</div>
                          <div>{tr('نهاية الاشتراك')}: {plan?.subscription_end_date || '-'}</div>
                        </div>
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={!!selectedRaw}
        onClose={() => setSelected(null)}
        title={tr('تفاصيل التطبيق')}
        size="sm"
        footer={
          <Button variant="ghost" onClick={() => setSelected(null)}>
            {tr('إغلاق')}
          </Button>
        }
      >
        {selectedRaw && (
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-slate-50 dark:border-dark-border/40 pb-2">
              <span className="text-slate-400">{tr('العنوان')}</span>
              <span className="font-semibold text-slate-800 dark:text-dark-text">{featureTitle(selectedRaw)}</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-50 dark:border-dark-border/40 pb-2">
              <span className="text-slate-400">{tr('الرابط')}</span>
              <span className="font-sans text-slate-800 dark:text-dark-text" dir="ltr">
                {displaySlug(selectedRaw.slug)}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-50 dark:border-dark-border/40 pb-2">
              <span className="text-slate-400">{tr('الخطة')}</span>
              <span className="font-semibold text-slate-800 dark:text-dark-text">
                {appPlanTier(selectedRaw.current_app_plan) === 'paid' ? tr('مدفوعة') : tr('مجانية')}
              </span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-50 dark:border-dark-border/40 pb-2">
              <span className="text-slate-400">{tr('الحالة')}</span>
              <span className="font-semibold text-slate-800 dark:text-dark-text">
                {selectedRaw.is_published ? tr('منشور') : tr('غير منشور')}
              </span>
            </div>

            {selectedPlan ? (
              <div className="mt-2 space-y-2 rounded-lg bg-slate-50 dark:bg-dark-card p-3">
                <h4 className="text-xs font-bold text-slate-800 dark:text-dark-text">{tr('تفاصيل الاشتراك')}</h4>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">{tr('اسم الباقة')}</span>
                  <span>{selectedPlan.package_name || '-'}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">{tr('السعر')}</span>
                  <span dir="ltr">{selectedPlan.package_price ?? 0} {tr('ر.س')}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">{tr('رقم الاشتراك')}</span>
                  <span dir="ltr">{selectedPlan.subscription_id || '-'}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">{tr('تاريخ البدء')}</span>
                  <span dir="ltr">{selectedPlan.subscription_start_date || '-'}</span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-400">{tr('تاريخ الانتهاء')}</span>
                  <span dir="ltr">{selectedPlan.subscription_end_date || '-'}</span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">{tr('الحالة')}</span>
                  <Badge variant={selectedPlan.is_active ? 'success' : 'danger'} size="sm">
                    {selectedPlan.status || '-'}
                  </Badge>
                </div>
              </div>
            ) : (
              <p className="mt-2 text-[11px] text-slate-400">{tr('لا توجد تفاصيل اشتراك متاحة')}</p>
            )}
          </div>
        )}
      </Modal>
    </Card>
  );
};
