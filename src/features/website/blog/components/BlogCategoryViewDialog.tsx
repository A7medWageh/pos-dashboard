import React from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { BlogCategoryRow } from '../types/websiteBlog.types';

export interface BlogCategoryViewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  category: BlogCategoryRow | null;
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

const BookIcon: React.FC = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

export const BlogCategoryViewDialog: React.FC<BlogCategoryViewDialogProps> = ({
  isOpen,
  onClose,
  category,
}) => {
  const { lang } = useI18n();
  const t = (key: string) => translateKey(lang, key);

  const nameAr =
    category?.translation?.name?.ar || (typeof category?.name === 'string' ? category.name : '') || '-';
  const nameEn = category?.translation?.name?.en || '';

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={480}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {category ? (
        <>
          <div className="ds-dialog__header">
            <h3 className="ds-dialog__title">{t('category_details')}</h3>
            <button
              type="button"
              className="ds-dialog__close"
              aria-label={t('close')}
              onClick={onClose}
            >
              <CloseIcon />
            </button>
          </div>

          <div className="ds-dialog__body">
            <div className="ds-panel view-bio">
              <div className="view-bio__info">
                <div className="view-bio__icon">
                  <BookIcon />
                </div>
                <div className="view-bio__texts">
                  <span className="view-bio__title">{nameAr}</span>
                  {nameEn ? (
                    <span className="view-bio__subtitle" dir="ltr">
                      {nameEn}
                    </span>
                  ) : null}
                </div>
              </div>
              <div className="ds-pill ds-tabular">{` #${category.id}`}</div>
            </div>

            <div className="ds-info-grid">
              <div className="ds-info">
                <span className="ds-info__label">{t('category_name_ar')}</span>
                <span className="ds-info__value" dir="rtl">
                  {nameAr}
                </span>
              </div>
              <div className="ds-info">
                <span className="ds-info__label">{t('category_name_en')}</span>
                <span className="ds-info__value" dir="ltr">
                  {nameEn || '-'}
                </span>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </DsDialog>
  );
};
