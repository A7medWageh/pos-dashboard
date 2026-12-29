import React from 'react';
import { Eye, Edit3, Trash2, Plus } from 'lucide-react';
import { Coupon } from '../types/coupon.types';
import { Badge } from '@/components/ui/Badge';
import { tr } from '@/i18n';

interface CouponsTableProps {
  coupons: Coupon[];
  onView: (coupon: Coupon) => void;
  onEdit: (coupon: Coupon) => void;
  onDelete: (coupon: Coupon) => void;
}

export const CouponsTable: React.FC<CouponsTableProps> = ({
  coupons,
  onView,
  onEdit,
  onDelete,
}) => {
  const getStatusBadge = (status: Coupon['status']) => {
    switch (status) {
      case 'نشط':
        return (
          <Badge variant="success" dot>
            {tr('نشط')}
          </Badge>
        );
      case 'منتهي':
        return (
          <Badge variant="danger" dot>
            {tr('منتهي')}
          </Badge>
        );
      case 'قادم':
        return (
          <Badge variant="warning" dot>
            {tr('قادم')}
          </Badge>
        );
      case 'غير نشط':
        return <Badge variant="neutral">{tr('غير نشط')}</Badge>;
      default:
        return <Badge variant="neutral">{status}</Badge>;
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-right border-collapse">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
            <th className="py-4 px-4 font-semibold w-12" />
            <th className="py-4 px-6 font-semibold">{tr('كود الخصم')}</th>
            <th className="py-4 px-6 font-semibold">{tr('العنوان')}</th>
            <th className="py-4 px-6 font-semibold">{tr('قيمة الخصم')}</th>
            <th className="py-4 px-6 font-semibold">{tr('نوع الخصم')}</th>
            <th className="py-4 px-6 font-semibold">{tr('تاريخ البداية')}</th>
            <th className="py-4 px-6 font-semibold">{tr('تاريخ النهاية')}</th>
            <th className="py-4 px-6 font-semibold text-center">{tr('الحالة')}</th>
            <th className="py-4 px-6 font-semibold text-center">{tr('الاجراءات')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
          {coupons.map((coupon) => (
            <tr
              key={coupon.id}
              className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
            >
              {/* plus — opens the details dialog (matches live) */}
              <td className="py-4 px-4 text-center">
                <button
                  type="button"
                  onClick={() => onView(coupon)}
                  className="inline-flex items-center justify-center w-6 h-6 rounded-md text-brand-primary dark:text-blue-300 hover:bg-blue-50 dark:hover:bg-brand-primary/10 transition-colors"
                  title={tr('عرض التفاصيل')}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </td>

              {/* كود الخصم */}
              <td className="py-4 px-6 whitespace-nowrap">
                <span className="inline-flex items-center px-3 py-1 rounded-md bg-blue-50 dark:bg-brand-primary/10 text-brand-primary dark:text-blue-300 font-mono font-semibold text-xs border border-blue-100 dark:border-brand-primary/20">
                  {coupon.code}
                </span>
              </td>

              {/* العنوان */}
              <td className="py-4 px-6">
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {coupon.titleAr || '-'}
                  </div>
                  {coupon.titleEn && (
                    <div className="text-xs text-slate-400 dark:text-slate-500 font-normal">
                      {coupon.titleEn}
                    </div>
                  )}
                </div>
              </td>

              {/* قيمة الخصم */}
              <td className="py-4 px-6 whitespace-nowrap font-bold text-slate-900 dark:text-white">
                {coupon.discountValue}
              </td>

              {/* نوع الخصم */}
              <td className="py-4 px-6 whitespace-nowrap text-slate-600 dark:text-slate-300">
                {coupon.discountType}
              </td>

              {/* تاريخ البداية */}
              <td className="py-4 px-6 whitespace-nowrap text-slate-600 dark:text-slate-300 font-mono text-xs">
                {coupon.startDate || '-'}
              </td>

              {/* تاريخ النهاية */}
              <td className="py-4 px-6 whitespace-nowrap text-slate-600 dark:text-slate-300 font-mono text-xs">
                {coupon.endDate || '-'}
              </td>

              {/* الحالة */}
              <td className="py-4 px-6 whitespace-nowrap text-center">
                {getStatusBadge(coupon.status)}
              </td>

              {/* الإجراءات */}
              <td className="py-4 px-6 whitespace-nowrap text-center">
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => onView(coupon)}
                    className="p-1 text-slate-400 hover:text-brand-primary dark:hover:text-blue-400 transition-colors"
                    title={tr('عرض التفاصيل')}
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onEdit(coupon)}
                    className="p-1 text-slate-400 hover:text-brand-primary dark:hover:text-blue-400 transition-colors"
                    title={tr('تعديل')}
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  {coupon.deletable && (
                    <button
                      onClick={() => onDelete(coupon)}
                      className="p-1 text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                      title={tr('حذف')}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
