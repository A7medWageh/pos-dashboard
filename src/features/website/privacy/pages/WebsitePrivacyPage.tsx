import React, { useEffect, useState } from 'react';
import { FileText, ShieldCheck } from 'lucide-react';
import { Skeleton } from '@/components/feedback/Skeleton';
import { ErrorState } from '@/components/feedback/ErrorState';
import { tr } from '@/i18n';
import { usePrivacySettings, useUpdatePrivacy, useUpdateTerms } from '../hooks/usePrivacySettings';
import { PrivacyData, TermsData } from '../types/privacy.types';
import { PrivacyPolicyForm } from '../components/PrivacyPolicyForm';
import { TermsForm } from '../components/TermsForm';

type TabKey = 'privacy' | 'terms';

const EMPTY_PRIVACY: PrivacyData = {
  descriptionAr: '',
  descriptionEn: '',
  subDescriptionAr: '',
  subDescriptionEn: '',
  items: [],
};

const TABS: Array<{ key: TabKey; label: string }> = [
  { key: 'privacy', label: tr('سياسة الخصوصية') },
  { key: 'terms', label: tr('الشروط والأحكام') },
];

export const WebsitePrivacyPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('privacy');
  const [privacy, setPrivacy] = useState<PrivacyData>(EMPTY_PRIVACY);
  const [terms, setTerms] = useState<TermsData>({ items: [] });

  const { data, isLoading, error, refetch } = usePrivacySettings();
  const updatePrivacyMutation = useUpdatePrivacy();
  const updateTermsMutation = useUpdateTerms();

  useEffect(() => {
    if (data) {
      setPrivacy(data.privacy);
      setTerms(data.terms);
    }
  }, [data]);

  const handleSavePrivacy = async () => {
    try {
      await updatePrivacyMutation.mutateAsync(privacy);
    } catch {
      // Error toast is handled by the mutation hook.
    }
  };

  const handleSaveTerms = async () => {
    try {
      await updateTermsMutation.mutateAsync(terms);
    } catch {
      // Error toast is handled by the mutation hook.
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <nav className="text-xs text-slate-400 dark:text-slate-500 mb-1 flex items-center gap-1.5">
          <span>{tr('الرئيسية')}</span>
          <span>›</span>
          <span>{tr('الموقع الإلكتروني')}</span>
          <span>›</span>
          <span className="text-slate-700 dark:text-slate-300 font-medium">
            {tr('سياسة الخصوصية وشروط الاستخدام')}
          </span>
        </nav>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {tr('سياسة الخصوصية وشروط الاستخدام')}
        </h1>
        <p className="text-xs text-slate-500 dark:text-dark-muted mt-1">
          {tr('تحرير محتوى سياسة الخصوصية والشروط والأحكام بالعربية والإنجليزية.')}
        </p>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label={tr('أقسام السياسة والشروط')}
        className="inline-flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-dark-card p-1"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          const Icon = tab.key === 'privacy' ? ShieldCheck : FileText;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                isActive
                  ? 'bg-white dark:bg-dark-surface text-brand-700 dark:text-brand-300 shadow-card'
                  : 'text-slate-500 dark:text-dark-muted hover:text-slate-700 dark:hover:text-dark-text'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-64 rounded-[18px]" />
          <Skeleton className="h-40 rounded-[18px]" />
        </div>
      ) : error ? (
        <ErrorState
          title={tr('خطأ في تحميل الإعدادات')}
          message={tr('تعذر استرداد سياسة الخصوصية والشروط، يرجى المحاولة مرة أخرى.')}
          onRetry={() => refetch()}
        />
      ) : (
        <div
          role="tabpanel"
          id={`panel-${activeTab}`}
          aria-label={activeTab === 'privacy' ? tr('سياسة الخصوصية') : tr('الشروط والأحكام')}
        >
          {activeTab === 'privacy' ? (
            <PrivacyPolicyForm
              values={privacy}
              onChange={setPrivacy}
              onSave={handleSavePrivacy}
              isSaving={updatePrivacyMutation.isPending}
            />
          ) : (
            <TermsForm
              values={terms}
              onChange={setTerms}
              onSave={handleSaveTerms}
              isSaving={updateTermsMutation.isPending}
            />
          )}
        </div>
      )}
    </div>
  );
};
