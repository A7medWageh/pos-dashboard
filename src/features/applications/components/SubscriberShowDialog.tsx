import React from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';
import { SubscribedCompany } from '../types/application.types';

export interface SubscriberShowDialogProps {
  isOpen: boolean;
  onClose: () => void;
  subscriber: SubscribedCompany | null;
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

const dateOnly = (value: string) => {
  if (!value) return '-';
  const trimmed = value.trim();
  if (trimmed.includes(' ')) return trimmed.split(' ')[0];
  if (trimmed.includes('T')) return trimmed.split('T')[0];
  return trimmed;
};

export const SubscriberShowDialog: React.FC<SubscriberShowDialogProps> = ({
  isOpen,
  onClose,
  subscriber,
}) => {
  const { lang } = useI18n();
  if (!subscriber) return null;

  const statusLabel = (() => {
    if (subscriber.status === 'active') return appT(lang, 'active');
    if (subscriber.status === 'expired') return appT(lang, 'expired');
    if (subscriber.status === 'un_active' || subscriber.status === 'inactive')
      return appT(lang, 'inactive');
    return subscriber.statusLabel || subscriber.status || '-';
  })();

  const periodLabel = (() => {
    const period = subscriber.period.toLowerCase().trim();
    if (period === 'year' || period === 'yearly' || period === 'annual') return appT(lang, 'yearUnit');
    if (period === 'month' || period === 'monthly') return appT(lang, 'monthUnit');
    if (period === 'day' || period === 'daily') return appT(lang, 'dayUnit');
    return subscriber.period;
  })();

  const remaining = subscriber.remainingDays;
  const remainingText = `${remaining ?? '-'} ${appT(lang, 'dayUnit')}`;

  return (
    <DsDialog isOpen={isOpen} onClose={onClose} maxWidth={460} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">{appT(lang, 'subscribersList')}</h3>
        <button type="button" className="ds-dialog__close" aria-label={appT(lang, 'close')} onClick={onClose}>
          <CloseIcon />
        </button>
      </div>

      <div className="ds-dialog__body">
        <div className="ds-panel sub-show">
          <div className="sub-show__top">
            <div className="sub-show__entity">
              <div className="sub-show__avatar">
                {subscriber.companyName.trim().charAt(0).toUpperCase() || '?'}
              </div>
              <div className="sub-show__info">
                <h4 className="sub-show__name">{subscriber.companyName || '-'}</h4>
                {subscriber.ownerName && subscriber.ownerName !== subscriber.companyName ? (
                  <p className="sub-show__owner">{subscriber.ownerName}</p>
                ) : null}
                <p className="sub-show__package">{subscriber.packageTitle || '-'}</p>
              </div>
            </div>
            <div
              className={`ds-pill${
                subscriber.status === 'active'
                  ? ' ds-pill--success'
                  : subscriber.status === 'expired'
                    ? ' ds-pill--destructive'
                    : ''
              }`}
            >
              <span className="ds-pill__dot" />
              <span>{statusLabel}</span>
            </div>
          </div>

          <div className="sub-show__metrics">
            <div className="sub-show__metric">
              <span className="sub-show__metric-label">{appT(lang, 'subscriptionStart')}</span>
              <span className="sub-show__metric-value">{dateOnly(subscriber.startDate)}</span>
            </div>
            <div className="sub-show__metric">
              <span className="sub-show__metric-label">{appT(lang, 'subscriptionEnd')}</span>
              <span className="sub-show__metric-value">{dateOnly(subscriber.endDate)}</span>
            </div>
            <div className="sub-show__metric">
              <span className="sub-show__metric-label">{appT(lang, 'daysRemaining')}</span>
              <span
                className={`sub-show__metric-value sub-show__metric-value--remaining${
                  (remaining ?? 99) <= 7 ? ' is-urgent' : ''
                }`}
              >
                {remainingText}
              </span>
            </div>
          </div>

          <div className="ds-info-grid sub-show__details">
            {subscriber.phone ? (
              <div className="ds-info">
                <span className="ds-info__label">{appT(lang, 'phone')}</span>
                <span className="ds-info__value">{subscriber.phone}</span>
              </div>
            ) : null}
            {subscriber.email ? (
              <div className="ds-info">
                <span className="ds-info__label">{appT(lang, 'email')}</span>
                <span className="ds-info__value sub-show__email">{subscriber.email}</span>
              </div>
            ) : null}
            {subscriber.price ? (
              <div className="ds-info">
                <span className="ds-info__label">{appT(lang, 'price')}</span>
                <span className="ds-info__value">
                  {subscriber.price} {appT(lang, 'sar')}{' '}
                  {subscriber.period ? <span className="ds-hint d-inline"> / {periodLabel}</span> : null}
                </span>
              </div>
            ) : null}
            <div className="ds-info">
              <span className="ds-info__label">{appT(lang, 'autoRenew')}</span>
              <span className="ds-info__value">
                {subscriber.isAutoRenew ? appT(lang, 'yes') : appT(lang, 'no')}
              </span>
            </div>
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
