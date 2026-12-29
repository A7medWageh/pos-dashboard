import React from 'react';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { tr } from '@/i18n';
import { ReviewRating } from './ReviewRating';
import { WebsiteReviewItem } from '../types/websiteReview.types';

interface WebsiteReviewDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  review: WebsiteReviewItem | null;
}

export const WebsiteReviewDetailsModal: React.FC<WebsiteReviewDetailsModalProps> = ({
  isOpen,
  onClose,
  review,
}) => {
  if (!review) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={tr('تفاصيل رأي العميل')}
      size="md"
      footer={
        <Button type="button" variant="outline" onClick={onClose}>
          {tr('إغلاق')}
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          {review.avatar ? (
            <img
              src={review.avatar}
              alt={review.nameAr}
              className="w-14 h-14 rounded-full object-cover border border-slate-200 dark:border-dark-border"
            />
          ) : (
            <span className="w-14 h-14 rounded-full bg-brand-50 dark:bg-dark-cardHover text-brand-700 dark:text-brand-300 flex items-center justify-center text-lg font-bold">
              {review.nameAr.charAt(0) || '?'}
            </span>
          )}
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-slate-900 dark:text-dark-text">{review.nameAr}</h4>
            {review.nameEn && (
              <p className="text-[11px] text-slate-500 dark:text-dark-muted" dir="ltr">
                {review.nameEn}
              </p>
            )}
            <p className="text-[11px] text-slate-500 dark:text-dark-muted mt-0.5">
              {review.positionAr || '—'}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-dark-border">
          <ReviewRating rating={review.rating} />
          <Badge variant={review.isActive ? 'success' : 'neutral'} dot size="sm">
            {review.isActive ? tr('نشط') : tr('غير نشط')}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-lg bg-slate-50 dark:bg-dark-card px-3 py-2">
            <span className="block text-[11px] text-slate-500 dark:text-dark-muted">{tr('الترتيب')}</span>
            <span className="font-mono font-semibold text-slate-800 dark:text-dark-text">
              {review.order}
            </span>
          </div>
          <div className="rounded-lg bg-slate-50 dark:bg-dark-card px-3 py-2">
            <span className="block text-[11px] text-slate-500 dark:text-dark-muted">
              {tr('تاريخ الإضافة')}
            </span>
            <span className="font-mono font-semibold text-slate-800 dark:text-dark-text">
              {review.createdAt || '—'}
            </span>
          </div>
        </div>

        <div>
          <h5 className="text-xs font-bold text-slate-700 dark:text-dark-text mb-1.5">{tr('الرأي (عربي)')}</h5>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-dark-muted rounded-xl bg-slate-50 dark:bg-dark-card p-3">
            {review.commentAr || '—'}
          </p>
        </div>

        {review.commentEn && (
          <div>
            <h5 className="text-xs font-bold text-slate-700 dark:text-dark-text mb-1.5">
              {tr('الرأي (English)')}
            </h5>
            <p
              className="text-xs leading-relaxed text-slate-600 dark:text-dark-muted rounded-xl bg-slate-50 dark:bg-dark-card p-3"
              dir="ltr"
            >
              {review.commentEn}
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
};
