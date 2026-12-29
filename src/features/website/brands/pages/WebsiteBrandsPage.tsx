import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Edit2, Image, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Badge } from '@/components/ui/Badge';
import { SkeletonTable } from '@/components/feedback/Skeleton';
import { ErrorState } from '@/components/feedback/ErrorState';
import { EmptyState } from '@/components/feedback/EmptyState';
import { ConfirmDialog } from '@/components/feedback/ConfirmDialog';
import {
  useWebsiteBrands,
  useCreateWebsiteBrand,
  useUpdateWebsiteBrand,
  useDeleteWebsiteBrand,
} from '../hooks/useWebsiteBrands';
import { BRAND_TYPE_LABELS, WebsiteBrandFormValues, WebsiteBrandItem } from '../types/websiteBrand.types';
import { WebsiteBrandFormModal } from '../components/WebsiteBrandFormModal';
import { tr } from '@/i18n';
import '../brands.css';

const PER_PAGE = 10;

export const WebsiteBrandsPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [brandToEdit, setBrandToEdit] = useState<WebsiteBrandItem | null>(null);
  const [brandToDelete, setBrandToDelete] = useState<WebsiteBrandItem | null>(null);
  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');

  const { data, isLoading, error, refetch } = useWebsiteBrands(page, PER_PAGE, appliedSearch);
  const createMutation = useCreateWebsiteBrand();
  const updateMutation = useUpdateWebsiteBrand();
  const deleteMutation = useDeleteWebsiteBrand();

  const brands = data?.items ?? [];
  const total = data?.total ?? 0;
  const currentPage = data?.currentPage ?? page;
  const lastPage = data?.lastPage ?? 1;

  const handleOpenAdd = () => {
    setBrandToEdit(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (brand: WebsiteBrandItem) => {
    setBrandToEdit(brand);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (values: WebsiteBrandFormValues) => {
    if (brandToEdit) {
      await updateMutation.mutateAsync({ id: brandToEdit.id, values });
    } else {
      await createMutation.mutateAsync(values);
      setPage(1);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!brandToDelete) return;
    try {
      await deleteMutation.mutateAsync(brandToDelete.id);
      setBrandToDelete(null);
      if (brands.length === 1 && page > 1) setPage(page - 1);
    } catch {
      // Error toast is handled by the mutation hook.
    }
  };

  return (
    <section className="partners-page">
      <PageHeader
        breadcrumbs={[tr('الرئيسية'), tr('الموقع الإلكتروني'), tr('العلامات التجارية وشركاء النجاح')]}
        title={tr('العلامات التجارية وشركاء النجاح')}
        actionLabel={tr('إضافة شريك')}
        onAction={handleOpenAdd}
      />

      <div className="flex items-center gap-2 mb-3">
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          onKeyUp={(event) => {
            if (event.key === 'Enter') {
              setPage(1);
              setAppliedSearch(search.trim());
            }
          }}
          placeholder={tr('بحث')}
          aria-label={tr('بحث')}
          className="h-9 max-w-sm w-full rounded-lg border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card px-3 text-xs"
        />
        {search ? (
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setAppliedSearch('');
              setPage(1);
            }}
            className="h-9 px-3 rounded-lg border border-slate-200 dark:border-dark-border text-xs"
          >
            {tr('مسح البحث')}
          </button>
        ) : null}
      </div>

      {/* Table */}
      <div className="partners-table-wrapper">
      <div className="partners-table-card">
        {isLoading ? (
          <div className="p-4">
            <SkeletonTable rows={5} />
          </div>
        ) : error ? (
          <div className="p-8">
            <ErrorState
              title={tr('خطأ في تحميل الشركاء والعلامات التجارية')}
              message={tr('تعذر استرداد البيانات، يرجى المحاولة مرة أخرى.')}
              onRetry={() => refetch()}
            />
          </div>
        ) : brands.length === 0 ? (
          <div className="p-8">
            <EmptyState
              title={tr('لا توجد شركاء أو علامات تجارية حالياً')}
              description={tr('لم تتم إضافة أي عناصر بعد، اضغط على زر الإضافة للبدء.')}
              actionLabel={tr('إضافة شريك')}
              onAction={handleOpenAdd}
            />
          </div>
        ) : (
          <div className="v-table partners-data-table text-no-wrap rounded-0">
            <div className="v-table__wrapper">
            <table>
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 font-semibold">
                  <th className="py-3 px-4">{tr('الرقم التعريفي')}</th>
                  <th className="py-3 px-4">{tr('شعار الشريك / العلامة')}</th>
                  <th className="py-3 px-4">{tr('الاسم')}</th>
                  <th className="py-3 px-4">{tr('النوع')}</th>
                  <th className="py-3 px-4">{tr('الرابط')}</th>
                  <th className="py-3 px-4">{tr('الترتيب')}</th>
                  <th className="py-3 px-4">{tr('الحالة')}</th>
                  <th className="py-3 px-4">{tr('تاريخ الإضافة')}</th>
                  <th className="py-3 px-4 text-center">{tr('الإجراءات')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {brands.map((brand) => (
                  <tr
                    key={brand.id}
                    className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-3 px-4 font-mono">{brand.id}</td>
                    <td className="py-3 px-4">
                      {brand.logo ? (
                        <img
                          src={brand.logo}
                          alt={brand.nameAr}
                          loading="lazy"
                          className="w-10 h-10 rounded-lg object-contain border border-slate-200 dark:border-dark-border bg-white p-1"
                        />
                      ) : (
                        <span className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-dark-cardHover text-slate-400 flex items-center justify-center">
                          <Image className="w-4 h-4" />
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-slate-900 dark:text-dark-text truncate max-w-[200px]">
                        {brand.nameAr}
                      </p>
                      {brand.nameEn && (
                        <p
                          className="text-[11px] text-slate-400 dark:text-dark-muted truncate max-w-[200px]"
                          dir="ltr"
                        >
                          {brand.nameEn}
                        </p>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={brand.type === 'trademark' ? 'purple' : 'info'} size="sm">
                        {BRAND_TYPE_LABELS[brand.type]}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 max-w-[200px]">
                      {brand.url ? (
                        <a
                          href={brand.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-brand-600 dark:text-brand-300 hover:underline truncate block"
                          dir="ltr"
                        >
                          {brand.url}
                        </a>
                      ) : (
                        <span className="text-slate-400 dark:text-dark-muted">—</span>
                      )}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-700 dark:text-dark-text">
                      {brand.order}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={brand.isActive ? 'success' : 'neutral'} dot size="sm">
                        {brand.isActive ? tr('نشط') : tr('غير نشط')}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-500 dark:text-dark-muted">
                      {brand.createdAt || '—'}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(brand)}
                          className="p-1 rounded text-slate-400 hover:text-blue-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title={tr('تعديل')}
                          aria-label={`${tr('تعديل')} ${brand.nameAr}`}
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setBrandToDelete(brand)}
                          className="p-1 rounded text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title={tr('حذف')}
                          aria-label={`${tr('حذف')} ${brand.nameAr}`}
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
        {!isLoading && !error && brands.length > 0 && (
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-dark-muted">
            <span>
              عرض {brands.length} من أصل {total} عنصر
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
                صفحة {currentPage} من {lastPage}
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
      <WebsiteBrandFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setBrandToEdit(null);
        }}
        brandToEdit={brandToEdit}
        onSubmit={handleFormSubmit}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      <ConfirmDialog
        isOpen={Boolean(brandToDelete)}
        onClose={() => setBrandToDelete(null)}
        onConfirm={handleDeleteConfirm}
        title={tr('حذف العنصر')}
        itemName={brandToDelete?.nameAr}
        description={tr('سيتم حذف هذا العنصر نهائياً من الموقع الإلكتروني.')}
        isLoading={deleteMutation.isPending}
      />
    </section>
  );
};
