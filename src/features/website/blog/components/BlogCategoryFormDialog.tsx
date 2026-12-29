import React, { useEffect, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { BlogCategoryFormValues, BlogCategoryRow } from '../types/websiteBlog.types';

export interface BlogCategoryFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  category: BlogCategoryRow | null;
  isSaving: boolean;
  onSubmit: (values: BlogCategoryFormValues) => Promise<void>;
}

interface FormErrors {
  nameAr?: string;
  nameEn?: string;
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

const emptyValues: BlogCategoryFormValues = { nameAr: '', nameEn: '' };

const rowToValues = (row: BlogCategoryRow): BlogCategoryFormValues => ({
  nameAr: row.translation?.name?.ar || (typeof row.name === 'string' ? row.name : '') || '',
  nameEn: row.translation?.name?.en || '',
});

export const BlogCategoryFormDialog: React.FC<BlogCategoryFormDialogProps> = ({
  isOpen,
  onClose,
  category,
  isSaving,
  onSubmit,
}) => {
  const { lang } = useI18n();
  const t = (key: string) => translateKey(lang, key);
  const required = t('field_required');
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const [values, setValues] = useState<BlogCategoryFormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (!isOpen) return;
    setValues(category ? rowToValues(category) : { ...emptyValues });
    setErrors({});
  }, [isOpen, category]);

  const isEditing = Boolean(category && category.id);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: FormErrors = {};
    if (!values.nameAr.trim()) next.nameAr = required;
    if (!values.nameEn.trim()) next.nameEn = required;
    setErrors(next);
    if (next.nameAr || next.nameEn) return;
    try {
      await onSubmit(values);
      onClose();
    } catch {
      // Keep the dialog open on server error; page surfaces toast.
    }
  };

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={560}
      persistent
      dir={dir}
    >
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">
          {isEditing ? t('edit_blog_category') : t('add_blog_category')}
        </h3>
        <button
          type="button"
          className="ds-dialog__close"
          aria-label={t('close')}
          disabled={isSaving}
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>

      <div className="ds-dialog__body">
        <form className="category-fields" onSubmit={submit} noValidate>
          <div className="ds-field">
            <label className="ds-label">
              <span>{`${t('category_name_ar')} `}</span>
              <span className="ds-required">*</span>
            </label>
            <input
              className={`ds-control${errors.nameAr ? ' ds-control--error' : ''}`}
              value={values.nameAr}
              onChange={(event) => {
                setValues((current) => ({ ...current, nameAr: event.target.value }));
                if (errors.nameAr) setErrors((current) => ({ ...current, nameAr: undefined }));
              }}
              dir="rtl"
              placeholder={t('enter_category_name_ar')}
            />
            {errors.nameAr ? <span className="ds-error">{errors.nameAr}</span> : null}
          </div>

          <div className="ds-field">
            <label className="ds-label">
              <span>{`${t('category_name_en')} `}</span>
              <span className="ds-required">*</span>
            </label>
            <input
              className={`ds-control${errors.nameEn ? ' ds-control--error' : ''}`}
              value={values.nameEn}
              onChange={(event) => {
                setValues((current) => ({ ...current, nameEn: event.target.value }));
                if (errors.nameEn) setErrors((current) => ({ ...current, nameEn: undefined }));
              }}
              dir="ltr"
              placeholder={t('enter_category_name_en')}
            />
            {errors.nameEn ? <span className="ds-error">{errors.nameEn}</span> : null}
          </div>
        </form>
      </div>

      <div className="ds-dialog__footer">
        <button
          type="button"
          className="ds-btn ds-btn--outline"
          disabled={isSaving}
          onClick={onClose}
        >
          {t('cancel')}
        </button>
        <button
          type="button"
          className="ds-btn ds-btn--primary"
          disabled={isSaving}
          onClick={(event) => submit(event as unknown as React.FormEvent)}
        >
          {isSaving ? (
            <span className="btn-loading">
              <span className="ds-spinner ds-spinner--sm" /> {t('saving')}
            </span>
          ) : (
            <span>{isEditing ? t('edit') : t('save')}</span>
          )}
        </button>
      </div>
    </DsDialog>
  );
};
