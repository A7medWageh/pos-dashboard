import React from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { AppOption, WebsiteAppRow } from '../types/websiteApp.types';

const FALLBACK_LOGO = '/newLogo.png';

export interface ApplicationViewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  app: WebsiteAppRow | null;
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

const optionValue = (option: AppOption | string | null | undefined): string => {
  if (option == null) return '';
  return typeof option === 'string' ? option : option.value;
};

const optionLabel = (option: AppOption | string | null | undefined): string => {
  if (option == null) return '';
  if (typeof option === 'string') return option;
  return option.label || option.value;
};

const priceLabel = (value: number | string | null | undefined, currency: string): string => {
  if (value == null || value === '') return '—';
  return `${value} ${currency}`;
};

export const ApplicationViewDialog: React.FC<ApplicationViewDialogProps> = ({
  isOpen,
  onClose,
  app,
}) => {
  const { lang } = useI18n();
  const t = (key: string) => translateKey(lang, key);
  const planKeyLabel = (value: string) =>
    t(value === "basic" ? "basic_plan" : value === "premium" ? "premium_plan" : "free_plan");

  const slugValue = optionValue(app?.slug);
  const slugLabel = optionLabel(app?.slug);
  const link = slugLabel
    ? slugLabel.startsWith('/')
      ? slugLabel
      : `/apps/${slugLabel}`
    : slugValue.startsWith('/')
      ? slugValue
      : slugValue
        ? `/apps/${slugValue}`
        : '-';

  const planValue = optionValue(app?.plan);
  const planLabel =
    optionLabel(app?.plan) || (planValue ? planKeyLabel(planValue) : '-');
  const isFree = planValue === 'free';

  const titleAr = app?.translation?.title?.ar || app?.title || '-';
  const titleEn = app?.translation?.title?.en || '';
  const shortDesc =
    (lang === 'ar'
      ? app?.translation?.short_description?.ar
      : app?.translation?.short_description?.en) ||
    app?.translation?.short_description?.ar ||
    '-';
  const features = app?.features ?? [];
  const description = app?.translation?.description?.ar || '';
  const content = app?.translation?.content?.ar || '';
  const isActive = Number(app?.is_active) === 1;
  const image = app?.applications_section_image || app?.image || FALLBACK_LOGO;

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={480}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {app ? (
        <>
          <div className="ds-dialog__header">
            <h3 className="ds-dialog__title">{t('application_details')}</h3>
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
                <img src={image} alt="app-logo" className="view-bio__avatar" />
                <div className="view-bio__texts">
                  <span className="view-bio__title">{titleAr}</span>
                  {titleEn ? (
                    <span className="view-bio__subtitle" dir="ltr">
                      {titleEn}
                    </span>
                  ) : null}
                </div>
              </div>
              <div className={['ds-pill', isActive ? 'ds-pill--success' : ''].filter(Boolean).join(' ')}>
                <span className="ds-pill__dot" />
                <span>{isActive ? t('active') : t('inactive')}</span>
              </div>
            </div>

            <div className="ds-info-grid">
              <div className="ds-info">
                <span className="ds-info__label">{t('link')}</span>
                <span className="ds-info__value" dir="ltr">
                  {link}
                </span>
              </div>
              <div className="ds-info">
                <span className="ds-info__label">{t('plan')}</span>
                <span className="ds-info__value">{planLabel}</span>
              </div>
              <div className="ds-info">
                <span className="ds-info__label">{t('price')}</span>
                <span className="ds-info__value">{priceLabel(app.price, t('currency'))}</span>
              </div>
              {!isFree ? (
                <div className="ds-info">
                  <span className="ds-info__label">{t('price_before_discount')}</span>
                  <span className="ds-info__value">{priceLabel(app.price_before_discount, t('currency'))}</span>
                </div>
              ) : null}
              <div className="ds-info ds-info--full">
                <span className="ds-info__label">{t('short_description')}</span>
                <span className="ds-info__value">{shortDesc}</span>
              </div>
              {features.length > 0 ? (
                <div className="ds-info ds-info--full">
                  <span className="ds-info__label">{t('feature_title')}</span>
                  <div className="view-features">
                    {features.map((feature, index) => (
                      <div className="view-features__item" key={index}>
                        <span className="view-features__title">{feature.title}</span>
                        {feature.description ? (
                          <span className="view-features__desc">{feature.description}</span>
                        ) : null}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
              {description ? (
                <div className="ds-info ds-info--full">
                  <span className="ds-info__label">{t('description')}</span>
                  <div
                    className="ds-info__value view-html"
                    dangerouslySetInnerHTML={{ __html: description }}
                  />
                </div>
              ) : null}
              {content ? (
                <div className="ds-info ds-info--full">
                  <span className="ds-info__label">{t('content_ar')}</span>
                  <div
                    className="ds-info__value view-html"
                    dangerouslySetInnerHTML={{ __html: content }}
                  />
                </div>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </DsDialog>
  );
};
