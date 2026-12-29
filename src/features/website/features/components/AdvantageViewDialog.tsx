import React from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { tr } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { WebsiteFeature } from '../types/feature.types';
import { AdvantageIcon } from './AdvantageIcon';

export interface AdvantageViewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  advantage: WebsiteFeature | null;
}

const CLOSE_ICON = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AdvantageViewDialog: React.FC<AdvantageViewDialogProps> = ({
  isOpen,
  onClose,
  advantage,
}) => {
  const { lang } = useI18n();

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={336}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {advantage ? (
        <>
          <div className="ds-dialog__header">
            <h3 className="ds-dialog__title">{tr('تفاصيل الميزة')}</h3>
            <button
              type="button"
              className="ds-dialog__close"
              aria-label={tr('إغلاق')}
              onClick={onClose}
            >
              {CLOSE_ICON}
            </button>
          </div>

          <div className="ds-dialog__body">
            <div className="advantage-view__icon">
              <AdvantageIcon icon={advantage.icon} size={36} />
            </div>

            <div className="ds-info ds-panel">
              <span className="ds-info__label">{tr('العنوان بالعربي')}</span>
              <span className="ds-info__value">{advantage.titleAr || '-'}</span>
            </div>

            <div className="ds-info ds-panel">
              <span className="ds-info__label">{tr('العنوان بالإنجليزي')}</span>
              <span className="ds-info__value" dir="ltr">
                {advantage.titleEn || '-'}
              </span>
            </div>

            <div className="ds-info ds-panel">
              <span className="ds-info__label">{tr('الرابط')}</span>
              <span className="ds-info__value" dir="ltr">
                {advantage.slug || '-'}
              </span>
            </div>

            <div className="ds-info ds-panel">
              <span className="ds-info__label">{tr('الوصف')}</span>
              <span className="ds-info__value">{advantage.descriptionAr || '-'}</span>
            </div>

            {advantage.points.length > 0 ? (
              <div className="ds-info ds-panel">
                <span className="ds-info__label">{tr('النقاط')}</span>
                <ul className="ds-info__value advantage-view__points">
                  {advantage.points.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </DsDialog>
  );
};
