import React from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Coupon } from '../types/coupon.types';
import { tr } from '@/i18n';

interface CouponDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  coupon: Coupon | null;
  onConfirm: (id: string) => Promise<void>;
  isLoading?: boolean;
}

export const CouponDeleteModal: React.FC<CouponDeleteModalProps> = ({
  isOpen,
  onClose,
  coupon,
  onConfirm,
  isLoading = false,
}) => {
  if (!coupon) return null;

  const handleConfirm = async () => {
    await onConfirm(coupon.id);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={tr('تأكيد الحذف')} size="sm">
      <div className="flex flex-col items-center text-center space-y-4 py-2">
        {/* Warning Icon in Soft Red Circle */}
        <div className="w-14 h-14 rounded-full bg-red-50 dark:bg-red-950/40 text-red-500 flex items-center justify-center">
          <AlertTriangle className="w-7 h-7" />
        </div>

        {/* Message */}
        <div>
          <h4 className="text-base font-bold text-slate-900 dark:text-white">
            هل أنت متأكد من حذف "{coupon.code}"؟
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {tr('لا يمكن التراجع عن هذا الإجراء.')}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 w-full pt-4 border-t border-slate-100 dark:border-slate-800">
          <Button
            variant="danger"
            onClick={handleConfirm}
            isLoading={isLoading}
            className="flex-1 justify-center"
          >
            <Trash2 className="w-4 h-4 ml-1.5" />
            {tr('حذف')}
          </Button>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 justify-center"
          >
            {tr('إلغاء')}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

