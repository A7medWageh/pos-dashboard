import React, { useEffect, useRef, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { useI18n } from '@/i18n/useI18n';
import { useToast } from '@/components/feedback/Toast';
import { appT } from '../i18n';
import { useAddonDetail, useUpdateAddon } from '../hooks/useApplications';
import { AddonFormData, AddonItem } from '../types/application.types';
import { DsSelect } from './DsSelect';

export interface AddonEditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  addon: AddonItem | null;
}

interface AddonFormState {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  slug: string;
  yearlyPrice: string;
  isActive: boolean;
  logoUrl: string;
}

const EMPTY: AddonFormState = {
  titleAr: '',
  titleEn: '',
  descriptionAr: '',
  descriptionEn: '',
  slug: '',
  yearlyPrice: '',
  isActive: true,
  logoUrl: '',
};

const CloseIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const RemoveIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AddonEditDialog: React.FC<AddonEditDialogProps> = ({ isOpen, onClose, addon }) => {
  const { lang } = useI18n();
  const toast = useToast();
  const [form, setForm] = useState<AddonFormState>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: detail } = useAddonDetail(addon?.id ?? null, isOpen);
  const update = useUpdateAddon();

  useEffect(() => {
    if (!isOpen) return;
    setErrors({});
    setLogoFile(null);
    setPreviewUrl('');
    if (inputRef.current) inputRef.current.value = '';
    setForm(
      addon
        ? {
            titleAr: addon.titleAr,
            titleEn: addon.titleEn,
            descriptionAr: addon.descriptionAr,
            descriptionEn: addon.descriptionEn,
            slug: addon.slug,
            yearlyPrice: String(addon.yearlyPrice ?? ''),
            isActive: addon.isActive,
            logoUrl: addon.logoUrl,
          }
        : EMPTY
    );
  }, [isOpen, addon]);

  useEffect(() => {
    const row = detail?.data;
    if (!isOpen || !row) return;
    setForm((current) => ({
      titleAr: row.titleAr || current.titleAr,
      titleEn: row.titleEn || current.titleEn,
      descriptionAr: row.descriptionAr || current.descriptionAr,
      descriptionEn: row.descriptionEn || current.descriptionEn,
      slug: row.slug || current.slug,
      yearlyPrice: String(row.yearlyPrice ?? current.yearlyPrice),
      isActive: row.isActive,
      logoUrl: row.logoUrl || current.logoUrl,
    }));
  }, [detail?.data, isOpen]);

  const updateField = <K extends keyof AddonFormState>(key: K, value: AddonFormState[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const openPicker = () => inputRef.current?.click();

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error(appT(lang, 'fileTooLarge'));
      return;
    }
    setLogoFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const removeImage = (event: React.MouseEvent) => {
    event.stopPropagation();
    setLogoFile(null);
    setPreviewUrl('');
    updateField('logoUrl', '');
    if (inputRef.current) inputRef.current.value = '';
  };

  const validate = () => {
    const next: Record<string, string> = {};
    const required = appT(lang, 'fieldRequired');
    if (!form.titleAr.trim()) next.titleAr = required;
    if (!form.titleEn.trim()) next.titleEn = required;
    if (!form.descriptionAr.trim()) next.descriptionAr = required;
    if (!form.descriptionEn.trim()) next.descriptionEn = required;
    if (!form.yearlyPrice.trim()) next.yearlyPrice = required;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!addon?.id || !validate()) return;

    const payload: AddonFormData = {
      titleAr: form.titleAr,
      titleEn: form.titleEn,
      descriptionAr: form.descriptionAr,
      descriptionEn: form.descriptionEn,
      slug: form.slug,
      yearlyPrice: Number(form.yearlyPrice) || 0,
      isActive: form.isActive,
      logoUrl: form.logoUrl,
    };

    update.mutate({ id: addon.id, form: payload, logo: logoFile }, { onSuccess: onClose });
  };

  const imageSrc = previewUrl || form.logoUrl;

  return (
    <DsDialog isOpen={isOpen} onClose={onClose} maxWidth={560} persistent dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">{appT(lang, 'editAddon')}</h3>
        <button type="button" className="ds-dialog__close" aria-label={appT(lang, 'close')} onClick={onClose}>
          <CloseIcon />
        </button>
      </div>

      <form className="ds-dialog__form" onSubmit={submit} noValidate>
        <div className="ds-dialog__body">
          <div
            className={`ds-upload addon-dialog__upload${imageSrc ? ' addon-dialog__upload--filled' : ''}`}
            onClick={openPicker}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') openPicker();
            }}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/png, image/jpeg, image/jpg, image/webp"
              className="d-none"
              onChange={handleFile}
            />
            {imageSrc ? (
              <div className="addon-dialog__preview">
                <img src={imageSrc} alt="Logo" className="ds-media addon-dialog__thumb" />
                <div className="addon-dialog__preview-info">
                  <span className="ds-upload__title addon-dialog__change">
                    {appT(lang, 'clickToChangeImage')}
                  </span>
                  <span className="ds-upload__hint">PNG, JPG حتى 2MB</span>
                </div>
                <button
                  type="button"
                  className="addon-dialog__remove"
                  aria-label={appT(lang, 'delete')}
                  onClick={removeImage}
                >
                  <RemoveIcon />
                </button>
              </div>
            ) : (
              <div className="addon-dialog__placeholder">
                <span className="ds-upload__title">اضغط لرفع صورة</span>
                <span className="ds-upload__hint">PNG, JPG حتى 2MB</span>
              </div>
            )}
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label" htmlFor="addon-title-ar">
                {appT(lang, 'titleAr')}
              </label>
              <input
                id="addon-title-ar"
                className={`ds-control${errors.titleAr ? ' ds-control--error' : ''}`}
                value={form.titleAr}
                onChange={(event) => updateField('titleAr', event.target.value)}
                placeholder="ادخل العنوان بالعربي"
              />
              {errors.titleAr ? <p className="ds-error">{errors.titleAr}</p> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label" htmlFor="addon-title-en">
                {appT(lang, 'titleEn')}
              </label>
              <input
                id="addon-title-en"
                className={`ds-control${errors.titleEn ? ' ds-control--error' : ''}`}
                value={form.titleEn}
                onChange={(event) => updateField('titleEn', event.target.value)}
                placeholder="e.g. Advanced Reports"
                dir="ltr"
              />
              {errors.titleEn ? <p className="ds-error">{errors.titleEn}</p> : null}
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label" htmlFor="addon-desc-ar">
                {appT(lang, 'descriptionAr')}
              </label>
              <input
                id="addon-desc-ar"
                className={`ds-control${errors.descriptionAr ? ' ds-control--error' : ''}`}
                value={form.descriptionAr}
                onChange={(event) => updateField('descriptionAr', event.target.value)}
                placeholder="ادخل الوصف بالعربي"
              />
              {errors.descriptionAr ? <p className="ds-error">{errors.descriptionAr}</p> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label" htmlFor="addon-desc-en">
                {appT(lang, 'descriptionEn')}
              </label>
              <input
                id="addon-desc-en"
                className={`ds-control${errors.descriptionEn ? ' ds-control--error' : ''}`}
                value={form.descriptionEn}
                onChange={(event) => updateField('descriptionEn', event.target.value)}
                placeholder="e.g. Add-on detailed description"
                dir="ltr"
              />
              {errors.descriptionEn ? <p className="ds-error">{errors.descriptionEn}</p> : null}
            </div>
          </div>

          <div className="ds-field">
            <label className="ds-label" htmlFor="addon-slug">
              {appT(lang, 'link')}
            </label>
            <input
              id="addon-slug"
              className="ds-control"
              value={form.slug}
              onChange={(event) => updateField('slug', event.target.value)}
              placeholder="ادخل الرابط (اختياري)"
              dir="ltr"
            />
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label" htmlFor="addon-status">
                {appT(lang, 'status')}
              </label>
              <DsSelect
                id="addon-status"
                value={form.isActive ? '1' : '0'}
                onChange={(value) => updateField('isActive', value === '1')}
                options={[
                  { label: appT(lang, 'statusActive'), value: '1' },
                  { label: appT(lang, 'statusInactive'), value: '0' },
                ]}
              />
            </div>
            <div className="ds-field">
              <label className="ds-label" htmlFor="addon-price">
                {appT(lang, 'yearlyPriceSar')}
              </label>
              <input
                id="addon-price"
                type="number"
                min="0"
                className={`ds-control${errors.yearlyPrice ? ' ds-control--error' : ''}`}
                value={form.yearlyPrice}
                onChange={(event) => updateField('yearlyPrice', event.target.value)}
                placeholder="ادخل السعر"
              />
              {errors.yearlyPrice ? <p className="ds-error">{errors.yearlyPrice}</p> : null}
            </div>
          </div>
        </div>

        <div className="ds-dialog__footer">
          <button type="button" className="ds-btn ds-btn--outline" onClick={onClose} disabled={update.isPending}>
            {appT(lang, 'cancel')}
          </button>
          <button type="submit" className="ds-btn ds-btn--primary" disabled={update.isPending}>
            {update.isPending ? <span className="ds-spinner" aria-hidden="true" /> : null}
            <span>{appT(lang, 'save')}</span>
          </button>
        </div>
      </form>
    </DsDialog>
  );
};
