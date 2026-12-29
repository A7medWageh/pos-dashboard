import React from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { tr } from '@/i18n';

export interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  itemName?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isLoading?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = tr('تأكيد الحذف'),
  itemName,
  description = tr('لا يمكن التراجع عن هذا الإجراء'),
  confirmLabel = tr('حذف'),
  cancelLabel = tr('إلغاء'),
  isLoading = false,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <div className="flex items-center justify-between w-full">
          <Button
            variant="danger"
            onClick={onConfirm}
            isLoading={isLoading}
            leftIcon={<Trash2 className="w-4 h-4" />}
          >
            {confirmLabel}
          </Button>
          <Button variant="ghost" onClick={onClose} disabled={isLoading}>
            {cancelLabel}
          </Button>
        </div>
      }
    >
      <div className="flex flex-col items-center text-center py-2">
        <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 flex items-center justify-center text-red-600 dark:text-red-400 mb-4 shadow-xs">
          <AlertTriangle className="w-7 h-7" />
        </div>
        <p className="text-sm font-semibold text-slate-800 dark:text-dark-text mb-1">
          {itemName
            ? `${tr('هل أنت متأكد من حذف')} "${itemName}"؟`
            : tr('هل أنت متأكد من هذا الإجراء؟')}
        </p>
        <p className="text-xs text-slate-500 dark:text-dark-muted">
          {description}
        </p>
      </div>
    </Modal>
  );
};

