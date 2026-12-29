import React from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { WebsiteDeviceRow } from '../types/websiteDevice.types';

const FALLBACK_LOGO = '/newLogo.png';

export interface DeviceViewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  device: WebsiteDeviceRow | null;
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

type TextSource = { ar?: string; en?: string } | string | null | undefined;

const asLocalized = (value: TextSource, lang: 'ar' | 'en'): string => {
  if (!value) return '';
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (
      (trimmed.startsWith('{') && trimmed.endsWith('}')) ||
      (trimmed.startsWith('[') && trimmed.endsWith(']'))
    ) {
      try {
        const parsed = JSON.parse(trimmed) as { ar?: string; en?: string } | string;
        if (parsed && typeof parsed === 'object') {
          return lang === 'ar'
            ? parsed.ar || Object.values(parsed)[0] || ''
            : parsed.en || '';
        }
        return lang === 'ar' ? String(parsed ?? '') : '';
      } catch {
        return lang === 'ar' ? value : '';
      }
    }
    return lang === 'ar' ? value : '';
  }
  if (typeof value === 'object') {
    return lang === 'ar' ? value.ar || '' : value.en || '';
  }
  return lang === 'ar' ? String(value || '') : '';
};

const translationValue = (
  row: WebsiteDeviceRow,
  key: 'short_description' | 'description' | 'content'
): TextSource => {
  const translation = row.translation ?? {};
  return (translation[key] as TextSource) ?? (row[key] as TextSource);
};

const formatDate = (value?: string | null): string => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const DeviceViewDialog: React.FC<DeviceViewDialogProps> = ({
  isOpen,
  onClose,
  device,
}) => {
  const { lang } = useI18n();
  const t = (key: string) => translateKey(lang, key);

  const image = device?.device_image || device?.image || FALLBACK_LOGO;
  const titleAr =
    asLocalized(device?.translation?.title, 'ar') ||
    asLocalized(device?.translation?.label, 'ar') ||
    asLocalized(device?.title || device?.label, 'ar') ||
    '-';
  const titleEn =
    asLocalized(device?.translation?.title, 'en') ||
    asLocalized(device?.translation?.label, 'en') ||
    asLocalized(device?.title || device?.label, 'en') ||
    '';

  const slugSource = device?.slug;
  const slug =
    slugSource && typeof slugSource === 'object'
      ? ((slugSource as { label?: string; value?: string }).label ||
          (slugSource as { label?: string; value?: string }).value ||
          '')
      : slugSource
        ? String(slugSource)
        : '';

  const shortDescAr = asLocalized(translationValue(device ?? ({} as WebsiteDeviceRow), 'short_description'), 'ar');
  const shortDescEn = asLocalized(translationValue(device ?? ({} as WebsiteDeviceRow), 'short_description'), 'en');
  const descriptionAr = asLocalized(translationValue(device ?? ({} as WebsiteDeviceRow), 'description'), 'ar');
  const descriptionEn = asLocalized(translationValue(device ?? ({} as WebsiteDeviceRow), 'description'), 'en');
  const contentAr = asLocalized(translationValue(device ?? ({} as WebsiteDeviceRow), 'content'), 'ar');
  const contentEn = asLocalized(translationValue(device ?? ({} as WebsiteDeviceRow), 'content'), 'en');

  const isActive = Number(device?.is_active) === 1;
  const createdAt = formatDate(device?.created_at);

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={480}
      scrollStrategy="none"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {device ? (
        <>
          <div className="ds-dialog__header">
            <h3 className="ds-dialog__title">{t('device_details')}</h3>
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
            <div className="device-view-modal__bio-row">
              <div className="device-view-modal__bio-info">
                <img src={image} alt="device-img" className="device-view-modal__avatar" />
                <div className="device-view-modal__bio-texts">
                  <span className="device-view-modal__bio-title">{titleAr}</span>
                  {titleEn ? (
                    <span className="device-view-modal__bio-subtitle" dir="ltr">
                      {titleEn}
                    </span>
                  ) : null}
                </div>
              </div>
              <div
                className={`ds-pill ${isActive ? 'ds-pill--success' : 'ds-pill--destructive'}`}
              >
                <span className="ds-pill__dot" />
                <span>{isActive ? t('active') : t('inactive')}</span>
              </div>
            </div>

            {device.id ? (
              <div className="ds-info device-view-modal__card">
                <span className="ds-info__label">{t('identifier_code')}</span>
                <span className="ds-info__value" dir="ltr">
                  {' #'}
                  {device.id}
                </span>
              </div>
            ) : null}

            {slug ? (
              <div className="ds-info device-view-modal__card">
                <span className="ds-info__label">{t('link')}</span>
                <span className="ds-info__value" dir="ltr">
                  {slug.startsWith('/') ? slug : `/devices/${slug}`}
                </span>
              </div>
            ) : null}

            {shortDescAr || shortDescEn ? (
              <div className="ds-info device-view-modal__card">
                <span className="ds-info__label">{t('short_description')}</span>
                {shortDescAr && shortDescEn ? (
                  <div className="device-view-modal__bilingual-box">
                    <div className="device-view-modal__bilingual-item">
                      <span className="device-view-modal__sub-label">{t('arabic')}</span>
                      <span className="ds-info__value">{shortDescAr}</span>
                    </div>
                    <div className="device-view-modal__bilingual-item" dir="ltr">
                      <span className="device-view-modal__sub-label">English</span>
                      <span className="ds-info__value">{shortDescEn}</span>
                    </div>
                  </div>
                ) : (
                  <span className="ds-info__value">{shortDescAr || shortDescEn}</span>
                )}
              </div>
            ) : null}

            {descriptionAr ? (
              <div className="ds-info device-view-modal__card">
                <span className="ds-info__label">
                  {descriptionEn ? t('description_ar') : t('description')}
                </span>
                <div
                  className="ds-info__value device-view-modal__html-content"
                  dangerouslySetInnerHTML={{ __html: descriptionAr }}
                />
              </div>
            ) : null}

            {descriptionEn ? (
              <div className="ds-info device-view-modal__card" dir="ltr">
                <span className="ds-info__label">{t('description_en')}</span>
                <div
                  className="ds-info__value device-view-modal__html-content"
                  dangerouslySetInnerHTML={{ __html: descriptionEn }}
                />
              </div>
            ) : null}

            {contentAr || contentEn ? (
              <div className="ds-info device-view-modal__card">
                <span className="ds-info__label">{t('content')}</span>
                {contentAr && contentEn ? (
                  <div className="device-view-modal__bilingual-box">
                    <div className="device-view-modal__bilingual-item">
                      <span className="device-view-modal__sub-label">{t('arabic')}</span>
                      <span className="ds-info__value">{contentAr}</span>
                    </div>
                    <div className="device-view-modal__bilingual-item" dir="ltr">
                      <span className="device-view-modal__sub-label">English</span>
                      <span className="ds-info__value">{contentEn}</span>
                    </div>
                  </div>
                ) : (
                  <span className="ds-info__value">{contentAr || contentEn}</span>
                )}
              </div>
            ) : null}

            {createdAt ? (
              <div className="ds-info device-view-modal__card">
                <span className="ds-info__label">{t('created_at')}</span>
                <span className="ds-info__value" dir="ltr">
                  {createdAt}
                </span>
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </DsDialog>
  );
};
