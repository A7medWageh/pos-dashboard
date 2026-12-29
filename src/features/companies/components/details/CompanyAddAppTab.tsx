import React, { useEffect, useMemo, useState } from 'react';
import { Check, Boxes, CalendarRange, CalendarClock, CalendarX2, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/feedback/Skeleton';
import { cn } from '@/utils/cn';
import { tr } from '@/i18n';
import { useAllFeatures, useAssignFeatures, useTenantFeatures } from '../../hooks/useCompanies';
import { FeatureCatalogItem } from '../../types/company.types';
import { appPlanTier, parseAppPlan } from '../../utils/companyFormat';

const featureTitle = (item: FeatureCatalogItem) =>
  item.translation?.title?.ar || item.title || item.slug || '-';

const featureSubtitle = (item: FeatureCatalogItem) =>
  item.business_description || item.description || item.translation?.title?.en || item.slug || '';

const daysUntil = (value?: string | null): number | null => {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return Math.ceil((d.getTime() - Date.now()) / 86_400_000);
};

export interface CompanyAddAppTabProps {
  id: string;
  tenantOwnerId?: string | number;
  onSaved: () => void;
}

export const CompanyAddAppTab: React.FC<CompanyAddAppTabProps> = ({ id, tenantOwnerId, onSaved }) => {
  const { data: catalog = [], isPending } = useAllFeatures(tenantOwnerId);
  const { data: current = [] } = useTenantFeatures(id, tenantOwnerId);
  const assignMutation = useAssignFeatures(id);

  const assignedSlugs = useMemo(
    () => new Set((current ?? []).map((f) => (f.raw ?? f).slug).filter(Boolean) as string[]),
    [current]
  );
  const assignedIds = useMemo(
    () => new Set((current ?? []).map((f) => (f.raw ?? f).id).filter((v) => v !== undefined && v !== null)),
    [current]
  );

  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    setSelected([]);
  }, [id]);

  const isAssigned = (item: FeatureCatalogItem) =>
    (item.slug ? assignedSlugs.has(item.slug) : false) || assignedIds.has(item.id);

  const isSelectable = (item: FeatureCatalogItem) => item.current_app_plan !== null && item.current_app_plan !== undefined;

  const toggle = (item: FeatureCatalogItem) => {
    if (!isSelectable(item)) return;
    const key = String(item.id ?? item.slug);
    setSelected((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };

  const confirm = async () => {
    const slugs = catalog
      .filter((item) => selected.includes(String(item.id ?? item.slug)) && item.slug && isSelectable(item))
      .map((item) => item.slug as string);
    await assignMutation.mutateAsync({ slugs, tenantOwnerId });
    onSaved();
  };

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="text-right">
          <h3 className="text-sm font-bold text-slate-800 dark:text-dark-text">{tr('إضافة تطبيق للشركة')}</h3>
          <p className="text-xs text-slate-400 dark:text-dark-muted">{tr('اختر تطبيقاً أو أكثر لتفعيله لهذه الشركة')}</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-dark-card text-slate-600 dark:text-dark-muted">
          {selected.length} {tr('محدد')}
        </span>
      </div>

      {isPending ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} height={180} />
          ))}
        </div>
      ) : catalog.length === 0 ? (
        <div className="py-12 text-center text-xs text-slate-400">{tr('لا توجد تطبيقات متاحة حالياً')}</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {catalog.map((item) => {
            const key = String(item.id ?? item.slug);
            const isSel = selected.includes(key);
            const selectable = isSelectable(item);
            const assigned = isAssigned(item);
            const plan = parseAppPlan(item.current_app_plan);
            const tier = appPlanTier(item.current_app_plan);
            const endDays = daysUntil(plan?.subscription_end_date);
            const expired = endDays !== null && endDays <= 0;
            const soon = endDays !== null && endDays > 0 && endDays <= 30;

            return (
              <div
                key={key}
                onClick={() => toggle(item)}
                title={selectable ? undefined : tr('لا توجد باقة مخصصة')}
                aria-disabled={!selectable}
                className={cn(
                  'relative rounded-xl border p-4 flex flex-col gap-3 transition-all select-none',
                  !selectable
                    ? 'border-slate-100 bg-slate-50/60 dark:bg-dark-card/40 dark:border-dark-border opacity-70 cursor-not-allowed'
                    : isSel
                      ? 'border-brand-600 bg-brand-50/30 dark:border-brand-500 dark:bg-brand-950/20 ring-2 ring-brand-500/20 cursor-pointer'
                      : 'border-slate-200 dark:border-dark-border bg-white dark:bg-dark-surface hover:border-slate-300 cursor-pointer'
                )}
              >
                {isSel && selectable && (
                  <div className="absolute top-2 left-2 w-5 h-5 rounded-full bg-brand-600 text-white flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                )}

                <div className="w-full h-16 rounded-lg bg-slate-100 dark:bg-dark-card flex items-center justify-center text-slate-400">
                  <Boxes className="w-8 h-8" />
                </div>

                <div className="text-right space-y-1 min-h-[44px]">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-dark-text">{featureTitle(item)}</h4>
                  <p className="text-[10px] text-slate-400 dark:text-dark-muted leading-tight line-clamp-2">
                    {featureSubtitle(item)}
                  </p>
                </div>

                {plan ? (
                  <div className="space-y-1.5 text-[10px]">
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          'px-1.5 py-0.5 rounded font-semibold',
                          tier === 'paid'
                            ? 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300'
                            : 'bg-slate-100 text-slate-600 dark:bg-dark-card dark:text-dark-muted'
                        )}
                      >
                        {tier === 'paid' ? tr('مدفوعة') : tr('مجانية')}
                      </span>
                      <span className="font-sans text-slate-600 dark:text-dark-muted" dir="ltr">
                        {plan.package_price ?? 0} {tr('ر.س')}
                      </span>
                    </div>
                    {plan.subscription_start_date && plan.subscription_end_date && (
                      <div
                        className={cn(
                          'flex items-center gap-1',
                          expired ? 'text-red-500' : soon ? 'text-amber-600' : 'text-slate-500 dark:text-dark-muted'
                        )}
                      >
                        {expired ? (
                          <CalendarX2 className="w-3 h-3" />
                        ) : soon ? (
                          <CalendarClock className="w-3 h-3" />
                        ) : (
                          <CalendarRange className="w-3 h-3" />
                        )}
                        <span dir="ltr">
                          {plan.subscription_start_date} - {plan.subscription_end_date}
                        </span>
                        {expired && <span>{tr('منتهي')}</span>}
                        {!expired && soon && <span>{tr('ينتهي قريباً')}</span>}
                      </div>
                    )}
                    <div
                      className={cn(
                        'flex items-center gap-1',
                        plan.status === 'active' ? 'text-emerald-600' : 'text-slate-400'
                      )}
                    >
                      {plan.status === 'active' ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : (
                        <AlertCircle className="w-3 h-3" />
                      )}
                      <span>{plan.status || '-'}</span>
                    </div>
                  </div>
                ) : (
                  <p className="text-[10px] text-slate-400">{tr('لا توجد باقة مخصصة')}</p>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-dark-border/40">
                  <span className="text-[10px] font-sans text-slate-400 uppercase" dir="ltr">
                    {item.slug}
                  </span>
                  {assigned ? (
                    <span className="text-[10px] font-semibold text-slate-400">{tr('مضاف')}</span>
                  ) : (
                    <span className="text-[10px] font-semibold text-emerald-600">{tr('متاح')}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="flex items-center justify-end gap-3 pt-5 mt-4 border-t border-slate-100 dark:border-dark-border">
        <Button variant="ghost" size="sm" onClick={() => setSelected([])} disabled={selected.length === 0}>
          {tr('إلغاء التحديد')}
        </Button>
        <Button
          size="md"
          onClick={confirm}
          isLoading={assignMutation.isPending}
          disabled={selected.length === 0}
        >
          {tr('تأكيد الإضافة')}
        </Button>
      </div>
    </Card>
  );
};
