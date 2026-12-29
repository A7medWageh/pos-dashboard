import React, { useEffect, useState } from 'react';
import { Edit3, FileText, ShieldCheck } from 'lucide-react';
import { DsDialog } from '@/components/ui/DsDialog';
import { Skeleton } from '@/components/feedback/Skeleton';
import { ErrorState } from '@/components/feedback/ErrorState';
import { tr } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { usePrivacySettings, useUpdatePrivacy, useUpdateTerms } from '../hooks/usePrivacySettings';
import { PrivacyData, TermsData } from '../types/privacy.types';
import { PrivacyPolicyForm } from '../components/PrivacyPolicyForm';
import { TermsForm } from '../components/TermsForm';
import '../privacy.css';

const EMPTY_PRIVACY: PrivacyData = {
  descriptionAr: '',
  descriptionEn: '',
  subDescriptionAr: '',
  subDescriptionEn: '',
  items: [],
};

const EMPTY_TERMS: TermsData = { items: [] };

export const PrivacyLivePage: React.FC = () => {
  const { lang } = useI18n();
  const { data, isLoading, error, refetch } = usePrivacySettings();
  const updatePrivacyMutation = useUpdatePrivacy();
  const updateTermsMutation = useUpdateTerms();

  const [privacy, setPrivacy] = useState<PrivacyData>(EMPTY_PRIVACY);
  const [terms, setTerms] = useState<TermsData>(EMPTY_TERMS);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  useEffect(() => {
    if (data) {
      setPrivacy(data.privacy);
      setTerms(data.terms);
    }
  }, [data]);

  const handleSavePrivacy = async () => {
    try {
      await updatePrivacyMutation.mutateAsync(privacy);
      setPrivacyOpen(false);
    } catch {
      // Mutation hook surfaces the API error.
    }
  };

  const handleSaveTerms = async () => {
    try {
      await updateTermsMutation.mutateAsync(terms);
      setTermsOpen(false);
    } catch {
      // Mutation hook surfaces the API error.
    }
  };

  if (isLoading) {
    return (
      <div className="privacy-settings-grid">
        <Skeleton className="h-20 rounded-[18px]" />
        <Skeleton className="h-20 rounded-[18px]" />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorState
        title={tr('خطأ في تحميل الإعدادات')}
        message={tr('تعذر استرداد سياسة الخصوصية والشروط، يرجى المحاولة مرة أخرى.')}
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <div className="privacy-settings-page">
      <div>
        <nav className="text-xs text-slate-400 dark:text-slate-500 mb-1 flex items-center gap-1.5">
          <span>{tr('الرئيسية')}</span><span>›</span>
          <span>{tr('الموقع الإلكتروني')}</span><span>›</span>
          <span className="text-slate-700 dark:text-slate-300 font-medium">
            {tr('سياسة الخصوصية وشروط الاستخدام')}
          </span>
        </nav>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {tr('سياسة الخصوصية وشروط الاستخدام')}
        </h1>
      </div>

      <div className="privacy-settings-grid">
        <section className="privacy-settings-card">
          <div className="privacy-settings-card__header">
            <h3 className="privacy-settings-card__title">
              <ShieldCheck className="w-4 h-4" />
              {tr('سياسة الخصوصية')}
            </h3>
            <button
              type="button"
              className="privacy-settings-card__edit"
              aria-label={tr('تعديل')}
              onClick={() => setPrivacyOpen(true)}
            >
              <Edit3 className="w-4 h-4" />
            </button>
          </div>
        </section>

        <section className="privacy-settings-card">
          <div className="privacy-settings-card__header">
            <h3 className="privacy-settings-card__title">
              <FileText className="w-4 h-4" />
              {tr('شروط الاستخدام')}
            </h3>
            <button
              type="button"
              className="privacy-settings-card__edit"
              aria-label={tr('تعديل')}
              onClick={() => setTermsOpen(true)}
            >
              <Edit3 className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>

      <DsDialog
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        maxWidth={800}
        persistent
        scrollStrategy="none"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="ds-dialog__header">
          <div className="privacy-dialog__header-info">
            <span className="privacy-dialog__header-icon"><ShieldCheck className="w-4 h-4" /></span>
            <h3 className="ds-dialog__title">{tr('تعديل سياسة الخصوصية')}</h3>
          </div>
          <button type="button" className="ds-dialog__close" onClick={() => setPrivacyOpen(false)}>×</button>
        </div>
        <div className="ds-dialog__body">
          <PrivacyPolicyForm
            values={privacy}
            onChange={setPrivacy}
            onSave={handleSavePrivacy}
            isSaving={updatePrivacyMutation.isPending}
          />
        </div>
      </DsDialog>

      <DsDialog
        isOpen={termsOpen}
        onClose={() => setTermsOpen(false)}
        maxWidth={800}
        persistent
        scrollStrategy="none"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="ds-dialog__header">
          <div className="terms-dialog__header-info">
            <span className="terms-dialog__header-icon"><FileText className="w-4 h-4" /></span>
            <h3 className="ds-dialog__title">{tr('تعديل شروط الاستخدام')}</h3>
          </div>
          <button type="button" className="ds-dialog__close" onClick={() => setTermsOpen(false)}>×</button>
        </div>
        <div className="ds-dialog__body">
          <TermsForm
            values={terms}
            onChange={setTerms}
            onSave={handleSaveTerms}
            isSaving={updateTermsMutation.isPending}
          />
        </div>
      </DsDialog>
    </div>
  );
};
