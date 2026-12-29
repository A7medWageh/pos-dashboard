import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { tr } from '@/i18n';
import { formatNewsletterDate } from '../services/newsletterService';
import { NewsletterSubscriber } from '../types/newsletter.types';

interface NewsletterDetailsDialogProps {
  subscriber: NewsletterSubscriber | null;
  onClose: () => void;
}

const DialogEyeIcon: React.FC = () => (
  <svg
    aria-hidden="true"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 9a3 3 0 0 1 3 3a3 3 0 0 1-3 3a3 3 0 0 1-3-3a3 3 0 0 1 3-3m0-4.5c5 0 9.27 3.11 11 7.5c-1.73 4.39-6 7.5-11 7.5S2.73 16.39 1 12c1.73-4.39 6-7.5 11-7.5M3.18 12a9.821 9.821 0 0 0 17.64 0a9.821 9.821 0 0 0-17.64 0Z"
      fill="currentColor"
    />
  </svg>
);

export const NewsletterDetailsDialog: React.FC<NewsletterDetailsDialogProps> = ({
  subscriber,
  onClose,
}) => {
  useEffect(() => {
    if (!subscriber) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [subscriber, onClose]);

  if (!subscriber) return null;

  return (
    <div className="nl-dialog" role="presentation">
      <div className="nl-dialog__scrim" onClick={onClose} />
      <div
        className="nl-dialog__content"
        role="dialog"
        aria-modal="true"
        aria-label={tr('التفاصيل')}
      >
        <div className="nl-dialog__card">
          <div className="nl-dialog__title">{tr('التفاصيل')}</div>
          <div className="nl-dialog__text">
            <p className="nl-dialog__item">
              {tr('الرقم التعريفي')}: {subscriber.id}
            </p>
            <p className="nl-dialog__item">
              {tr('البريد الالكتروني')}: {subscriber.email}
            </p>
            <p className="nl-dialog__item">
              {tr('الحالة')}:{' '}
              <span className="nl-chip nl-chip--success">
                {subscriber.isActive ? tr('نشط') : tr('غير نشط')}
              </span>
            </p>
            <p className="nl-dialog__item">
              {tr('تم الانشاء  في')}: {formatNewsletterDate(subscriber.createdAt, 'short')}
            </p>
            <p className="nl-dialog__item nl-dialog__item--actions">
              {tr('الاجراءات')}:{' '}
              <Link
                className="nl-dialog__view"
                to={`/newsletter/view/${subscriber.id}`}
                aria-label={tr('عرض')}
              >
                <DialogEyeIcon />
              </Link>
            </p>
          </div>
          <div className="nl-dialog__actions">
            <button type="button" className="nl-dialog__close" onClick={onClose}>
              {tr('إغلاق')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
