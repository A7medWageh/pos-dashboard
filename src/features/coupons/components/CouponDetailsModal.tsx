import React from 'react';
import { Modal } from '@/components/ui/Modal';
import { Coupon } from '../types/coupon.types';
import { tr } from '@/i18n';

const PERIOD_LABELS: Record<string, string> = {
  '1_month': tr('شهر'),
  month: tr('شهر'),
  '3_months': tr('3 أشهر'),
  '6_months': tr('6 أشهر'),
  '1_year': tr('سنة'),
  year: tr('سنة'),
};

const periodLabel = (period?: string): string => {
  if (!period) return '—';
  return PERIOD_LABELS[period] || period;
};

interface CouponDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  coupon: Coupon | null;
  /** Human readable label for the coupon `apply_to` value, when available. */
  applicableLabel?: string;
}

export const CouponDetailsModal: React.FC<CouponDetailsModalProps> = ({
  isOpen,
  onClose,
  coupon,
  applicableLabel,
}) => {
  if (!coupon) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={tr('تفاصيل كود الخصم')} size="md">
      <div className="space-y-4">
        {/* Top Header Card */}
        <div className="text-center py-5 px-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800 flex flex-col items-center justify-center">
          <div className="px-5 py-2 rounded-lg bg-blue-100/70 dark:bg-brand-primary/20 text-brand-primary dark:text-blue-300 font-mono font-bold text-lg tracking-wider mb-2 border border-blue-200/50 dark:border-brand-primary/30">
            {coupon.code}
          </div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">
            {coupon.titleAr}
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-normal">
            {coupon.titleEn}
          </p>
        </div>

        {/* 2x4 Data Grid */}
        <div className="grid grid-cols-2 gap-3">
          {/* Row 1 */}
          <div className="p-3 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-lg text-center">
            <span className="block text-xs text-slate-400 dark:text-slate-500 mb-1">
              {tr('قيمة الخصم')}
            </span>
            <span className="font-bold text-slate-900 dark:text-white text-sm">
              {coupon.discountValue}
            </span>
          </div>

          <div className="p-3 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-lg text-center">
            <span className="block text-xs text-slate-400 dark:text-slate-500 mb-1">
              {tr('نوع الخصم')}
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
              {coupon.discountType}
            </span>
          </div>

          {/* Row 2 */}
          <div className="p-3 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-lg text-center">
            <span className="block text-xs text-slate-400 dark:text-slate-500 mb-1">
              {tr('الحد الأقصى للمستخدمين')}
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
              {coupon.maxUsers} {tr('مستخدم')}
            </span>
          </div>

          <div className="p-3 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-lg text-center">
            <span className="block text-xs text-slate-400 dark:text-slate-500 mb-1">
              {tr('المستخدمون الحاليون')}
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
              {coupon.currentUsers} {tr('مستخدم')}
            </span>
          </div>

          {/* Row 3 */}
          <div className="p-3 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-lg text-center">
            <span className="block text-xs text-slate-400 dark:text-slate-500 mb-1">
              {tr('تطبيق الخصم على')}
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
              {applicableLabel || coupon.applicableTo || '—'}
            </span>
          </div>

          <div className="p-3 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-lg text-center">
            <span className="block text-xs text-slate-400 dark:text-slate-500 mb-1">
              {tr('المدة الزمنية')}
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm">
              {periodLabel(coupon.period)}
            </span>
          </div>

          {/* Row 4 */}
          <div className="p-3 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-lg text-center">
            <span className="block text-xs text-slate-400 dark:text-slate-500 mb-1">
              {tr('تاريخ البداية')}
            </span>
            <span className="font-mono text-xs text-slate-700 dark:text-slate-300">
              {coupon.startDate}
            </span>
          </div>

          <div className="p-3 bg-white dark:bg-dark-card border border-slate-100 dark:border-slate-800 rounded-lg text-center">
            <span className="block text-xs text-slate-400 dark:text-slate-500 mb-1">
              {tr('تاريخ النهاية')}
            </span>
            <span className="font-mono text-xs text-slate-700 dark:text-slate-300">
              {coupon.endDate}
            </span>
          </div>
        </div>
      </div>
    </Modal>
  );
};

