import React, { useEffect, useState } from 'react';
import { Plus, Search, ChevronRight, ChevronLeft } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/feedback/ErrorState';
import { ManagerTable } from '../components/ManagerTable';
import { ManagerViewModal } from '../components/ManagerViewModal';
import { ManagerFormModal } from '../components/ManagerFormModal';
import { ManagerDeleteModal } from '../components/ManagerDeleteModal';
import { useManagers } from '../hooks/useManagers';
import { Manager } from '../types/manager.types';
import { tr } from '@/i18n';

export const ManagersPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);

  // Debounce the search box and restart from the first page on a new query.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  const { data, isPending, isFetching, isError, refetch } = useManagers(debouncedSearch, page);

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [managerToEdit, setManagerToEdit] = useState<Manager | null>(null);
  const [managerToView, setManagerToView] = useState<Manager | null>(null);
  const [managerToDelete, setManagerToDelete] = useState<Manager | null>(null);

  const managers = data?.data ?? [];

  const meta = data?.meta;
  const total = meta?.total ?? 0;
  const limit = meta?.limit ?? 0;
  const totalPages = Math.max(1, meta?.totalPages ?? 1);
  const currentPage = Math.min(Math.max(1, meta?.page ?? page), totalPages);
  const rangeStart = total === 0 ? 0 : limit > 0 ? (currentPage - 1) * limit + 1 : 1;
  const rangeEnd = total === 0 ? 0 : limit > 0 ? Math.min(currentPage * limit, total) : total;

  const pageNumbers: number[] = [];
  if (totalPages > 0) {
    const windowStart = Math.max(1, Math.min(currentPage - 2, Math.max(1, totalPages - 4)));
    const windowEnd = Math.min(totalPages, windowStart + 4);
    for (let p = windowStart; p <= windowEnd; p += 1) pageNumbers.push(p);
  }

  return (
    <div className="space-y-6">
      {/* Page Title & Subtitle */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-dark-text tracking-tight">
          {tr('مدراء النظام')}
        </h2>
        <p className="text-xs text-slate-500 dark:text-dark-muted mt-0.5">
          {tr('إدارة حسابات المدراء وصلاحياتهم')}
        </p>
      </div>

      {/* Main Container Card */}
      <Card className="p-6 space-y-6">
        {/* Top Controls Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Action Button: Add Manager */}
          <Button
            variant="primary"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsAddModalOpen(true)}
          >
            {tr('إضافة مدير')}
          </Button>

          {/* Search Input & Count Badge */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="text-xs font-semibold text-slate-400 dark:text-dark-muted shrink-0 select-none">
              {total} {tr('مدير')}
            </span>
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={tr('بحث بالاسم أو اسم المستخدم أو البريد...')}
                className="w-full pr-9 pl-3.5 py-2 text-xs bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-xl text-slate-800 dark:text-dark-text placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-600 transition-colors"
              />
              <div className="absolute right-3 top-2.5 text-slate-400 pointer-events-none">
                <Search className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>

        {/* Managers Data Table */}
        {isError ? (
          <ErrorState
            title={tr('فشل تحميل المدراء')}
            message={tr('تعذر جلب قائمة المدراء من الخادم، يرجى إعادة المحاولة.')}
            onRetry={() => {
              refetch();
            }}
          />
        ) : (
          <ManagerTable
            managers={managers}
            isLoading={isPending}
            onView={(m) => setManagerToView(m)}
            onEdit={(m) => setManagerToEdit(m)}
            onDelete={(m) => setManagerToDelete(m)}
          />
        )}

        {/* Server-driven pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-dark-border text-xs text-slate-500 dark:text-dark-muted select-none">
          <span className="font-sans">
            {total > 0 ? `عرض ${rangeStart}-${rangeEnd} من أصل ${total}` : tr('لا توجد نتائج')}
          </span>
          <div className="flex items-center gap-1 font-sans">
            <button
              type="button"
              disabled={currentPage <= 1 || isFetching}
              onClick={() => setPage(Math.max(currentPage - 1, 1))}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-dark-border hover:bg-slate-50 disabled:opacity-40"
              aria-label={tr('الصفحة السابقة')}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            {pageNumbers.map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                disabled={isFetching}
                onClick={() => setPage(pageNumber)}
                className={`w-7 h-7 rounded-lg font-bold flex items-center justify-center ${
                  currentPage === pageNumber
                    ? 'bg-brand-600 text-white'
                    : 'hover:bg-slate-100 dark:hover:bg-dark-card'
                }`}
              >
                {pageNumber}
              </button>
            ))}
            <button
              type="button"
              disabled={currentPage >= totalPages || isFetching}
              onClick={() => setPage(Math.min(currentPage + 1, totalPages))}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-dark-border hover:bg-slate-50 disabled:opacity-40"
              aria-label={tr('الصفحة التالية')}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span className="px-2">
              صفحة {currentPage} من {totalPages}
            </span>
          </div>
        </div>
      </Card>

      {/* View Modal */}
      <ManagerViewModal
        isOpen={Boolean(managerToView)}
        onClose={() => setManagerToView(null)}
        manager={managerToView}
      />

      {/* Add / Edit Form Modal */}
      <ManagerFormModal
        isOpen={isAddModalOpen || Boolean(managerToEdit)}
        onClose={() => {
          setIsAddModalOpen(false);
          setManagerToEdit(null);
        }}
        managerToEdit={managerToEdit}
      />

      {/* Delete Confirmation Modal */}
      <ManagerDeleteModal
        isOpen={Boolean(managerToDelete)}
        onClose={() => setManagerToDelete(null)}
        manager={managerToDelete}
      />
    </div>
  );
};
