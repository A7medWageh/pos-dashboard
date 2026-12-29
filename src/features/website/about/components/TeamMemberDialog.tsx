import React, { useEffect, useRef, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { TeamMember } from '../types/about.types';

export interface TeamMemberDialogProps {
  isOpen: boolean;
  onClose: () => void;
  member: TeamMember | null;
  onSubmit: (dto: Omit<TeamMember, 'id'>, image: File | null) => void;
  isLoading?: boolean;
}

interface TeamFormState {
  slug: string;
  nameAr: string;
  nameEn: string;
  positionAr: string;
  positionEn: string;
  bioAr: string;
  bioEn: string;
  linkedinUrl: string;
  facebookUrl: string;
  twitterUrl: string;
  instagramUrl: string;
  order: number;
  isActive: boolean;
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const emptyForm = (): TeamFormState => ({
  slug: '',
  nameAr: '',
  nameEn: '',
  positionAr: '',
  positionEn: '',
  bioAr: '',
  bioEn: '',
  linkedinUrl: '',
  facebookUrl: '',
  twitterUrl: '',
  instagramUrl: '',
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

export const TeamMemberDialog: React.FC<TeamMemberDialogProps> = ({
  isOpen,
  onClose,
  member,
  onSubmit,
  isLoading = false,
}) => {
  const { lang } = useI18n();
  const toast = useToast();
  const isEditing = Boolean(member);

  const [form, setForm] = useState<TeamFormState>(emptyForm);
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
      member
        ? {
            slug: member.slug,
            nameAr: member.titleAr,
            nameEn: member.titleEn,
            positionAr: member.roleAr,
            positionEn: member.roleEn,
            bioAr: member.bioAr,
            bioEn: member.bioEn,
            linkedinUrl: member.linkedinUrl ?? '',
            facebookUrl: member.facebookUrl ?? '',
            twitterUrl: member.twitterUrl ?? '',
            instagramUrl: member.instagramUrl ?? '',
            order: member.order ?? 1,
            isActive: member.showOnWebsite,
          }
        : emptyForm()
    );
  }, [isOpen, member]);

  const updateField = <K extends keyof TeamFormState>(key: K, value: TeamFormState[K]) =>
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
    if (!form.nameAr.trim()) next.nameAr = required;
    if (!form.nameEn.trim()) next.nameEn = required;
    if (!form.positionAr.trim()) next.positionAr = required;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onSubmit(
      {
        slug: form.slug.trim(),
        titleAr: form.nameAr.trim(),
        titleEn: form.nameEn.trim(),
        roleAr: form.positionAr.trim(),
        roleEn: form.positionEn.trim(),
        bioAr: form.bioAr.trim(),
        bioEn: form.bioEn.trim(),
        linkedinUrl: form.linkedinUrl.trim(),
        facebookUrl: form.facebookUrl.trim(),
        twitterUrl: form.twitterUrl.trim(),
        instagramUrl: form.instagramUrl.trim(),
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
      maxWidth={740}
      persistent
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">
          {isEditing ? t('edit_team_member', 'تعديل عضو الفريق') : t('add_team_member', 'إضافة عضو فريق')}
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
            <label className="ds-label">{t('team_member_photo', 'الصورة')}</label>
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
              <label className="ds-label">{t('title_ar', 'الاسم (عربي)')}</label>
              <input
                className="ds-control"
                value={form.nameAr}
                onChange={(event) => updateField('nameAr', event.target.value)}
                placeholder={t('placeholder_name_ar', 'مثال: محمد ابن يوسف')}
              />
              {errors.nameAr ? <span className="ds-error">{errors.nameAr}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('title_en', 'الاسم (إنجليزي)')}</label>
              <input
                className="ds-control"
                value={form.nameEn}
                onChange={(event) => updateField('nameEn', event.target.value)}
                placeholder={t('placeholder_name_en', 'e.g. Mohamed Youssef')}
                dir="ltr"
              />
              {errors.nameEn ? <span className="ds-error">{errors.nameEn}</span> : null}
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('team_member_position_ar', 'المنصب (عربي)')}</label>
              <input
                className="ds-control"
                value={form.positionAr}
                onChange={(event) => updateField('positionAr', event.target.value)}
                placeholder={t('placeholder_pos_ar', 'مثال: نائب رئيس قسم تطوير المنتجات')}
              />
              {errors.positionAr ? <span className="ds-error">{errors.positionAr}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('team_member_position_en', 'المنصب (إنجليزي)')}</label>
              <input
                className="ds-control"
                value={form.positionEn}
                onChange={(event) => updateField('positionEn', event.target.value)}
                placeholder={t('placeholder_pos_en', 'e.g. VP of Product Development')}
                dir="ltr"
              />
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('team_member_bio_ar', 'نبذة (عربي)')}</label>
              <textarea
                rows={3}
                className="ds-control"
                value={form.bioAr}
                onChange={(event) => updateField('bioAr', event.target.value)}
                placeholder={t('placeholder_bio_ar', 'مثال: نبذة مختصرة عن العضو...')}
              />
              {errors.bioAr ? <span className="ds-error">{errors.bioAr}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('team_member_bio_en', 'نبذة (إنجليزي)')}</label>
              <textarea
                rows={3}
                className="ds-control"
                value={form.bioEn}
                onChange={(event) => updateField('bioEn', event.target.value)}
                placeholder={t('placeholder_bio_en', 'e.g. A short bio about the member...')}
                dir="ltr"
              />
              {errors.bioEn ? <span className="ds-error">{errors.bioEn}</span> : null}
            </div>
          </div>

          <div className="ds-row">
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
            <div className="ds-field justify-center">
              <div className="ds-toggle-row w-100">
                <label htmlFor="tm-active-switch">{t('show_in_website', 'عرض في الويب سايت')}</label>
                <label className="about-switch">
                  <input
                    id="tm-active-switch"
                    type="checkbox"
                    checked={form.isActive}
                    onChange={(event) => updateField('isActive', event.target.checked)}
                  />
                  <span className="about-switch__slider" />
                </label>
              </div>
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('social_linkedin', 'LinkedIn')}</label>
              <input
                className="ds-control"
                value={form.linkedinUrl}
                onChange={(event) => updateField('linkedinUrl', event.target.value)}
                placeholder="https://linkedin.com/in/..."
                dir="ltr"
              />
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('social_facebook', 'Facebook')}</label>
              <input
                className="ds-control"
                value={form.facebookUrl}
                onChange={(event) => updateField('facebookUrl', event.target.value)}
                placeholder="https://facebook.com/..."
                dir="ltr"
              />
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('social_twitter', 'Twitter / X')}</label>
              <input
                className="ds-control"
                value={form.twitterUrl}
                onChange={(event) => updateField('twitterUrl', event.target.value)}
                placeholder="https://x.com/..."
                dir="ltr"
              />
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('social_instagram', 'Instagram')}</label>
              <input
                className="ds-control"
                value={form.instagramUrl}
                onChange={(event) => updateField('instagramUrl', event.target.value)}
                placeholder="https://instagram.com/..."
                dir="ltr"
              />
            </div>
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
