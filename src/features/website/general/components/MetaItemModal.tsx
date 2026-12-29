import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { CreateMetaItemDto } from '../types/general.types';
import { tr } from '@/i18n';

interface MetaItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (dto: CreateMetaItemDto) => Promise<void>;
  isLoading?: boolean;
}

export const MetaItemModal: React.FC<MetaItemModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading = false,
}) => {
  const [name, setName] = useState('');
  const [contentAr, setContentAr] = useState('');
  const [contentEn, setContentEn] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    await onSubmit({ name, contentAr, contentEn });
    setName('');
    setContentAr('');
    setContentEn('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={tr('إضافة عنصر ميتا')} size="sm">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* الاسم */}
        <Input
          label={tr('الاسم')}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={tr('مثال : description')}
          required
        />

        {/* المحتوى عربي */}
        <Input
          label={tr('المحتوى عربي')}
          value={contentAr}
          onChange={(e) => setContentAr(e.target.value)}
          placeholder={tr('ادخل المحتوى')}
        />

        {/* المحتوى انجليزي */}
        <Input
          label={tr('المحتوى انجليزي')}
          value={contentEn}
          onChange={(e) => setContentEn(e.target.value)}
          placeholder={tr('ادخل المحتوى')}
        />

        {/* Dashed info message */}
        <div className="py-2.5 px-3 border border-dashed border-slate-200 dark:border-slate-700 rounded-lg text-center text-xs text-slate-400 dark:text-slate-500">
          {tr('اضغط على "إضافة عنصر" لإضافة عبر ميتا')}
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <Button type="submit" variant="primary" isLoading={isLoading} className="flex-1 justify-center">
            {tr('حفظ')}
          </Button>
          <Button type="button" variant="outline" onClick={onClose} disabled={isLoading} className="flex-1 justify-center">
            {tr('إلغاء')}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

