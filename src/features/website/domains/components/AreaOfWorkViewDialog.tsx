import React from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { AreaOfWorkRow } from '../types/websiteDomain.types';

export interface AreaOfWorkViewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  area: AreaOfWorkRow | null;
}

const FALLBACK_LOGO = '/newLogo.png';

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

type TextSource = { ar?: string | null; en?: string | null } | string | null | undefined;

const localized = (value: TextSource): { ar: string; en: string } => {
  if (value == null) return { ar: '', en: '' };
  if (typeof value === 'string') return { ar: value, en: '' };
  return { ar: value.ar || '', en: value.en || '' };
};

const translationOf = (row: AreaOfWorkRow, key: string): { ar: string; en: string } =>
  localized((row.translation?.[key] ?? null) as TextSource);

export const AreaOfWorkViewDialog: React.FC<AreaOfWorkViewDialogProps> = ({
  isOpen,
  onClose,
  area,
}) => {
  const { lang } = useI18n();
  const t = (key: string) => translateKey(lang, key);

  const image = area?.image || area?.images?.[0] || FALLBACK_LOGO;

  const titleTranslation = area ? translationOf(area, 'title') : { ar: '', en: '' };
  const titleAr = titleTranslation.ar || localized(area?.title).ar || '-';
  const titleEn = titleTranslation.en || '';

  const slugValue = area?.slug;
  const slug = slugValue ? String(slugValue) : '-';
  const order = area?.order != null ? String(area.order) : '-';

  const shortTranslation = area ? translationOf(area, 'short_description') : { ar: '', en: '' };
  const rawShort = localized(area?.short_description);
  const shortDescription =
    (lang === 'ar'
      ? shortTranslation.ar || shortTranslation.en || rawShort.ar || rawShort.en
      : shortTranslation.en || shortTranslation.ar || rawShort.en || rawShort.ar) || '-';

  const descriptionTranslation = area ? translationOf(area, 'description') : { ar: '', en: '' };
  const descriptionAr = descriptionTranslation.ar || localized(area?.description).ar;
  const descriptionEn = descriptionTranslation.en;

  const contentTranslation = area ? translationOf(area, 'content') : { ar: '', en: '' };
  const contentAr = contentTranslation.ar || localized(area?.content).ar;
  const contentEn = contentTranslation.en;

  const isActive = Number(area?.is_active) === 1 || area?.is_active === true;

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={480}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {area ? (
        <>
          <div className="ds-dialog__header">
            <h3 className="ds-dialog__title">{t('area_of_work_details')}</h3>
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
                <img src={image} alt="area-logo" className="view-bio__avatar" />
                <div className="view-bio__texts">
                  <span className="view-bio__title">{titleAr}</span>
                  {titleEn ? (
                    <span className="view-bio__subtitle" dir="ltr">
                      {titleEn}
                    </span>
                  ) : null}
                </div>
              </div>
              <div className={`ds-pill${isActive ? ' ds-pill--success' : ''}`}>
                <span className="ds-pill__dot" />
                <span>{isActive ? t('active') : t('inactive')}</span>
              </div>
            </div>

            <div className="ds-info-grid">
              <div className="ds-info">
                <span className="ds-info__label">{t('link')}</span>
                <span className="ds-info__value view-link" dir="ltr">
                  {slug.startsWith('/') ? slug : `/${slug}`}
                </span>
              </div>
              <div className="ds-info">
                <span className="ds-info__label">{t('order')}</span>
                <span className="ds-info__value">{order}</span>
              </div>
              <div className="ds-info ds-info--full">
                <span className="ds-info__label">{t('short_description')}</span>
                <span className="ds-info__value">{shortDescription}</span>
              </div>
              {descriptionAr || descriptionEn ? (
                <div className="ds-info ds-info--full">
                  <span className="ds-info__label">{t('description')}</span>
                  {descriptionAr ? (
                    <div
                      className="ds-info__value view-html"
                      dir="rtl"
                      dangerouslySetInnerHTML={{ __html: descriptionAr }}
                    />
                  ) : null}
                  {descriptionEn ? (
                    <div
                      className="ds-info__value view-html"
                      dir="ltr"
                      dangerouslySetInnerHTML={{ __html: descriptionEn }}
                    />
                  ) : null}
                </div>
              ) : null}
              {contentAr || contentEn ? (
                <div className="ds-info ds-info--full">
                  <span className="ds-info__label">{t('content')}</span>
                  {contentAr ? (
                    <p className="ds-info__value" dir="rtl">
                      {contentAr}
                    </p>
                  ) : null}
                  {contentEn ? (
                    <p className="ds-info__value" dir="ltr">
                      {contentEn}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </DsDialog>
  );
};
