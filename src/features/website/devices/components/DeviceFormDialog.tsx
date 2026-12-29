import React, { useEffect, useRef, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { QuillEditor } from '@/components/ui/QuillEditor';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { WebsiteDeviceFormValues, WebsiteDeviceRow } from '../types/websiteDevice.types';

export interface DeviceFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  device: WebsiteDeviceRow | null;
  isSaving: boolean;
  onSubmit: (values: WebsiteDeviceFormValues, image: File | null) => Promise<void>;
}

interface FormErrors {
  image?: string;
  titleAr?: string;
  titleEn?: string;
  labelAr?: string;
  labelEn?: string;
  shortDescAr?: string;
  shortDescEn?: string;
  descriptionAr?: string;
  descriptionEn?: string;
  contentAr?: string;
  contentEn?: string;
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const CloseIcon: React.FC<{ width?: number }> = ({ width = 14 }) => (
  <svg width={width} height={width} viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.4"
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

const emptyValues = (): WebsiteDeviceFormValues => ({
  titleAr: '',
  titleEn: '',
  labelAr: '',
  labelEn: '',
  shortDescAr: '',
  shortDescEn: '',
  descriptionAr: '',
  descriptionEn: '',
  contentAr: '',
  contentEn: '',
  isActive: true,
});

type TextSource = { ar?: string; en?: string } | string | null | undefined;

const asLocalized = (value: TextSource, lang: 'ar' | 'en'): string => {
  if (!value) return '';
  if (typeof value === 'string') return lang === 'ar' ? value : '';
  return value[lang] ?? '';
};

const fieldValue = (
  row: WebsiteDeviceRow,
  key: 'title' | 'label' | 'name' | 'short_description' | 'description' | 'content',
  lang: 'ar' | 'en'
): string => {
  const translation = row.translation ?? {};
  const translated = translation[key] as TextSource;
  const direct = row[key] as TextSource;
  return asLocalized(translated, lang) || asLocalized(direct, lang);
};

const rowToValues = (row: WebsiteDeviceRow): WebsiteDeviceFormValues => ({
  titleAr: fieldValue(row, 'title', 'ar') || fieldValue(row, 'label', 'ar'),
  titleEn: fieldValue(row, 'title', 'en') || fieldValue(row, 'label', 'en'),
  labelAr: fieldValue(row, 'label', 'ar'),
  labelEn: fieldValue(row, 'label', 'en'),
  shortDescAr: fieldValue(row, 'short_description', 'ar'),
  shortDescEn: fieldValue(row, 'short_description', 'en'),
  descriptionAr: fieldValue(row, 'description', 'ar'),
  descriptionEn: fieldValue(row, 'description', 'en'),
  contentAr: fieldValue(row, 'content', 'ar'),
  contentEn: fieldValue(row, 'content', 'en'),
  isActive: row.is_active == null ? true : Number(row.is_active) === 1,
});

const hasText = (html: string): boolean =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .trim().length > 0;

const SERVER_FIELD_MAP: Record<string, keyof FormErrors> = {
  image: 'image',
  'title.ar': 'titleAr',
  'title.en': 'titleEn',
  'label.ar': 'labelAr',
  'label.en': 'labelEn',
  'short_description.ar': 'shortDescAr',
  'short_description.en': 'shortDescEn',
  'description.ar': 'descriptionAr',
  'description.en': 'descriptionEn',
  'content.ar': 'contentAr',
  'content.en': 'contentEn',
};

const errorFieldFor = (key: string): keyof FormErrors | null => {
  if (SERVER_FIELD_MAP[key]) return SERVER_FIELD_MAP[key];
  const bracket = /^([a-z_]+)\[([a-z]+)\]$/i.exec(key);
  if (bracket) return SERVER_FIELD_MAP[`${bracket[1]}.${bracket[2]}`] ?? null;
  return null;
};

export const DeviceFormDialog: React.FC<DeviceFormDialogProps> = ({
  isOpen,
  onClose,
  device,
  isSaving,
  onSubmit,
}) => {
  const { lang } = useI18n();
  const { error: toastError } = useToast();
  const t = (key: string) => translateKey(lang, key);
  const [values, setValues] = useState<WebsiteDeviceFormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setValues(device ? rowToValues(device) : emptyValues());
    setErrors({});
    setImageFile(null);
    setPreview(device ? device.device_image || device.image || '' : '');
    if (fileRef.current) fileRef.current.value = '';
  }, [isOpen, device]);

  const isEditing = Boolean(device?.id);
  const required = t('field_required');

  const update = <K extends keyof WebsiteDeviceFormValues>(
    key: K,
    value: WebsiteDeviceFormValues[K]
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const openPicker = () => fileRef.current?.click();

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_BYTES) {
      toastError(t('image_allowed_size'));
      return;
    }
    if (!file.type.startsWith('image/')) {
      toastError(t('image_type_error'));
      return;
    }
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
    setErrors((current) => ({ ...current, image: undefined }));
  };

  const removeImage = (event: React.MouseEvent) => {
    event.stopPropagation();
    setImageFile(null);
    setPreview('');
    setErrors((current) => ({ ...current, image: undefined }));
    if (fileRef.current) fileRef.current.value = '';
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: FormErrors = {};
    if (!values.titleAr.trim()) next.titleAr = required;
    if (!values.titleEn.trim()) next.titleEn = required;
    if (!values.labelAr.trim()) next.labelAr = required;
    if (!values.labelEn.trim()) next.labelEn = required;
    if (!values.shortDescAr.trim()) next.shortDescAr = required;
    if (!values.shortDescEn.trim()) next.shortDescEn = required;
    if (!hasText(values.descriptionAr)) next.descriptionAr = required;
    if (!hasText(values.descriptionEn)) next.descriptionEn = required;
    if (!values.contentAr.trim()) next.contentAr = required;
    if (!values.contentEn.trim()) next.contentEn = required;
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    try {
      await onSubmit(values, imageFile);
      onClose();
    } catch (caught) {
      const response = (caught as {
        response?: { data?: { message?: string; body?: Record<string, unknown> } };
        message?: string;
      } | null)?.response;
      toastError(response?.data?.message || (caught as { message?: string } | null)?.message || t('something_went_wrong'));
      const body = response?.data?.body;
      if (body && typeof body === 'object') {
        const mapped: FormErrors = {};
        Object.entries(body).forEach(([key, value]) => {
          const field = errorFieldFor(key);
          if (!field) return;
          mapped[field] = Array.isArray(value) ? String(value[0]) : String(value);
        });
        setErrors((current) => ({ ...current, ...mapped }));
      }
    }
  };

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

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
        <h3 className="ds-dialog__title">{isEditing ? t('edit_device') : t('add_device')}</h3>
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
            <label className="ds-label">{t('device_image')}</label>
            <div
              className={`ds-upload device-modal__upload${preview ? ' has-image' : ''}`}
              role="button"
              tabIndex={0}
              onClick={openPicker}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') openPicker();
              }}
            >
              <input
                ref={fileRef}
                type="file"
                accept="image/png, image/jpeg, image/jpg, image/webp"
                className="d-none"
                onChange={handleFile}
              />
              {preview ? (
                <div className="device-modal__upload-preview">
                  <img src={preview} alt="preview" className="device-modal__upload-thumb" />
                  <div className="device-modal__upload-info">
                    <span className="device-modal__upload-change">
                      {t('click_to_change_image')}
                    </span>
                    <span className="ds-upload__hint">PNG, JPG حتى 2MB</span>
                  </div>
                  <button
                    type="button"
                    className="device-modal__upload-remove"
                    onClick={removeImage}
                    aria-label={t('clear_selection')}
                  >
                    <CloseIcon width={12} />
                  </button>
                </div>
              ) : (
                <div className="device-modal__upload-placeholder">
                  <div className="ds-upload__icon">
                    <ImagePlaceholderIcon />
                  </div>
                  <p className="ds-upload__hint">{t('upload_device_image_hint')}</p>
                </div>
              )}
            </div>
            {errors.image ? <span className="ds-error">{errors.image}</span> : null}
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('title_ar')}</label>
              <input
                className="ds-control"
                placeholder={t('placeholder_desc')}
                value={values.titleAr}
                onChange={(event) => update('titleAr', event.target.value)}
              />
              {errors.titleAr ? <span className="ds-error">{errors.titleAr}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('title_en')}</label>
              <input
                className="ds-control"
                dir="ltr"
                placeholder={t('placeholder_desc')}
                value={values.titleEn}
                onChange={(event) => update('titleEn', event.target.value)}
              />
              {errors.titleEn ? <span className="ds-error">{errors.titleEn}</span> : null}
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('label_ar')}</label>
              <input
                className="ds-control"
                placeholder={t('placeholder_desc')}
                value={values.labelAr}
                onChange={(event) => update('labelAr', event.target.value)}
              />
              {errors.labelAr ? <span className="ds-error">{errors.labelAr}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('label_en')}</label>
              <input
                className="ds-control"
                dir="ltr"
                placeholder={t('placeholder_desc')}
                value={values.labelEn}
                onChange={(event) => update('labelEn', event.target.value)}
              />
              {errors.labelEn ? <span className="ds-error">{errors.labelEn}</span> : null}
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('short_description_ar')}</label>
              <textarea
                className="ds-control"
                rows={2}
                placeholder={t('placeholder_desc')}
                value={values.shortDescAr}
                onChange={(event) => update('shortDescAr', event.target.value)}
              />
              {errors.shortDescAr ? (
                <span className="ds-error">{errors.shortDescAr}</span>
              ) : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('short_description_en')}</label>
              <textarea
                className="ds-control"
                dir="ltr"
                rows={2}
                placeholder={t('placeholder_desc')}
                value={values.shortDescEn}
                onChange={(event) => update('shortDescEn', event.target.value)}
              />
              {errors.shortDescEn ? (
                <span className="ds-error">{errors.shortDescEn}</span>
              ) : null}
            </div>
          </div>

          <div className="ds-field">
            <label className="ds-label">{t('description_ar')}</label>
            <div className="ds-editor" dir="rtl">
              <QuillEditor
                value={values.descriptionAr}
                onChange={(html) => update('descriptionAr', html)}
                placeholder="Type description..."
              />
            </div>
            {errors.descriptionAr ? (
              <span className="ds-error">{errors.descriptionAr}</span>
            ) : null}
          </div>

          <div className="ds-field">
            <label className="ds-label">{t('description_en')}</label>
            <div className="ds-editor" dir="ltr">
              <QuillEditor
                value={values.descriptionEn}
                onChange={(html) => update('descriptionEn', html)}
                placeholder="Type description..."
              />
            </div>
            {errors.descriptionEn ? (
              <span className="ds-error">{errors.descriptionEn}</span>
            ) : null}
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('content_ar')}</label>
              <textarea
                className="ds-control"
                rows={3}
                placeholder={t('placeholder_desc')}
                value={values.contentAr}
                onChange={(event) => update('contentAr', event.target.value)}
              />
              {errors.contentAr ? <span className="ds-error">{errors.contentAr}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('content_en')}</label>
              <textarea
                className="ds-control"
                dir="ltr"
                rows={3}
                placeholder={t('placeholder_desc')}
                value={values.contentEn}
                onChange={(event) => update('contentEn', event.target.value)}
              />
              {errors.contentEn ? <span className="ds-error">{errors.contentEn}</span> : null}
            </div>
          </div>

          <div className="ds-toggle-row">
            <label className="device-modal__switch-label" htmlFor="device-active-switch">
              {t('show_in_website')}
            </label>
            <label className="device-modal__switch">
              <input
                id="device-active-switch"
                type="checkbox"
                checked={values.isActive}
                onChange={(event) => update('isActive', event.target.checked)}
              />
              <span className="device-modal__slider" />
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
            {isSaving ? <span className="ds-spinner" /> : null}
            <span>{t('save')}</span>
          </button>
        </div>
      </form>
    </DsDialog>
  );
};
