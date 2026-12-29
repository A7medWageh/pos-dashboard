import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { ChevronLeft, ChevronRight, Eye, Edit2, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { SkeletonTable } from '@/components/feedback/Skeleton';
import { ErrorState } from '@/components/feedback/ErrorState';
import { EmptyState } from '@/components/feedback/EmptyState';
import { ConfirmDialog } from '@/components/feedback/ConfirmDialog';
import { tr } from '@/i18n';
import {
  useWebsiteReviews,
  useCreateWebsiteReview,
  useUpdateWebsiteReview,
  useDeleteWebsiteReview,
} from '../hooks/useWebsiteReviews';
import { WebsiteReviewFormValues, WebsiteReviewItem } from '../types/websiteReview.types';
import { WebsiteReviewFormModal } from '../components/WebsiteReviewFormModal';
import { WebsiteReviewDetailsModal } from '../components/WebsiteReviewDetailsModal';
import { ReviewRating } from '../components/ReviewRating';
import '../reviews.css';

const PER_PAGE = 10;

export const WebsiteReviewsPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [reviewToEdit, setReviewToEdit] = useState<WebsiteReviewItem | null>(null);
  const [selectedReview, setSelectedReview] = useState<WebsiteReviewItem | null>(null);
  const [reviewToDelete, setReviewToDelete] = useState<WebsiteReviewItem | null>(null);
  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const { data, isLoading, error, refetch } = useWebsiteReviews(page, PER_PAGE, appliedSearch);
  const createMutation = useCreateWebsiteReview();
  const updateMutation = useUpdateWebsiteReview();
  const deleteMutation = useDeleteWebsiteReview();

  const reviews = data?.items ?? [];
  const total = data?.total ?? 0;
  const currentPage = data?.currentPage ?? page;
  const lastPage = data?.lastPage ?? 1;

  const handleOpenAdd = () => {
    setReviewToEdit(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (review: WebsiteReviewItem) => {
    setReviewToEdit(review);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (values: WebsiteReviewFormValues) => {
    const { avatar, ...formValues } = values;
    const files = { avatar: avatar ?? null };
    if (reviewToEdit) {
      await updateMutation.mutateAsync({ id: reviewToEdit.id, values: formValues, files });
    } else {
      await createMutation.mutateAsync({ values: formValues, files });
      setPage(1);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!reviewToDelete) return;
    try {
      await deleteMutation.mutateAsync(reviewToDelete.id);
      setReviewToDelete(null);
      if (reviews.length === 1 && page > 1) setPage(page - 1);
    } catch {
      // Error toast is handled by the mutation hook.
    }
  };

  return (
    <section className="testimonials-page">
      <PageHeader
        breadcrumbs={[tr('الرئيسية'), tr('الموقع الإلكتروني'), tr('آراء العملاء') ]}
        title={tr('آراء العملاء')}
        actionLabel={tr('إضافة رأي')}
        onAction={handleOpenAdd}
      />

      <div className="testimonials-table-wrapper">
      <div className="testimonials-table-card">
      <div className="table-toolbar">
        <div className="table-toolbar__search">
          <div className="table-toolbar__search-box">
            <input
              type="search"
              className="table-toolbar__search-input"
              placeholder={tr('بحث')}
              aria-label={tr('بحث')}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyUp={(event) => {
                if (event.key === 'Enter') {
                  setPage(1);
                  setAppliedSearch(search.trim());
                }
              }}
            />
            {search ? (
              <button
                type="button"
                className="table-toolbar__clear-btn"
                aria-label={tr('مسح البحث')}
                onClick={() => {
                  setSearch('');
                  setAppliedSearch('');
                  setPage(1);
                }}
              >
                ×
              </button>
            ) : null}
          </div>
        </div>
        <div className="table-toolbar__count"><span>{total} {tr('رأي')}</span></div>
      </div>
      {/* Table */}
        {isLoading ? (
          <div className="p-4">
            <SkeletonTable rows={5} />
          </div>
        ) : error ? (
          <div className="p-8">
            <ErrorState
              title={tr('خطأ في تحميل آراء العملاء')}
              message={tr('تعذر استرداد آراء العملاء، يرجى المحاولة مرة أخرى.')}
              onRetry={() => refetch()}
            />
          </div>
        ) : reviews.length === 0 ? (
          <div className="p-8">
            <EmptyState
              title={tr('لا توجد آراء عملاء حالياً')}
              description={tr('لم تتم إضافة أي آراء بعد، اضغط على زر إضافة رأي عميل للبدء.')}
              actionLabel={tr('إضافة رأي')}
              onAction={handleOpenAdd}
            />
          </div>
        ) : (
          <div className="v-table testimonials-data-table text-no-wrap rounded-0">
            <div className="v-table__wrapper">
            <table>
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 font-semibold">
                  <th className="py-3 px-4">{tr('الرقم التعريفي')}</th>
                  <th className="py-3 px-4">{tr('صورة العميل')}</th>
                  <th className="py-3 px-4">{tr('الاسم')}</th>
                  <th className="py-3 px-4">{tr('التقييم')}</th>
                  <th className="py-3 px-4">{tr('الترتيب')}</th>
                  <th className="py-3 px-4">{tr('الحالة')}</th>
                  <th className="py-3 px-4">{tr('تاريخ الإضافة')}</th>
                  <th className="py-3 px-4 text-center">{tr('الإجراءات')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {reviews.map((review) => (
                  <tr
                    key={review.id}
                    className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-3 px-4 font-mono">{review.id}</td>
                    <td className="py-3 px-4">
                      {review.avatar ? (
                        <img
                          src={review.avatar}
                          alt={review.nameAr}
                          loading="lazy"
                          className="w-9 h-9 rounded-full object-cover border border-slate-200 dark:border-dark-border"
                        />
                      ) : (
                        <span className="w-9 h-9 rounded-full bg-brand-50 dark:bg-dark-cardHover text-brand-700 dark:text-brand-300 flex items-center justify-center text-xs font-bold">
                          {review.nameAr.charAt(0) || '?'}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-900 dark:text-dark-text truncate max-w-[180px]">
                        {review.nameAr}
                      </p>
                      {review.nameEn ? (
                        <p className="text-[11px] text-slate-400 dark:text-dark-muted" dir="ltr">
                          {review.nameEn}
                        </p>
                      ) : null}
                    </td>
                    <td className="py-3 px-4">
                      <ReviewRating rating={review.rating} showLabel={false} />
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-700 dark:text-dark-text">
                      {review.order}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={review.isActive ? 'success' : 'neutral'} dot size="sm">
                        {review.isActive ? tr('نشط') : tr('غير نشط')}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-500 dark:text-dark-muted">
                      {review.createdAt || '—'}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedReview(review);
                            setIsDetailsOpen(true);
                          }}
                          className="p-1 rounded text-slate-400 hover:text-brand-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title={tr('عرض التفاصيل')}
                          aria-label={`${tr('عرض تفاصيل')} ${review.nameAr}`}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(review)}
                          className="p-1 rounded text-slate-400 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title={tr('تعديل')}
                          aria-label={`${tr('تعديل')} ${review.nameAr}`}
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setReviewToDelete(review)}
                          className="p-1 rounded text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title={tr('حذف')}
                          aria-label={`${tr('حذف')} ${review.nameAr}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        )}

        {/* Pagination */}
        {!isLoading && !error && reviews.length > 0 && (
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-dark-muted">
            <span>
              {tr('عرض')} {reviews.length} {tr('من أصل')} {total} {tr('رأي')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage <= 1}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-dark-border hover:bg-slate-50 dark:hover:bg-dark-cardHover disabled:opacity-40"
                aria-label={tr('الصفحة السابقة')}
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <span className="font-semibold">
                {tr('صفحة')} {currentPage} {tr('من')} {lastPage}
              </span>
              <button
                type="button"
                onClick={() => setPage((prev) => Math.min(prev + 1, lastPage))}
                disabled={currentPage >= lastPage}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-dark-border hover:bg-slate-50 dark:hover:bg-dark-cardHover disabled:opacity-40"
                aria-label={tr('الصفحة التالية')}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
      </div>

      {/* Modals */}
      <WebsiteReviewFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setReviewToEdit(null);
        }}
        reviewToEdit={reviewToEdit}
        onSubmit={handleFormSubmit}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      <WebsiteReviewDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        review={selectedReview}
      />

      <ConfirmDialog
        isOpen={Boolean(reviewToDelete)}
        onClose={() => setReviewToDelete(null)}
        onConfirm={handleDeleteConfirm}
        title={tr('حذف رأي العميل')}
        itemName={reviewToDelete?.nameAr}
        description={tr('سيتم حذف هذا الرأي نهائياً من الموقع الإلكتروني.')}
        isLoading={deleteMutation.isPending}
      />
    </section>
  );
};
