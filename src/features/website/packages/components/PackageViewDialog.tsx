import React, { useEffect, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { websitePackageService } from '../services/websitePackageService';
import { LocalizedText, WebsitePackageRow } from '../types/websitePackage.types';

export interface PackageViewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  packageData: WebsitePackageRow | null;
}

const asRowText = (value: LocalizedText, lang: 'ar' | 'en'): string => {
  if (!value) return '';
  if (typeof value === 'string') return lang === 'ar' ? value : '';
  return value[lang] ?? '';
};

const itemTitle = (item: NonNullable<WebsitePackageRow['package_items']>[number], lang: 'ar' | 'en'): string => {
  const source = item.translation?.title || item.title;
  if (!source) return '';
  if (typeof source === 'string') return source;
  return source[lang] || source.ar || source.en || '';
};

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

const FeatureCheckIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M2.5 6.2L4.8 8.5L9.5 3.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PackageViewDialog: React.FC<PackageViewDialogProps> = ({
  isOpen,
  onClose,
  packageData,
}) => {
  const { lang } = useI18n();
  const t = (key: string) => translateKey(lang, key);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const [data, setData] = useState<WebsitePackageRow | null>(packageData);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setData(null);
      return;
    }
    setData(packageData);
    if (!packageData?.id) return;
    let cancelled = false;
    setLoading(true);
    websitePackageService
      .getPackage(packageData.id)
      .then((details) => {
        if (!cancelled && details) setData(details);
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, packageData]);

  const titleAr = asRowText(data?.translation?.title ?? data?.title, 'ar');
  const titleEn = asRowText(data?.translation?.title ?? data?.title, 'en');
  const price = data?.price ?? data?.price_before_discount ?? 0;
  const period = data?.period ? t(data.period) : '';
  const priceLine = period ? `${price} ${t('SAR')} / ${period}` : `${price} ${t('SAR')}`;
  const features = (data?.package_items ?? data?.items ?? [])
    .map((item) => itemTitle(item, lang))
    .filter((text) => Boolean(text.trim()));

  return (
    <DsDialog isOpen={isOpen} onClose={onClose} maxWidth={448} scrollStrategy="none" dir={dir}>
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">{t('package_details')}</h3>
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
        {loading && !data ? (
          <div className="d-flex justify-center pa-6">
            <span className="ds-spinner pkg-view__spinner" />
          </div>
        ) : data ? (
          <>
            <div className="ds-panel pkg-view__summary">
              <h4 className="pkg-view__title">{titleAr || '—'}</h4>
              {titleEn ? (
                <span className="pkg-view__subtitle" dir="ltr">
                  {titleEn}
                </span>
              ) : null}
              <div className="pkg-view__price">{priceLine}</div>
            </div>

            <div className="pkg-view__features">
              {features.map((feature, index) => (
                <div className="pkg-view__feature" key={index}>
                  <div className="pkg-view__feature-icon">
                    <FeatureCheckIcon />
                  </div>
                  <span className="pkg-view__feature-text">{feature}</span>
                </div>
              ))}
              {features.length === 0 ? (
                <div className="ds-hint text-center py-4">
                  {lang === 'ar'
                    ? 'لا توجد عناصر مضافة لهذه الباقة'
                    : 'No features available'}
                </div>
              ) : null}
            </div>
          </>
        ) : null}
      </div>
    </DsDialog>
  );
};
