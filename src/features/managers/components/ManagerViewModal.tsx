import React from 'react';
import { Modal } from '@/components/ui/Modal';
import { Manager } from '../types/manager.types';
import { Button } from '@/components/ui/Button';
import { tr } from '@/i18n';

export interface ManagerViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  manager: Manager | null;
}

export const ManagerViewModal: React.FC<ManagerViewModalProps> = ({
  isOpen,
  onClose,
  manager,
}) => {
  if (!manager) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={tr('تفاصيل المدير')}
      size="sm"
      footer={
        <div className="flex justify-end w-full">
          <Button variant="secondary" size="sm" onClick={onClose}>
            {tr('إغلاق')}
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* User Badge Info */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-dark-card flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-brand-600 text-white flex items-center justify-center font-bold text-lg shrink-0">
            {manager.avatarLetter}
          </div>
          <div className="text-right overflow-hidden">
            <h4 className="text-sm font-bold text-slate-900 dark:text-dark-text">
              {manager.fullName}
            </h4>
            <span className="text-xs text-slate-400 font-sans block" dir="ltr">
              @{manager.username}
            </span>
          </div>
        </div>

        {/* Email display */}
        <div className="text-right space-y-1">
          <label className="text-xs font-semibold text-slate-600 dark:text-dark-muted">
            {tr('البريد الإلكتروني')}
          </label>
          <div className="px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-dark-card text-xs text-slate-800 dark:text-dark-text font-sans" dir="ltr">
            {manager.email}
          </div>
        </div>

        {/* Phone display */}
        <div className="text-right space-y-1">
          <label className="text-xs font-semibold text-slate-600 dark:text-dark-muted">
            {tr('رقم الهاتف')}
          </label>
          <div className="px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-dark-card text-xs text-slate-800 dark:text-dark-text font-sans" dir="ltr">
            {manager.phone}
          </div>
        </div>
      </div>
    </Modal>
  );
};

