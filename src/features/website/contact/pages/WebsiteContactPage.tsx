import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { SkeletonTable } from '@/components/feedback/Skeleton';
import { ErrorState } from '@/components/feedback/ErrorState';
import { EmptyState } from '@/components/feedback/EmptyState';
import { useToast } from '@/components/feedback/Toast';
import { tr } from '@/i18n';

import {
  useWebsiteContactMessages,
  useDeleteWebsiteContactMessage,
} from '../hooks/useWebsiteContact';
import { WebsiteContactMessage } from '../types/websiteContact.types';
import { WebsiteContactDeleteModal } from '../components/WebsiteContactDeleteModal';

export const WebsiteContactPage: React.FC = () => {
  const toast = useToast();

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState<WebsiteContactMessage | null>(null);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const { data, isLoading, error, refetch } = useWebsiteContactMessages(page, appliedSearch);
  const messages = data?.data ?? [];
  const meta = data?.meta;
  const deleteMutation = useDeleteWebsiteContactMessage();

  const handleOpenDelete = (msg: WebsiteContactMessage) => {
    setSelectedMessage(msg);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedMessage) return;
    try {
      await deleteMutation.mutateAsync(selectedMessage.id);
      toast.success(tr('تم حذف الرسالة بنجاح'));
      setIsDeleteOpen(false);
    } catch {
      toast.error(tr('حدث خطأ أثناء حذف الرسالة'));
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Breadcrumbs */}
      <div>
        <nav className="text-xs text-slate-400 dark:text-slate-500 mb-1 flex items-center gap-1.5">
          <span>{tr('الرئيسية')}</span>
          <span>›</span>
          <span>{tr('الموقع الإلكتروني')}</span>
          <span>›</span>
          <span className="text-slate-700 dark:text-slate-300 font-medium">{tr('تواصل معنا')}</span>
        </nav>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">{tr('تواصل معنا')}</h1>
      </div>

      {/* Main Table */}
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
          placeholder={tr('بحث بالاسم، رقم الهاتف، أو البريد...')}
          aria-label={tr('بحث بالاسم، رقم الهاتف، أو البريد...')}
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
      <div className="bg-white dark:bg-dark-card rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        {isLoading ? (
          <div className="p-4">
            <SkeletonTable rows={5} />
          </div>
        ) : error ? (
          <div className="p-8">
            <ErrorState
              title={tr('خطأ في تحميل الرسائل')}
              message={tr('تعذر استرداد رسائل التواصل، يرجى المحاولة مرة أخرى.')}
              onRetry={() => refetch()}
            />
          </div>
        ) : !messages || messages.length === 0 ? (
          <div className="p-8">
            <EmptyState
              title={tr('لا توجد رسائل حالياً')}
              description={tr('لم يتم استلام أي رسائل عبر نموذج تواصل معنا بعد.')}
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/75 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 font-semibold">
                  <th className="py-3 px-4">{tr('الرقم التعريفي')}</th>
                  <th className="py-3 px-4">{tr('الاسم')}</th>
                  <th className="py-3 px-4">{tr('رقم الهاتف')}</th>
                  <th className="py-3 px-4">{tr('البريد الإلكتروني')}</th>
                  <th className="py-3 px-4">{tr('تم الإنشاء في')}</th>
                  <th className="py-3 px-4">{tr('الرسالة')}</th>
                  <th className="py-3 px-4 text-center">{tr('الإجراء')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {messages.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    {/* الرقم التعريفي */}
                    <td className="py-3 px-4 font-mono font-medium text-slate-500 dark:text-slate-400">
                      {item.referenceId}
                    </td>

                    {/* الاسم + الحرف الأول */}
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-blue-50 dark:bg-brand-primary/20 text-brand-primary dark:text-blue-300 font-bold text-xs flex items-center justify-center shrink-0">
                          {item.name.charAt(0)}
                        </div>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {item.name}
                        </span>
                      </div>
                    </td>

                    {/* رقم الهاتف */}
                    <td className="py-3 px-4 font-mono text-slate-600 dark:text-slate-300" dir="ltr">
                      {item.phone}
                    </td>

                    {/* البريد الإلكتروني */}
                    <td className="py-3 px-4 font-mono text-slate-600 dark:text-slate-300" dir="ltr">
                      {item.email}
                    </td>

                    {/* تم الإنشاء في */}
                    <td className="py-3 px-4 font-mono text-slate-500 dark:text-slate-400">
                      {item.createdAt}
                    </td>

                    {/* الرسالة */}
                    <td
                      className="py-3 px-4 text-slate-600 dark:text-slate-300 max-w-sm truncate"
                      title={item.message}
                    >
                      {item.message}
                    </td>

                    {/* الإجراء */}
                    <td className="py-3 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => handleOpenDelete(item)}
                        className="p-1 rounded text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                        title={tr('حذف الرسالة')}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!isLoading && !error && meta && meta.totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
            <span>
              صفحة {meta.page} من {meta.totalPages} — إجمالي {meta.total}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={meta.page <= 1}
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {tr('السابق')}
              </button>
              <button
                type="button"
                disabled={meta.page >= meta.totalPages}
                onClick={() => setPage((p) => Math.min(p + 1, meta.totalPages))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {tr('التالي')}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <WebsiteContactDeleteModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        messageItem={selectedMessage}
        onConfirm={handleDeleteConfirm}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
};

