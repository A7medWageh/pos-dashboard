import React from 'react';
import { Trash2, Edit2, Eye } from 'lucide-react';
import { Manager } from '../types/manager.types';
import { SkeletonTable } from '@/components/feedback/Skeleton';
import { EmptyState } from '@/components/feedback/EmptyState';
import { tr } from '@/i18n';

export interface ManagerTableProps {
  managers?: Manager[];
  isLoading: boolean;
  onView: (manager: Manager) => void;
  onEdit: (manager: Manager) => void;
  onDelete: (manager: Manager) => void;
}

export const ManagerTable: React.FC<ManagerTableProps> = ({
  managers = [],
  isLoading,
  onView,
  onEdit,
  onDelete,
}) => {
  if (isLoading) {
    return <SkeletonTable rows={5} />;
  }

  if (managers.length === 0) {
    return (
      <EmptyState
        title={tr('لا يوجد مدراء مطابقين للبحث')}
        description={tr('جرب البحث بكلمات أخرى أو قم بإضافة مدير جديد.')}
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-right text-xs">
        <thead>
          <tr className="border-b border-slate-100 dark:border-dark-border/60 text-slate-400 dark:text-dark-muted">
            <th className="pb-3 pr-4 font-medium">{tr('الكود التعريفي')}</th>
            <th className="pb-3 font-medium">{tr('اسم المستخدم')}</th>
            <th className="pb-3 font-medium">{tr('الاسم الكامل')}</th>
            <th className="pb-3 font-medium">{tr('البريد الالكتروني')}</th>
            <th className="pb-3 font-medium">{tr('رقم الهاتف')}</th>
            <th className="pb-3 pl-4 font-medium text-center">{tr('الاجراءات')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-dark-border/40">
          {managers.map((m) => (
            <tr
              key={m.id}
              className="hover:bg-slate-50/60 dark:hover:bg-dark-cardHover/30 transition-colors"
            >
              <td className="py-3.5 pr-4 font-semibold text-slate-800 dark:text-dark-text font-sans">
                {m.id}
              </td>
              <td className="py-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-brand-500/10 text-brand-600 dark:bg-brand-950/40 dark:text-sky-400 flex items-center justify-center font-bold text-xs shrink-0">
                    {m.avatarLetter}
                  </div>
                  <span className="font-semibold text-slate-800 dark:text-dark-text font-sans" dir="ltr">
                    {m.username}
                  </span>
                </div>
              </td>
              <td className="py-3.5 font-medium text-slate-700 dark:text-dark-text">
                {m.fullName}
              </td>
              <td className="py-3.5 text-slate-500 dark:text-dark-muted font-sans" dir="ltr">
                {m.email}
              </td>
              <td className="py-3.5 text-slate-500 dark:text-dark-muted font-sans" dir="ltr">
                {m.phone}
              </td>
              <td className="py-3.5 pl-4 text-center">
                <div className="flex items-center justify-center gap-2 text-slate-400">
                  <button
                    type="button"
                    onClick={() => onDelete(m)}
                    className="p-1.5 rounded-lg hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400 transition-colors"
                    title={tr('حذف')}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEdit(m)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-dark-cardHover dark:hover:text-dark-text transition-colors"
                    title={tr('تعديل')}
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onView(m)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-dark-cardHover dark:hover:text-dark-text transition-colors"
                    title={tr('عرض التفاصيل')}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

