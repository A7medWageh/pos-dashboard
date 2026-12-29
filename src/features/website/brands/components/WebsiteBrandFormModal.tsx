import React, { useEffect, useRef, useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Toggle } from '@/components/ui/Toggle';
import {
  BRAND_TYPE_LABELS,
  WebsiteBrandFormValues,
  WebsiteBrandItem,
} from '../types/websiteBrand.types';
import { tr } from '@/i18n';

interface WebsiteBrandFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  brandToEdit?: WebsiteBrandItem | null;
  onSubmit: (values: WebsiteBrandFormValues) => Promise<void>;
  isLoading?: boolean;
}

type FormErrors = Partial<Record<'nameAr' | 'url' | 'order', string>>;

const TYPE_OPTIONS = [
  { value: 'partner', label: BRAND_TYPE_LABELS.partner },
  { value: 'trademark', label: BRAND_TYPE_LABELS.trademark },
];

const isValidHttpUrl = (value: string): boolean => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export const WebsiteBrandFormModal: React.FC<WebsiteBrandFormModalProps> = ({
  isOpen,
  onClose,
  brandToEdit,
  onSubmit,
  isLoading = false,
}) => {
  const isEditing = Boolean(brandToEdit);

  const [nameAr, setNameAr] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [type, setType] = useState<WebsiteBrandFormValues['type']>('partner');
  const [url, setUrl] = useState('');
  const [order, setOrder] = useState(1);
  const [isActive, setIsActive] = useState(true);
  const [logo, setLogo] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (brandToEdit) {
      setNameAr(brandToEdit.nameAr);
      setNameEn(brandToEdit.nameEn);
      setType(brandToEdit.type);
      setUrl(brandToEdit.url);
      setOrder(brandToEdit.order);
      setIsActive(brandToEdit.isActive);
    } else {
      setNameAr('');
      setNameEn('');
      setType('partner');
      setUrl('');
      setOrder(1);
      setIsActive(true);
    }
    setLogo(null);
    setErrors({});
    if (fileInputRef.current) fileInputRef.current.value = '';
  }, [isOpen, brandToEdit]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    if (nameAr.trim().length < 2) nextErrors.nameAr = tr('الاسم مطلوب (حرفان على الأقل)');
    if (url.trim() && !isValidHttpUrl(url.trim())) {
      nextErrors.url = tr('يرجى إدخال رابط صحيح يبدأ بـ http:// أو https://');
    }
    if (!Number.isInteger(order) || order < 0) {
      nextErrors.order = tr('الترتيب يجب أن يكون عدداً صحيحاً غير سالب');
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      await onSubmit({
        nameAr: nameAr.trim(),
        nameEn: nameEn.trim(),
        type,
        url: url.trim(),
        order,
        isActive,
        logo,
      });
      onClose();
    } catch {
      // Error toast is handled by the mutation hook.
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? tr('تعديل شريك / علامة تجارية') : tr('إضافة شريك / علامة تجارية')}
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label={tr('الاسم ( عربي )')}
            id="brand-name-ar"
            value={nameAr}
            onChange={(event) => {
              setNameAr(event.target.value);
              setErrors((prev) => ({ ...prev, nameAr: undefined }));
            }}
            error={errors.nameAr}
            requiredIndicator
            placeholder={tr('اسم الشريك أو العلامة التجارية')}
          />
          <Input
            label={tr('الاسم ( English )')}
            id="brand-name-en"
            value={nameEn}
            onChange={(event) => setNameEn(event.target.value)}
            placeholder="Partner or brand name"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label={tr('النوع')}
            id="brand-type"
            value={type}
            onChange={(event) => setType(event.target.value as WebsiteBrandFormValues['type'])}
            options={TYPE_OPTIONS}
            requiredIndicator
          />
          <Input
            label={tr('الترتيب')}
            id="brand-order"
            type="number"
            min={0}
            value={order}
            onChange={(event) => {
              setOrder(Number(event.target.value));
              setErrors((prev) => ({ ...prev, order: undefined }));
            }}
            error={errors.order}
          />
        </div>

        <Input
          label={tr('الرابط')}
          id="brand-url"
          type="url"
          dir="ltr"
          value={url}
          onChange={(event) => {
            setUrl(event.target.value);
            setErrors((prev) => ({ ...prev, url: undefined }));
          }}
          error={errors.url}
          placeholder="https://example.com"
          helperText={tr('رابط اختياري لموقع الشريك أو العلامة التجارية.')}
        />

        <div>
          <label
            htmlFor="brand-logo"
            className="block text-xs font-semibold text-slate-700 dark:text-dark-text mb-1.5 text-right"
          >
            {tr('الشعار')}
          </label>
          <div className="flex items-center gap-3">
            {brandToEdit?.logo ? (
              <img
                src={brandToEdit.logo}
                alt={brandToEdit.nameAr}
                className="w-10 h-10 rounded-lg object-contain border border-slate-200 dark:border-dark-border bg-white"
              />
            ) : (
              <span className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-dark-cardHover flex items-center justify-center text-slate-400 text-xs font-bold">
                {nameAr.charAt(0) || '?'}
              </span>
            )}
            <input
              id="brand-logo"
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(event) => setLogo(event.target.files?.[0] ?? null)}
              className="block w-full text-xs text-slate-600 dark:text-slate-300 file:mr-0 file:ml-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100 cursor-pointer"
            />
          </div>
          {logo && <p className="mt-1 text-[11px] text-slate-500 dark:text-dark-muted">{logo.name}</p>}
        </div>

        <div className="flex items-center justify-between py-2 border-t border-slate-100 dark:border-dark-border">
          <div className="flex items-center gap-2">
            <Toggle checked={isActive} onChange={setIsActive} />
            <span className="text-xs font-medium text-slate-700 dark:text-dark-text">
              {tr('عرض علي الويبسايت')}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-dark-border">
          <Button type="submit" variant="primary" isLoading={isLoading} className="flex-1 justify-center">
            {tr('حفظ')}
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
      </form>
    </Modal>
  );
};
