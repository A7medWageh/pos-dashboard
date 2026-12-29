import React, { useMemo, useState } from 'react';
import { Pencil, ChevronLeft, ChevronDown } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/feedback/Skeleton';
import { useCompanySettings } from '../../hooks/useCompanies';
import { TenantSettingItem } from '../../types/company.types';
import { tr } from '@/i18n';

const GROUP_LABELS: Record<string, string> = {
  sales: tr('المبيعات'),
  sale: tr('المبيعات'),
  sidebar: tr('القائمة الجانبية'),
  menu: tr('القائمة الجانبية'),
  general_permissions: tr('الأذونات العامة'),
  permissions: tr('الأذونات'),
  permission: tr('الأذونات'),
};

const groupLabel = (group: string): string => GROUP_LABELS[group.toLowerCase()] || group;

const groupDescription = (group: string): string => {
  const g = group.toLowerCase();
  if (g.includes('sale') || g.includes('مبيع')) return tr('إعدادات الفواتير وتاريخ المبيعات');
  if (g.includes('sidebar') || g.includes('قائم') || g.includes('menu')) return tr('التحكم في الأقسام الظاهرة داخل النظام');
  if (g.includes('permission') || g.includes('إذن') || g.includes('أذون') || g.includes('role') || g.includes('auth'))
    return tr('صلاحيات التقارير والمخزون والفواتير');
  return tr('التحكم في إعدادات وصلاحيات هذا القسم');
};

const itemLabel = (item: TenantSettingItem): string => {
  const raw = (item.label ?? item.title ?? item.name ?? item.key) as string | undefined;
  return raw ? String(raw) : '-';
};

const itemValue = (item: TenantSettingItem): string => {
  const value = item.value;
  if (value === undefined || value === null || value === '') return '-';
  if (typeof value === 'boolean') return value ? tr('مفعّل') : tr('معطّل');
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
};

export interface CompanySettingsTabProps {
  id: string;
}

export const CompanySettingsTab: React.FC<CompanySettingsTabProps> = ({ id }) => {
  const { data: items = [], isPending } = useCompanySettings(id);
  const [expanded, setExpanded] = useState<string | null>(null);

  const groups = useMemo(() => {
    const map = new Map<string, TenantSettingItem[]>();
    items.forEach((item) => {
      const key = item.group || 'عام';
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    });
    return Array.from(map.entries());
  }, [items]);

  return (
    <div className="space-y-4">
      {isPending ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <Skeleton key={i} height={150} />
          ))}
        </div>
      ) : groups.length === 0 ? (
        <Card className="p-10 text-center text-xs text-slate-400">{tr('لا توجد إعدادات متاحة')}</Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {groups.map(([group, list]) => {
            const isOpen = expanded === group;
            return (
              <Card key={group} className="p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-sky-400 flex items-center justify-center">
                    <Pencil className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-dark-card text-slate-600 dark:text-dark-muted">
                    {list.length} {tr('إذن')}
                  </span>
                </div>

                <div className="text-right">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-dark-text">{groupLabel(group)}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">{groupDescription(group)}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : group)}
                  className="mt-auto text-xs font-semibold text-brand-600 dark:text-sky-400 hover:underline flex items-center gap-1 self-start"
                >
                  <span>{tr('تعديل الإعدادات')}</span>
                  {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
                </button>

                {isOpen && (
                  <div className="mt-2 rounded-lg bg-slate-50 dark:bg-dark-card p-3 space-y-2">
                    {list.map((item, index) => (
                      <div
                        key={item.id !== undefined ? String(item.id) : `${group}-${index}`}
                        className="flex items-center justify-between gap-3 text-[11px]"
                      >
                        <span className="text-slate-500 dark:text-dark-muted">{itemLabel(item)}</span>
                        <span className="font-semibold text-slate-800 dark:text-dark-text text-left" dir="auto">
                          {itemValue(item)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
