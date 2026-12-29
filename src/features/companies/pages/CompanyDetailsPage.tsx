import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Boxes, Plus, Shield, Settings, User, CreditCard, History } from 'lucide-react';
import { Skeleton } from '@/components/feedback/Skeleton';
import { cn } from '@/utils/cn';
import { tr } from '@/i18n';
import { useCompanyDetails, useCompanySubscription } from '../hooks/useCompanies';
import { CompanyEditModal } from '../components/CompanyEditModal';
import { CompanyBioPanel } from '../components/details/CompanyBioPanel';
import { CompanyAppsTab } from '../components/details/CompanyAppsTab';
import { CompanyAddAppTab } from '../components/details/CompanyAddAppTab';
import { CompanySecurityTab } from '../components/details/CompanySecurityTab';
import { CompanySettingsTab } from '../components/details/CompanySettingsTab';
import { CompanyOwnerTab } from '../components/details/CompanyOwnerTab';
import { CompanySubscriptionTab } from '../components/details/CompanySubscriptionTab';
import { CompanyHistoryTab } from '../components/details/CompanyHistoryTab';

type DetailsTab = 'apps' | 'add_app' | 'security' | 'settings' | 'owner' | 'subs' | 'history';

const TABS: { key: DetailsTab; label: string; icon: React.ReactNode }[] = [
  { key: 'apps', label: tr('التطبيقات'), icon: <Boxes className="w-4 h-4" /> },
  { key: 'add_app', label: tr('إضافة تطبيق'), icon: <Plus className="w-4 h-4" /> },
  { key: 'security', label: tr('الأمان'), icon: <Shield className="w-4 h-4" /> },
  { key: 'settings', label: tr('الإعدادات'), icon: <Settings className="w-4 h-4" /> },
  { key: 'owner', label: tr('المالك'), icon: <User className="w-4 h-4" /> },
  { key: 'subs', label: tr('الاشتراكات الحالية'), icon: <CreditCard className="w-4 h-4" /> },
  { key: 'history', label: tr('تاريخ الاشتراك'), icon: <History className="w-4 h-4" /> },
];

export const CompanyDetailsPage: React.FC = () => {
  const { id = '' } = useParams<{ id: string }>();
  const { data, isPending, isError, error } = useCompanyDetails(id);
  const { data: subscription } = useCompanySubscription(id);

  const [activeTab, setActiveTab] = useState<DetailsTab>('apps');
  const [isEditOpen, setIsEditOpen] = useState(false);

  const company = data?.data;
  const ownerId = useMemo(
    () => subscription?.tenant_owner?.id ?? undefined,
    [subscription]
  );

  if (isPending) {
    return (
      <div className="space-y-6">
        <Skeleton height={32} width={220} />
        <Skeleton height={48} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <Skeleton height={480} />
          </div>
          <div className="lg:col-span-4">
            <Skeleton height={480} />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !company) {
    return (
      <div className="space-y-4">
        <div className="text-xs text-slate-400">
          <Link to="/" className="hover:text-brand-600">{tr('الرئيسية')}</Link>
          <span className="mx-1">/</span>
          <Link to="/companies" className="hover:text-brand-600">{tr('الشركات')}</Link>
        </div>
        <div className="bg-white dark:bg-dark-surface rounded-xl border border-slate-100 dark:border-dark-border p-10 text-center space-y-2">
          <p className="text-sm font-bold text-slate-800 dark:text-dark-text">{tr('تعذر العثور على الشركة')}</p>
          <p className="text-xs text-slate-400">{(error as Error)?.message || tr('لم يتم العثور على بيانات هذه الشركة')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header + breadcrumbs */}
      <div>
        <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-dark-muted mb-1 font-medium">
          <Link to="/" className="hover:text-brand-600">{tr('الرئيسية')}</Link>
          <span>/</span>
          <Link to="/companies" className="hover:text-brand-600">{tr('الشركات')}</Link>
          <span>/</span>
          <span className="text-slate-600 dark:text-dark-text">{tr('عرض تفاصيل الشركة')}</span>
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-dark-text tracking-tight">{tr('تفاصيل الشركة')}</h2>
        <p className="text-xs text-slate-500 dark:text-dark-muted mt-0.5">{tr('عرض وإدارة الشركات المسجلة في النظام')}</p>
      </div>

      {/* Tab bar */}
      <div className="bg-white dark:bg-dark-surface p-1.5 rounded-2xl border border-slate-100 dark:border-dark-border flex items-center gap-1 overflow-x-auto shadow-card">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              'px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap',
              activeTab === tab.key
                ? 'bg-brand-600 text-white shadow-xs'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50 dark:text-dark-muted dark:hover:bg-dark-cardHover'
            )}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content (right) + Bio panel (left) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          {activeTab === 'apps' && (
            <CompanyAppsTab id={id} tenantOwnerId={ownerId} onAddApp={() => setActiveTab('add_app')} />
          )}
          {activeTab === 'add_app' && (
            <CompanyAddAppTab id={id} tenantOwnerId={ownerId} onSaved={() => setActiveTab('apps')} />
          )}
          {activeTab === 'security' && <CompanySecurityTab id={id} />}
          {activeTab === 'settings' && <CompanySettingsTab id={id} />}
          {activeTab === 'owner' && <CompanyOwnerTab id={id} />}
          {activeTab === 'subs' && <CompanySubscriptionTab id={id} />}
          {activeTab === 'history' && <CompanyHistoryTab id={id} />}
        </div>

        <div className="lg:col-span-4">
          <CompanyBioPanel company={company} onEdit={() => setIsEditOpen(true)} />
        </div>
      </div>

      <CompanyEditModal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} company={company} />
    </div>
  );
};
