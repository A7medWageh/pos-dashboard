import React from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { WebsiteContactMessage } from '../types/websiteContact.types';
import { tr } from '@/i18n';

interface WebsiteContactDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  messageItem: WebsiteContactMessage | null;
  onConfirm: () => Promise<void>;
  isLoading?: boolean;
}

export const WebsiteContactDeleteModal: React.FC<WebsiteContactDeleteModalProps> = ({
  isOpen,
  onClose,
  messageItem,
  onConfirm,
  isLoading = false,
}) => {
  if (!messageItem) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={tr('تأكيد الحذف')} size="sm">
      <div className="text-center py-4 space-y-4">
        {/* Warning Icon */}
        <div className="w-14 h-14 rounded-full bg-red-50 dark:bg-red-950/40 border border-red-100 dark:border-red-900/50 flex items-center justify-center mx-auto text-red-500">
          <AlertTriangle className="w-6 h-6" />
        </div>

        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
            هل أنت متأكد من حذف "رسالة {messageItem.referenceId}"؟
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {tr('لا يمكن التراجع عن هذا الإجراء.')}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <Button
            type="button"
            variant="danger"
            onClick={onConfirm}
            isLoading={isLoading}
            className="flex-1 justify-center bg-red-600 hover:bg-red-700 text-white"
          >
            <Trash2 className="w-4 h-4 ml-1.5" />
            {tr('حذف')}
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
      </div>
    </Modal>
  );
};

