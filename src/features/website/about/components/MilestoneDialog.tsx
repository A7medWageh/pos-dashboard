import React, { useEffect, useRef, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { CompanyMilestone } from '../types/about.types';

export interface MilestoneDialogProps {
  isOpen: boolean;
  onClose: () => void;
  milestone: CompanyMilestone | null;
  onSubmit: (dto: Omit<CompanyMilestone, 'id'>, image: File | null) => void;
  isLoading?: boolean;
}

interface MilestoneFormState {
  slug: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  year: string;
  order: number;
  isActive: boolean;
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const emptyForm = (): MilestoneFormState => ({
  slug: '',
  titleAr: '',
  titleEn: '',
  descriptionAr: '',
  descriptionEn: '',
  year: String(new Date().getFullYear()),
  order: 1,
  isActive: true,
});

const CloseIcon: React.FC = () => (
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

const UploadIcon: React.FC = () => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="m21 15-5-5L5 21" />
  </svg>
);

export const MilestoneDialog: React.FC<MilestoneDialogProps> = ({
  isOpen,
  onClose,
  milestone,
  onSubmit,
  isLoading = false,
}) => {
  const { lang } = useI18n();
  const toast = useToast();
  const isEditing = Boolean(milestone);

  const [form, setForm] = useState<MilestoneFormState>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const inputRef = useRef<HTMLInputElement>(null);

  const t = (key: string, fallback: string) => translateKey(lang, key) || fallback;

  useEffect(() => {
    if (!isOpen) return;
    setErrors({});
    setImageFile(null);
    setImageUrl('');
    if (inputRef.current) inputRef.current.value = '';
    setForm(
      milestone
        ? {
            slug: milestone.slug,
            titleAr: milestone.titleAr,
            titleEn: milestone.titleEn,
            descriptionAr: milestone.descriptionAr,
            descriptionEn: milestone.descriptionEn,
            year: milestone.year ? String(milestone.year) : String(new Date().getFullYear()),
            order: milestone.order ?? 1,
            isActive: milestone.showOnWebsite,
          }
        : emptyForm()
    );
  }, [isOpen, milestone]);

  const updateField = <K extends keyof MilestoneFormState>(key: K, value: MilestoneFormState[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const openPicker = () => inputRef.current?.click();

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_BYTES) {
      toast.error(t('image_allowed_size', 'حجم الصورة لا يتجاوز 5 ميجابايت'));
      return;
    }
    if (!file.type.startsWith('image/')) {
      toast.error(t('image_type_error', 'يرجى اختيار صورة صحيحة PNG, JPG'));
      return;
    }
    setImageFile(file);
    setImageUrl(URL.createObjectURL(file));
  };

  const removeImage = (event: React.MouseEvent) => {
    event.stopPropagation();
    setImageFile(null);
    setImageUrl('');
    if (inputRef.current) inputRef.current.value = '';
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const required = t('field_required', 'هذا الحقل مطلوب');
    const next: Record<string, string> = {};
    if (!form.slug.trim()) next.slug = required;
    if (!form.titleAr.trim()) next.titleAr = required;
    if (!form.titleEn.trim()) next.titleEn = required;
    if (!form.year.trim()) next.year = required;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onSubmit(
      {
        slug: form.slug.trim(),
        titleAr: form.titleAr.trim(),
        titleEn: form.titleEn.trim(),
        descriptionAr: form.descriptionAr.trim(),
        descriptionEn: form.descriptionEn.trim(),
        year: form.year,
        order: form.order,
        showOnWebsite: form.isActive,
      },
      imageFile
    );
  };

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={680}
      persistent
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">
          {isEditing ? t('edit_milestone', 'تعديل محطة') : t('add_milestone', 'إضافة محطة')}
        </h3>
        <button
          type="button"
          className="ds-dialog__close"
          aria-label={t('close', 'إغلاق')}
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>

      <form className="ds-dialog__form" onSubmit={submit} noValidate>
        <div className="ds-dialog__body">
          <div className="ds-field">
            <label className="ds-label">{t('image', 'الصورة')}</label>
            <div
              className={`ds-upload about-upload-zone${imageUrl ? ' has-image' : ''}`}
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
                accept="image/*"
                className="d-none"
                onChange={handleFile}
              />
              {imageUrl ? (
                <div className="about-upload-preview">
                  <img src={imageUrl} alt="preview" className="about-upload-thumb" />
                  <div className="about-upload-preview-info">
                    <span className="about-upload-change-text">
                      {t('click_to_change_image', 'اضغط لتغيير الصورة')}
                    </span>
                    <span className="about-upload-meta-text">PNG, JPG حتى 2MB</span>
                  </div>
                  <button
                    type="button"
                    className="about-upload-remove-btn"
                    aria-label={t('delete', 'حذف')}
                    onClick={removeImage}
                  >
                    <CloseIcon />
                  </button>
                </div>
              ) : (
                <div className="about-upload-placeholder">
                  <div className="ds-upload__icon">
                    <UploadIcon />
                  </div>
                  <p className="ds-upload__hint">
                    {t('upload_device_image_hint', 'اضغط لرفع صورة — PNG, JPG حتى 2MB')}
                  </p>
                </div>
              )}
            </div>
            {errors.image ? <span className="ds-error">{errors.image}</span> : null}
          </div>

          <div className="ds-field">
            <label className="ds-label">{t('slug', 'المعرف (Slug)')}</label>
            <input
              className="ds-control"
              value={form.slug}
              onChange={(event) => updateField('slug', event.target.value)}
              disabled={isEditing}
              placeholder={t('placeholder_slug', 'مثال: company-start')}
              dir="ltr"
            />
            {errors.slug ? <span className="ds-error">{errors.slug}</span> : null}
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('title_ar', 'العنوان (عربي)')}</label>
              <input
                className="ds-control"
                value={form.titleAr}
                onChange={(event) => updateField('titleAr', event.target.value)}
                placeholder={t('placeholder_title_ar', 'مثال: بداية الشركة')}
              />
              {errors.titleAr ? <span className="ds-error">{errors.titleAr}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('title_en', 'العنوان (إنجليزي)')}</label>
              <input
                className="ds-control"
                value={form.titleEn}
                onChange={(event) => updateField('titleEn', event.target.value)}
                placeholder={t('placeholder_title_en', 'e.g. Company Start')}
                dir="ltr"
              />
              {errors.titleEn ? <span className="ds-error">{errors.titleEn}</span> : null}
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('year', 'السنة')}</label>
              <input
                className="ds-control"
                value={form.year}
                onChange={(event) => updateField('year', event.target.value)}
                placeholder="2026"
              />
              {errors.year ? <span className="ds-error">{errors.year}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('area_order', 'الترتيب')}</label>
              <input
                type="number"
                min="1"
                className="ds-control"
                value={form.order}
                onChange={(event) => updateField('order', Number(event.target.value))}
              />
              {errors.order ? <span className="ds-error">{errors.order}</span> : null}
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('description_ar', 'الوصف (عربي)')}</label>
              <textarea
                rows={2}
                className="ds-control"
                value={form.descriptionAr}
                onChange={(event) => updateField('descriptionAr', event.target.value)}
                placeholder={t('placeholder_desc', 'مثال: وصف المحطة...')}
              />
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('description_en', 'الوصف (إنجليزي)')}</label>
              <textarea
                rows={2}
                className="ds-control"
                value={form.descriptionEn}
                onChange={(event) => updateField('descriptionEn', event.target.value)}
                placeholder={t('placeholder_desc', 'e.g. Milestone description...')}
                dir="ltr"
              />
            </div>
          </div>

          <div className="ds-toggle-row">
            <label htmlFor="ms-active-switch">{t('show_in_website', 'عرض في الويب سايت')}</label>
            <label className="about-switch">
              <input
                id="ms-active-switch"
                type="checkbox"
                checked={form.isActive}
                onChange={(event) => updateField('isActive', event.target.checked)}
              />
              <span className="about-switch__slider" />
            </label>
          </div>
        </div>

        <div className="ds-dialog__footer">
          <button type="button" className="ds-btn ds-btn--outline" disabled={isLoading} onClick={onClose}>
            {t('cancel', 'إلغاء')}
          </button>
          <button type="submit" className="ds-btn ds-btn--primary" disabled={isLoading}>
            {isLoading ? <span className="ds-spinner me-1" aria-hidden="true" /> : null}
            <span>{isEditing ? t('update', 'تحديث') : t('add', 'إضافة')}</span>
          </button>
        </div>
      </form>
    </DsDialog>
  );
};
