import React, { useEffect, useRef, useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Toggle } from '@/components/ui/Toggle';
import { tr } from '@/i18n';
import { WebsiteReviewFormValues, WebsiteReviewItem } from '../types/websiteReview.types';

interface WebsiteReviewFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  reviewToEdit?: WebsiteReviewItem | null;
  onSubmit: (values: WebsiteReviewFormValues) => Promise<void>;
  isLoading?: boolean;
}

type FormErrors = Partial<Record<'nameAr' | 'commentAr' | 'rating' | 'order', string>>;

const RATING_OPTIONS = [1, 2, 3, 4, 5].map((value) => ({
  value,
  label: `${value} ${value === 1 ? tr('نجمة') : tr('نجوم')}`,
}));

export const WebsiteReviewFormModal: React.FC<WebsiteReviewFormModalProps> = ({
  isOpen,
  onClose,
  reviewToEdit,
  onSubmit,
  isLoading = false,
}) => {
  const isEditing = Boolean(reviewToEdit);

  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [positionAr, setPositionAr] = useState('');
  const [positionEn, setPositionEn] = useState('');
  const [commentAr, setCommentAr] = useState('');
  const [commentEn, setCommentEn] = useState('');
  const [rating, setRating] = useState(5);
  const [order, setOrder] = useState(1);
  const [isActive, setIsActive] = useState(true);
  const [avatar, setAvatar] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (reviewToEdit) {
      setNameAr(reviewToEdit.nameAr);
      setNameEn(reviewToEdit.nameEn);
      setPositionAr(reviewToEdit.positionAr);
      setPositionEn(reviewToEdit.positionEn);
      setCommentAr(reviewToEdit.commentAr);
      setCommentEn(reviewToEdit.commentEn);
      setRating(reviewToEdit.rating || 5);
      setOrder(Number(reviewToEdit.order) || 0);
      setIsActive(reviewToEdit.isActive);
    } else {
      setNameAr('');
      setNameEn('');
      setPositionAr('');
      setPositionEn('');
      setCommentAr('');
      setCommentEn('');
      setRating(5);
      setOrder(1);
      setIsActive(true);
    }
    setAvatar(null);
    setErrors({});
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, [isOpen, reviewToEdit]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (nameAr.trim().length < 2) nextErrors.nameAr = tr('اسم العميل مطلوب (حرفان على الأقل)');
    if (commentAr.trim().length < 3) nextErrors.commentAr = tr('نص الرأي مطلوب (3 أحرف على الأقل)');
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      nextErrors.rating = tr('التقييم يجب أن يكون بين 1 و 5');
    }
    if (!Number.isInteger(order) || order < 0) {
      nextErrors.order = tr('الترتيب يجب أن يكون عدداً صحيحاً غير سالب');
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      await onSubmit({
        nameAr: nameAr.trim(),
        nameEn: nameEn.trim(),
        positionAr: positionAr.trim(),
        positionEn: positionEn.trim(),
        commentAr: commentAr.trim(),
        commentEn: commentEn.trim(),
        rating,
        order: String(order),
        isActive,
        avatar,
      });
      onClose();
    } catch {
      // Error toast is handled by the mutation hook.
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? tr('تعديل رأي عميل') : tr('إضافة رأي عميل جديد')}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label={tr('اسم العميل ( عربي )')}
            id="review-name-ar"
            value={nameAr}
            onChange={(event) => {
              setNameAr(event.target.value);
              setErrors((prev) => ({ ...prev, nameAr: undefined }));
            }}
            error={errors.nameAr}
            requiredIndicator
            placeholder={tr('مثال: أحمد محمد')}
          />
          <Input
            label={tr('اسم العميل ( English )')}
            id="review-name-en"
            value={nameEn}
            onChange={(event) => setNameEn(event.target.value)}
            placeholder="Example: Ahmed Mohamed"
          />
          <Input
            label={tr('المنصب ( عربي )')}
            id="review-position-ar"
            value={positionAr}
            onChange={(event) => setPositionAr(event.target.value)}
            placeholder={tr('مثال: مدير مبيعات')}
          />
          <Input
            label={tr('المنصب ( English )')}
            id="review-position-en"
            value={positionEn}
            onChange={(event) => setPositionEn(event.target.value)}
            placeholder="Example: Sales Manager"
          />
        </div>

        <div>
          <label
            htmlFor="review-comment-ar"
            className="block text-xs font-semibold text-slate-700 dark:text-dark-text mb-1.5 text-right"
          >
            {tr('نص الرأي ( عربي )')}
            <span className="text-red-500 mr-1">*</span>
          </label>
          <textarea
            id="review-comment-ar"
            rows={3}
            value={commentAr}
            onChange={(event) => {
              setCommentAr(event.target.value);
              setErrors((prev) => ({ ...prev, commentAr: undefined }));
            }}
            placeholder={tr('اكتب رأي العميل بالعربية')}
            className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card text-slate-900 dark:text-dark-text focus:outline-none focus:ring-1 focus:ring-brand-500 leading-relaxed"
          />
          {errors.commentAr && (
            <p className="mt-1 text-xs text-red-500 font-medium">{errors.commentAr}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="review-comment-en"
            className="block text-xs font-semibold text-slate-700 dark:text-dark-text mb-1.5 text-right"
          >
            {tr('نص الرأي ( English )')}
          </label>
          <textarea
            id="review-comment-en"
            rows={3}
            value={commentEn}
            onChange={(event) => setCommentEn(event.target.value)}
            placeholder="Write the testimonial in English"
            className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card text-slate-900 dark:text-dark-text focus:outline-none focus:ring-1 focus:ring-brand-500 leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label={tr('التقييم')}
            id="review-rating"
            value={rating}
            onChange={(event) => setRating(Number(event.target.value))}
            options={RATING_OPTIONS}
            error={errors.rating}
            requiredIndicator
          />
          <Input
            label={tr('الترتيب')}
            id="review-order"
            type="number"
            min={0}
            value={order}
            onChange={(event) => {
              setOrder(Number(event.target.value));
              setErrors((prev) => ({ ...prev, order: undefined }));
            }}
            error={errors.order}
          />
        </div>

        <div>
          <label
            htmlFor="review-avatar"
            className="block text-xs font-semibold text-slate-700 dark:text-dark-text mb-1.5 text-right"
          >
            {tr('الصورة الشخصية')}
          </label>
          <div className="flex items-center gap-3">
            {reviewToEdit?.avatar ? (
              <img
                src={reviewToEdit.avatar}
                alt={reviewToEdit.nameAr}
                className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-dark-border"
              />
            ) : (
              <span className="w-10 h-10 rounded-full bg-slate-100 dark:bg-dark-cardHover flex items-center justify-center text-slate-400 text-xs font-bold">
                {nameAr.charAt(0) || '?'}
              </span>
            )}
            <input
              id="review-avatar"
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(event) => setAvatar(event.target.files?.[0] ?? null)}
              className="block w-full text-xs text-slate-600 dark:text-slate-300 file:mr-0 file:ml-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100 cursor-pointer"
            />
          </div>
          {avatar && (
            <p className="mt-1 text-[11px] text-slate-500 dark:text-dark-muted">{avatar.name}</p>
          )}
        </div>

        <div className="flex items-center justify-between py-2 border-t border-slate-100 dark:border-dark-border">
          <div className="flex items-center gap-2">
            <Toggle checked={isActive} onChange={setIsActive} />
            <span className="text-xs font-medium text-slate-700 dark:text-dark-text">
              {tr('عرض علي الويبسايت')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-dark-border">
          <Button type="submit" variant="primary" isLoading={isLoading} className="flex-1 justify-center">
            {tr('حفظ')}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 justify-center"
          >
            {tr('إلغاء')}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
