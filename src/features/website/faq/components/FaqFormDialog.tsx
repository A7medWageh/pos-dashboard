import React, { useEffect, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { FaqFormValues, FaqRow } from '../types/websiteFaq.types';

export interface FaqFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  faq: FaqRow | null;
  isSaving: boolean;
  onSubmit: (values: FaqFormValues) => Promise<void>;
}

interface FormErrors {
  questionAr?: string;
  questionEn?: string;
  answerAr?: string;
  answerEn?: string;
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

const emptyValues: FaqFormValues = {
  questionAr: '',
  questionEn: '',
  answerAr: '',
  answerEn: '',
  order: '',
  isActive: true,
};

const localizedPick = (
  value: FaqRow['question'],
  lang: 'ar' | 'en'
): string => {
  if (!value) return '';
  if (typeof value === 'string') return lang === 'ar' ? value : '';
  return value[lang] || '';
};

const rowToValues = (row: FaqRow): FaqFormValues => ({
  questionAr: localizedPick(row.question, 'ar'),
  questionEn: localizedPick(row.question, 'en'),
  answerAr: localizedPick(row.answer, 'ar'),
  answerEn: localizedPick(row.answer, 'en'),
  order: row.order !== undefined && row.order !== null ? String(row.order) : '',
  isActive: row.is_active === true || row.is_active === 1,
});

export const FaqFormDialog: React.FC<FaqFormDialogProps> = ({
  isOpen,
  onClose,
  faq,
  isSaving,
  onSubmit,
}) => {
  const { lang } = useI18n();
  const t = (key: string) => translateKey(lang, key);
  const required = t('field_required');
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const [values, setValues] = useState<FaqFormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!isOpen) return;
    setValues(faq ? rowToValues(faq) : { ...emptyValues });
    setErrors({});
  }, [isOpen, faq]);

  const isEditing = Boolean(faq && faq.id !== undefined);

  const update = <K extends keyof FaqFormValues>(key: K, value: FaqFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (key in errors) {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: FormErrors = {};
    if (!values.questionAr.trim()) next.questionAr = required;
    if (!values.questionEn.trim()) next.questionEn = required;
    if (!values.answerAr.trim()) next.answerAr = required;
    if (!values.answerEn.trim()) next.answerEn = required;
    setErrors(next);
    if (next.questionAr || next.questionEn || next.answerAr || next.answerEn) return;

    try {
      await onSubmit(values);
      onClose();
    } catch {
      // Keep dialog open on server error; page surfaces toast.
    }
  };

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={480}
      persistent
      scrollStrategy="none"
      dir={dir}
    >
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">
          {isEditing ? t('edit_faq') : t('add_new_faq')}
        </h3>
        <button
          type="button"
          className="ds-dialog__close"
          aria-label={t('close')}
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>

      <form className="ds-dialog__form" onSubmit={submit} noValidate>
        <div className="ds-dialog__body">
          <div className="ds-field">
            <label className="ds-label">
              <span>{`${t('question_ar')} `}</span>
              <span className="ds-required">*</span>
            </label>
            <input
              type="text"
              className={`ds-control${errors.questionAr ? ' ds-control--error' : ''}`}
              dir="rtl"
              placeholder={t('question_ar_placeholder')}
              value={values.questionAr}
              onChange={(event) => update('questionAr', event.target.value)}
            />
            {errors.questionAr ? <span className="ds-error">{errors.questionAr}</span> : null}
          </div>

          <div className="ds-field">
            <label className="ds-label">
              <span>{`${t('question_en')} `}</span>
              <span className="ds-required">*</span>
            </label>
            <input
              type="text"
              className={`ds-control${errors.questionEn ? ' ds-control--error' : ''}`}
              dir="ltr"
              placeholder={t('question_en_placeholder')}
              value={values.questionEn}
              onChange={(event) => update('questionEn', event.target.value)}
            />
            {errors.questionEn ? <span className="ds-error">{errors.questionEn}</span> : null}
          </div>

          <div className="ds-field">
            <label className="ds-label">
              <span>{`${t('answer_ar')} `}</span>
              <span className="ds-required">*</span>
            </label>
            <textarea
              rows={3}
              className={`ds-control${errors.answerAr ? ' ds-control--error' : ''}`}
              dir="rtl"
              placeholder={t('answer_ar_placeholder')}
              value={values.answerAr}
              onChange={(event) => update('answerAr', event.target.value)}
            />
            {errors.answerAr ? <span className="ds-error">{errors.answerAr}</span> : null}
          </div>

          <div className="ds-field">
            <label className="ds-label">
              <span>{`${t('answer_en')} `}</span>
              <span className="ds-required">*</span>
            </label>
            <textarea
              rows={3}
              className={`ds-control${errors.answerEn ? ' ds-control--error' : ''}`}
              dir="ltr"
              placeholder={t('answer_en_placeholder')}
              value={values.answerEn}
              onChange={(event) => update('answerEn', event.target.value)}
            />
            {errors.answerEn ? <span className="ds-error">{errors.answerEn}</span> : null}
          </div>

          <div className="ds-field">
            <label className="ds-label">{t('display_order')}</label>
            <input
              type="number"
              min="0"
              className="ds-control"
              placeholder={t('select_appropriate_order')}
              value={values.order}
              onChange={(event) => update('order', event.target.value)}
            />
          </div>

          <div className="ds-toggle-row">
            <span>{t('show_on_website')}</span>
            <label className="faq-switch">
              <input
                type="checkbox"
                className="faq-switch__input"
                checked={values.isActive}
                onChange={(event) => update('isActive', event.target.checked)}
              />
              <span className="faq-switch__slider" />
            </label>
          </div>
        </div>

        <div className="ds-dialog__footer">
          <button
            type="button"
            className="ds-btn ds-btn--outline"
            onClick={onClose}
          >
            {t('cancel')}
          </button>
          <button type="submit" className="ds-btn ds-btn--primary" disabled={isSaving}>
            {isSaving ? <span className="ds-spinner ds-spinner--sm" /> : null}
            <span>{t('save')}</span>
          </button>
        </div>
      </form>
    </DsDialog>
  );
};
