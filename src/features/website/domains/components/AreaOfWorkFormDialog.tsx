import React, { useEffect, useRef, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { QuillEditor } from '@/components/ui/QuillEditor';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import {
  AreaOfWorkFiles,
  AreaOfWorkFormValues,
  AreaOfWorkRow,
} from '../types/websiteDomain.types';

export interface AreaOfWorkFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  area: AreaOfWorkRow | null;
  isSaving: boolean;
  onSubmit: (values: AreaOfWorkFormValues, files: AreaOfWorkFiles) => Promise<void>;
}

interface FormErrors {
  slug?: string;
  titleAr?: string;
  titleEn?: string;
  descriptionAr?: string;
  descriptionEn?: string;
  contentAr?: string;
  contentEn?: string;
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const CloseIcon: React.FC<{ size?: number; strokeWidth?: number }> = ({
  size = 14,
  strokeWidth = 1.4,
}) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ImagePlaceholderIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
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

type TextSource = { ar?: string | null; en?: string | null } | string | null | undefined;

const localized = (value: TextSource): { ar: string; en: string } => {
  if (value == null) return { ar: '', en: '' };
  if (typeof value === 'string') return { ar: value, en: '' };
  return { ar: value.ar || '', en: value.en || '' };
};

const translationOf = (row: AreaOfWorkRow, key: string): TextSource => {
  const value = row.translation?.[key];
  return (value ?? null) as TextSource;
};

const hasHtmlText = (html: string): boolean =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .trim().length > 0;

const emptyValues: AreaOfWorkFormValues = {
  slug: '',
  order: '1',
  isActive: true,
  titleAr: '',
  titleEn: '',
  shortDescAr: '',
  shortDescEn: '',
  descriptionAr: '',
  descriptionEn: '',
  contentAr: '',
  contentEn: '',
};

const rowToValues = (row: AreaOfWorkRow): AreaOfWorkFormValues => {
  const title = translationOf(row, 'title');
  const shortDesc = translationOf(row, 'short_description');
  const description = translationOf(row, 'description');
  const content = translationOf(row, 'content');
  const rawTitle = localized(row.title);
  const rawShort = localized(row.short_description);
  const rawDescription = localized(row.description);
  const rawContent = localized(row.content);
  return {
    slug: row.slug || '',
    order: String(Number(row.order) || 0),
    isActive: Number(row.is_active) === 1 || row.is_active === true,
    titleAr: localized(title).ar || rawTitle.ar,
    titleEn: localized(title).en,
    shortDescAr: localized(shortDesc).ar || rawShort.ar,
    shortDescEn: localized(shortDesc).en || rawShort.en,
    descriptionAr: localized(description).ar || rawDescription.ar,
    descriptionEn: localized(description).en,
    contentAr: localized(content).ar || rawContent.ar,
    contentEn: localized(content).en,
  };
};

export const AreaOfWorkFormDialog: React.FC<AreaOfWorkFormDialogProps> = ({
  isOpen,
  onClose,
  area,
  isSaving,
  onSubmit,
}) => {
  const { lang } = useI18n();
  const toast = useToast();
  const t = (key: string) => translateKey(lang, key);
  const required = t('field_required');
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const [values, setValues] = useState<AreaOfWorkFormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [files, setFiles] = useState<[File | null, File | null]>([null, null]);
  const [previews, setPreviews] = useState<[string, string]>(['', '']);
  const inputRefs = useRef<[HTMLInputElement | null, HTMLInputElement | null]>([null, null]);
  const previewsRef = useRef<[string, string]>(['', '']);

  useEffect(() => {
    if (!isOpen) return;
    setValues(area ? rowToValues(area) : { ...emptyValues });
    setErrors({});
    setFiles([null, null]);
    const main = area ? area.images?.[0] || area.image || '' : '';
    const additional = area ? area.images?.[1] || '' : '';
    setPreviews([main, additional]);
    previewsRef.current = [main, additional];
    inputRefs.current.forEach((input) => {
      if (input) input.value = '';
    });
  }, [isOpen, area]);

  const isEditing = Boolean(area && area.slug);

  const update = <K extends keyof AreaOfWorkFormValues>(
    key: K,
    value: AreaOfWorkFormValues[K]
  ) => setValues((current) => ({ ...current, [key]: value }));

  const revokePreview = (index: 0 | 1) => {
    const current = previewsRef.current[index];
    if (current.startsWith('blob:')) URL.revokeObjectURL(current);
  };

  const handleFile = (index: 0 | 1, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_BYTES) {
      toast.error(`${t('image_allowed_size')} 5 MB`);
      event.target.value = '';
      return;
    }
    if (!file.type.startsWith('image/')) {
      toast.error(
        lang === 'ar'
          ? 'يجب تحديد صورة من نوع png, jpg, gif'
          : 'Please select an image of type png, jpg, gif.'
      );
      event.target.value = '';
      return;
    }
    revokePreview(index);
    setFiles((current) => {
      const next: [File | null, File | null] = [current[0], current[1]];
      next[index] = file;
      return next;
    });
    const url = URL.createObjectURL(file);
    setPreviews((current) => {
      const next: [string, string] = [current[0], current[1]];
      next[index] = url;
      previewsRef.current = next;
      return next;
    });
  };

  const removeFile = (index: 0 | 1, event: React.MouseEvent) => {
    event.stopPropagation();
    revokePreview(index);
    setFiles((current) => {
      const next: [File | null, File | null] = [current[0], current[1]];
      next[index] = null;
      return next;
    });
    setPreviews((current) => {
      const next: [string, string] = [current[0], current[1]];
      next[index] = '';
      previewsRef.current = next;
      return next;
    });
    const input = inputRefs.current[index];
    if (input) input.value = '';
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: FormErrors = {};
    if (!values.slug.trim()) next.slug = required;
    else if (!/^[0-9A-Z_-]*$/i.test(values.slug.trim())) next.slug = t('char_validation');
    if (!values.titleAr.trim()) next.titleAr = required;
    if (!values.titleEn.trim()) next.titleEn = required;
    if (!hasHtmlText(values.descriptionAr)) next.descriptionAr = required;
    if (!hasHtmlText(values.descriptionEn)) next.descriptionEn = required;
    if (!values.contentAr.trim()) next.contentAr = required;
    if (!values.contentEn.trim()) next.contentEn = required;
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    try {
      await onSubmit(values, { main: files[0], additional: files[1] });
      onClose();
    } catch {
      // The page surfaces the server message via toast; keep the dialog open.
    }
  };

  const uploadZone = (index: 0 | 1) => {
    const preview = previews[index];
    return (
      <div
        className={`ds-upload upload-zone${preview ? ' has-image' : ''}`}
        role="button"
        tabIndex={0}
        onClick={() => inputRefs.current[index]?.click()}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') inputRefs.current[index]?.click();
        }}
      >
        <input
          ref={(element) => {
            inputRefs.current[index] = element;
          }}
          type="file"
          accept="image/png, image/jpeg, image/jpg, image/webp"
          className="d-none"
          onChange={(event) => handleFile(index, event)}
        />
        {preview ? (
          <div className="upload-zone__preview">
            <img
              src={preview}
              alt={index === 0 ? 'preview-1' : 'preview-2'}
              className="upload-zone__thumb"
            />
            <div className="upload-zone__info">
              <span className="upload-zone__change">{t('click_to_change_image')}</span>
              <span className="ds-upload__hint">
                {index === 0 ? t('main_image') : t('additional_image')}
              </span>
            </div>
            <button
              type="button"
              className="upload-zone__remove"
              title={t('remove')}
              aria-label={t('remove')}
              onClick={(event) => removeFile(index, event)}
            >
              <CloseIcon size={14} strokeWidth={1.2} />
            </button>
          </div>
        ) : (
          <div className="upload-zone__placeholder">
            <div className="ds-upload__icon">
              <ImagePlaceholderIcon />
            </div>
            <p className="ds-upload__hint">{t('upload_photo_click')}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={784}
      persistent
      scrollStrategy="none"
      dir={dir}
    >
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">
          {isEditing ? t('edit_area_of_work') : t('add_area_of_work')}
        </h3>
        <button
          type="button"
          className="ds-dialog__close"
          aria-label={t('close')}
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>

      <form className="ds-dialog__form" onSubmit={submit} noValidate>
        <div className="ds-dialog__body">
          <div className="ds-field">
            <label className="ds-label">{t('images_multiple')}</label>
            <div className="upload-grid">
              {uploadZone(0)}
              {uploadZone(1)}
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">
                <span>{`${t('link')} `}</span>
                <span className="ds-required">*</span>
              </label>
              <input
                className={`ds-control${errors.slug ? ' ds-control--error' : ''}`}
                value={values.slug}
                onChange={(event) => update('slug', event.target.value)}
                readOnly={isEditing}
                disabled={isEditing}
                placeholder="/apps/..."
                dir="ltr"
              />
              {errors.slug ? <span className="ds-error">{errors.slug}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('area_order')}</label>
              <input
                className="ds-control"
                type="number"
                min="0"
                placeholder={t('enter_order')}
                value={values.order}
                onChange={(event) => update('order', event.target.value)}
              />
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">
                <span>{`${t('title_ar')} `}</span>
                <span className="ds-required">*</span>
              </label>
              <input
                className={`ds-control${errors.titleAr ? ' ds-control--error' : ''}`}
                value={values.titleAr}
                onChange={(event) => update('titleAr', event.target.value)}
                dir="rtl"
                placeholder={t('enter_title')}
              />
              {errors.titleAr ? <span className="ds-error">{errors.titleAr}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">
                <span>{`${t('title_en')} `}</span>
                <span className="ds-required">*</span>
              </label>
              <input
                className={`ds-control${errors.titleEn ? ' ds-control--error' : ''}`}
                value={values.titleEn}
                onChange={(event) => update('titleEn', event.target.value)}
                dir="ltr"
                placeholder={t('enter_title')}
              />
              {errors.titleEn ? <span className="ds-error">{errors.titleEn}</span> : null}
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('short_description_ar')}</label>
              <input
                className="ds-control"
                value={values.shortDescAr}
                onChange={(event) => update('shortDescAr', event.target.value)}
                dir="rtl"
                placeholder={t('enter_short_description')}
              />
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('short_description_en')}</label>
              <input
                className="ds-control"
                value={values.shortDescEn}
                onChange={(event) => update('shortDescEn', event.target.value)}
                dir="ltr"
                placeholder={t('enter_short_description')}
              />
            </div>
          </div>

          <div className="ds-field">
            <label className="ds-label">
              <span>{`${t('description_ar')} `}</span>
              <span className="ds-required">*</span>
            </label>
            <div className="ds-editor" dir="rtl">
              <QuillEditor
                value={values.descriptionAr}
                onChange={(html) => update('descriptionAr', html)}
                placeholder="Type your description..."
              />
            </div>
            {errors.descriptionAr ? (
              <span className="ds-error">{errors.descriptionAr}</span>
            ) : null}
          </div>

          <div className="ds-field">
            <label className="ds-label">
              <span>{`${t('description_en')} `}</span>
              <span className="ds-required">*</span>
            </label>
            <div className="ds-editor" dir="ltr">
              <QuillEditor
                value={values.descriptionEn}
                onChange={(html) => update('descriptionEn', html)}
                placeholder="Type your description..."
              />
            </div>
            {errors.descriptionEn ? (
              <span className="ds-error">{errors.descriptionEn}</span>
            ) : null}
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">
                <span>{`${t('area_content_ar')} `}</span>
                <span className="ds-required">*</span>
              </label>
              <textarea
                className={`ds-control${errors.contentAr ? ' ds-control--error' : ''}`}
                rows={3}
                value={values.contentAr}
                onChange={(event) => update('contentAr', event.target.value)}
                dir="rtl"
                placeholder={t('enter_content')}
              />
              {errors.contentAr ? <span className="ds-error">{errors.contentAr}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">
                <span>{`${t('area_content_en')} `}</span>
                <span className="ds-required">*</span>
              </label>
              <textarea
                className={`ds-control${errors.contentEn ? ' ds-control--error' : ''}`}
                rows={3}
                value={values.contentEn}
                onChange={(event) => update('contentEn', event.target.value)}
                dir="ltr"
                placeholder={t('enter_content')}
              />
              {errors.contentEn ? <span className="ds-error">{errors.contentEn}</span> : null}
            </div>
          </div>

          <div className="ds-toggle-row">
            <label className="toggle-row-label" htmlFor="area-active-switch">
              {t('show_in_website')}
            </label>
            <label className="toggle-switch">
              <input
                id="area-active-switch"
                type="checkbox"
                checked={values.isActive}
                onChange={(event) => update('isActive', event.target.checked)}
              />
              <span className="toggle-switch__slider" />
            </label>
          </div>
        </div>

        <div className="ds-dialog__footer">
          <button
            type="button"
            className="ds-btn ds-btn--outline"
            onClick={onClose}
            disabled={isSaving}
          >
            {t('cancel')}
          </button>
          <button type="submit" className="ds-btn ds-btn--primary" disabled={isSaving}>
            {isSaving ? <span className="ds-spinner ds-spinner--sm" /> : null}
            <span>{t('save')}</span>
          </button>
        </div>
      </form>
    </DsDialog>
  );
};
