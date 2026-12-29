import React from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { FaqRow } from '../types/websiteFaq.types';

export interface FaqViewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  faq: FaqRow | null;
}

const CloseIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const formatDate = (value?: string | null): string => {
  if (!value) return '—';
  try {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  } catch {
    return value;
  }
};

const localizedPick = (value: FaqRow['question'], lang: 'ar' | 'en'): string => {
  if (!value) return '—';
  if (typeof value === 'string') return (lang === 'ar' ? value : '') || '—';
  return value[lang] || '—';
};

export const FaqViewDialog: React.FC<FaqViewDialogProps> = ({ isOpen, onClose, faq }) => {
  const { lang } = useI18n();
  const t = (key: string) => translateKey(lang, key);
  const active = faq?.is_active === true || faq?.is_active === 1;

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={440}
      scrollStrategy="none"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">{t('faq_details')}</h3>
        <button
          type="button"
          className="ds-dialog__close"
          aria-label={t('close')}
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>

      {faq ? (
        <div className="ds-dialog__body">
          <div className="ds-info-grid">
            <div className="ds-info">
              <span className="ds-info__label">{t('status')}</span>
              <span>
                <span className={`ds-pill${active ? ' ds-pill--success' : ''}`}>
                  <span className="ds-pill__dot" />
                  <span>{active ? t('active') : t('inactive')}</span>
                </span>
              </span>
            </div>

            <div className="ds-info">
              <span className="ds-info__label">{t('display_order')}</span>
              <span className="ds-info__value">{`#${faq.order ?? faq.id}`}</span>
            </div>

            <div className="ds-info ds-info--full">
              <span className="ds-info__label">{t('question_ar')}</span>
              <p className="ds-info__value" dir="rtl">
                {localizedPick(faq.question, 'ar')}
              </p>
            </div>

            <div className="ds-info ds-info--full">
              <span className="ds-info__label">{t('question_en')}</span>
              <p className="ds-info__value" dir="ltr">
                {localizedPick(faq.question, 'en')}
              </p>
            </div>

            <div className="ds-info ds-info--full">
              <span className="ds-info__label">{t('answer_ar')}</span>
              <p className="ds-info__value faq-view-dialog__answer" dir="rtl">
                {localizedPick(faq.answer, 'ar')}
              </p>
            </div>

            <div className="ds-info ds-info--full">
              <span className="ds-info__label">{t('answer_en')}</span>
              <p className="ds-info__value faq-view-dialog__answer" dir="ltr">
                {localizedPick(faq.answer, 'en')}
              </p>
            </div>

            <div className="ds-info">
              <span className="ds-info__label">{t('created_at')}</span>
              <span className="ds-info__value ds-tabular">
                <bdi dir="ltr">{formatDate(faq.created_at)}</bdi>
              </span>
            </div>

            <div className="ds-info">
              <span className="ds-info__label">{t('updated_at')}</span>
              <span className="ds-info__value ds-tabular">
                <bdi dir="ltr">{formatDate(faq.updated_at)}</bdi>
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </DsDialog>
  );
};
