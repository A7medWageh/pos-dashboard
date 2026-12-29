import React from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';
import { useAddonDetail } from '../hooks/useApplications';
import { AddonItem } from '../types/application.types';

export interface AddonViewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  addon: AddonItem | null;
}

const CloseIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ImagePlaceholder: React.FC = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="m21 15-5-5L5 21" />
  </svg>
);

export const AddonViewDialog: React.FC<AddonViewDialogProps> = ({ isOpen, onClose, addon }) => {
  const { lang } = useI18n();
  const { data, isFetching } = useAddonDetail(addon?.id ?? null, isOpen);
  const row = data?.data ?? addon;

  if (!addon) {
    return null;
  }

  const logoUrl = row?.logoUrl || addon.logoUrl;
  const createdAt = (row?.createdAt || addon.createdAt || '').split('T')[0];
  const isActive = row?.isActive ?? addon.isActive;

  return (
    <DsDialog isOpen={isOpen} onClose={onClose} maxWidth={560} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">{appT(lang, 'addonDetails')}</h3>
        <button type="button" className="ds-dialog__close" aria-label={appT(lang, 'close')} onClick={onClose}>
          <CloseIcon />
        </button>
      </div>

      {isFetching ? <div className="ds-progress" /> : null}

      <div className="ds-dialog__body">
        <div className="ds-media addon-view__image-box">
          {logoUrl ? (
            <img src={logoUrl} alt="" className="addon-view__image" />
          ) : (
            <ImagePlaceholder />
          )}
        </div>

        <div className="ds-info-grid">
          <div className="ds-info">
            <span className="ds-info__label">{appT(lang, 'titleAr')}</span>
            <span className="ds-info__value">{row?.titleAr || '-'}</span>
          </div>
          <div className="ds-info">
            <span className="ds-info__label">{appT(lang, 'titleEn')}</span>
            <span className="ds-info__value" dir="ltr">
              {row?.titleEn || '-'}
            </span>
          </div>
          <div className="ds-info">
            <span className="ds-info__label">{appT(lang, 'descriptionAr')}</span>
            <span className="ds-info__value addon-view__multiline">{row?.descriptionAr || '-'}</span>
          </div>
          <div className="ds-info">
            <span className="ds-info__label">{appT(lang, 'descriptionEn')}</span>
            <span className="ds-info__value addon-view__multiline" dir="ltr">
              {row?.descriptionEn || '-'}
            </span>
          </div>
          <div className="ds-info ds-info--full">
            <span className="ds-info__label">{appT(lang, 'slug')}</span>
            <span className="ds-info__value" dir="ltr">
              {row?.slug || '-'}
            </span>
          </div>
          <div className="ds-info">
            <span className="ds-info__label">{appT(lang, 'yearlyPrice')}</span>
            <span className="ds-info__value">
              {row?.yearlyPrice ?? 0} {appT(lang, 'sar')}
            </span>
          </div>
          <div className="ds-info">
            <span className="ds-info__label">{appT(lang, 'status')}</span>
            <span>
              <span className={`ds-pill${isActive ? ' ds-pill--success' : ''}`}>
                <span className="ds-pill__dot" />
                <span>{appT(lang, isActive ? 'statusActive' : 'statusInactive')}</span>
              </span>
            </span>
          </div>
          <div className="ds-info ds-info--full">
            <span className="ds-info__label">{appT(lang, 'createdAt')}</span>
            <span className="ds-info__value">{createdAt || '-'}</span>
          </div>
        </div>
      </div>

      <div className="ds-dialog__footer">
        <button type="button" className="ds-btn ds-btn--outline" onClick={onClose}>
          {appT(lang, 'close')}
        </button>
      </div>
    </DsDialog>
  );
};
