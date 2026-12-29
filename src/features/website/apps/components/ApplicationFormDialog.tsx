import React, { useEffect, useRef, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { DsSelect } from '@/components/ui/DsSelect';
import { QuillEditor } from '@/components/ui/QuillEditor';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import {
  AppOption,
  WebsiteAppFormValues,
  WebsiteAppRow,
} from '../types/websiteApp.types';

export interface ApplicationFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  app: WebsiteAppRow | null;
  slugs: AppOption[];
  plans: AppOption[];
  isSaving: boolean;
  onSubmit: (values: WebsiteAppFormValues, image: File | null) => Promise<void>;
}

interface FormErrors {
  image?: string;
  slug?: string;
  titleAr?: string;
  titleEn?: string;
  descriptionAr?: string;
  descriptionEn?: string;
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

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

const optionValue = (option: AppOption | string | null | undefined): string => {
  if (option == null) return '';
  return typeof option === 'string' ? option : option.value;
};

const emptyValues = (plans: AppOption[]): WebsiteAppFormValues => ({
  slug: '',
  plan: plans[0]?.value || 'free',
  isActive: true,
  price: '',
  priceBeforeDiscount: '',
  titleAr: '',
  titleEn: '',
  shortDescAr: '',
  shortDescEn: '',
  descriptionAr: '',
  descriptionEn: '',
  contentAr: '',
  contentEn: '',
  labelAr: '',
  labelEn: '',
  features: [{ title: '', description: '' }],
});

const rowToValues = (row: WebsiteAppRow, plans: AppOption[]): WebsiteAppFormValues => {
  const t = row.translation ?? {};
  return {
    slug: optionValue(row.slug),
    plan: optionValue(row.plan) || plans[0]?.value || 'free',
    isActive: Number(row.is_active) === 1,
    price: row.price == null ? '' : String(row.price),
    priceBeforeDiscount:
      row.price_before_discount == null ? '' : String(row.price_before_discount),
    titleAr: t.title?.ar || row.title || '',
    titleEn: t.title?.en || '',
    shortDescAr: t.short_description?.ar || '',
    shortDescEn: t.short_description?.en || '',
    descriptionAr: t.description?.ar || '',
    descriptionEn: t.description?.en || '',
    contentAr: t.content?.ar || '',
    contentEn: t.content?.en || '',
    labelAr: t.label?.ar || '',
    labelEn: t.label?.en || '',
    features:
      row.features && row.features.length > 0
        ? row.features.map((feature) => ({
            id: feature.id,
            title: feature.title || '',
            description: feature.description || '',
          }))
        : [{ title: '', description: '' }],
  };
};

const hasText = (html: string): boolean =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .trim().length > 0;

export const ApplicationFormDialog: React.FC<ApplicationFormDialogProps> = ({
  isOpen,
  onClose,
  app,
  slugs,
  plans,
  isSaving,
  onSubmit,
}) => {
  const { lang } = useI18n();
  const t = (key: string) => translateKey(lang, key);
  const [values, setValues] = useState<WebsiteAppFormValues>(() => emptyValues(plans));
  const [errors, setErrors] = useState<FormErrors>({});
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setValues(app ? rowToValues(app, plans) : emptyValues(plans));
    setErrors({});
    setImageFile(null);
    setPreview(app ? app.applications_section_image || app.image || '' : '');
    if (fileRef.current) fileRef.current.value = '';
  }, [isOpen, app, plans]);

  const isEditing = Boolean(app && optionValue(app.slug));
  const showPrices = values.plan !== 'free';
  const required = t('field_required');

  const update = <K extends keyof WebsiteAppFormValues>(
    key: K,
    value: WebsiteAppFormValues[K]
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const openPicker = () => fileRef.current?.click();

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > MAX_IMAGE_BYTES) {
      setErrors((current) => ({ ...current, image: t('image_allowed_size') }));
      return;
    }
    if (!file.type.startsWith('image/')) {
      setErrors((current) => ({ ...current, image: t('image_type_error') }));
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

  const updateFeature = (index: number, key: 'title' | 'description', value: string) => {
    setValues((current) => ({
      ...current,
      features: current.features.map((feature, itemIndex) =>
        itemIndex === index ? { ...feature, [key]: value } : feature
      ),
    }));
  };

  const addFeature = () => {
    setValues((current) => ({
      ...current,
      features: [...current.features, { title: '', description: '' }],
    }));
  };

  const removeFeature = (index: number) => {
    setValues((current) => ({
      ...current,
      features:
        current.features.length > 1
          ? current.features.filter((_, itemIndex) => itemIndex !== index)
          : current.features,
    }));
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: FormErrors = {};
    if (!values.slug.trim()) next.slug = required;
    if (!values.titleAr.trim()) next.titleAr = required;
    if (!values.titleEn.trim()) next.titleEn = required;
    if (!hasText(values.descriptionAr)) next.descriptionAr = required;
    if (!hasText(values.descriptionEn)) next.descriptionEn = required;
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    try {
      await onSubmit(values, imageFile);
      onClose();
    } catch {
      // The page surfaces the server message via toast; keep the dialog open.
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
        <h3 className="ds-dialog__title">
          {isEditing ? t('edit_application') : t('add_application')}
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
            <label className="ds-label">{t('application_image')}</label>
            <div
              className={`ds-upload upload-zone${preview ? ' has-image' : ''}`}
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
                <div className="upload-zone__preview">
                  <img src={preview} alt="preview" className="upload-zone__thumb" />
                  <div className="upload-zone__info">
                    <span className="upload-zone__change">{t('click_to_change_image')}</span>
                    <span className="ds-upload__hint">{t('upload_application_image_hint')}</span>
                  </div>
                  <button
                    type="button"
                    className="upload-zone__remove"
                    onClick={removeImage}
                    aria-label={t('clear_selection')}
                  >
                    <CloseIcon />
                  </button>
                </div>
              ) : (
                <div className="upload-zone__placeholder">
                  <div className="ds-upload__icon">
                    <ImagePlaceholderIcon />
                  </div>
                  <p className="ds-upload__hint">{t('upload_application_image_hint')}</p>
                </div>
              )}
            </div>
            {errors.image ? <span className="ds-error">{errors.image}</span> : null}
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('link')}</label>
              <DsSelect
                value={values.slug}
                options={slugs}
                onChange={(value) => update('slug', value)}
                placeholder="/apps/..."
                hasError={Boolean(errors.slug)}
                dir="ltr"
              />
              {errors.slug ? <span className="ds-error">{errors.slug}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('plan')}</label>
              <DsSelect
                value={values.plan}
                options={plans}
                onChange={(value) => update('plan', value)}
                dir={dir}
              />
            </div>
          </div>

          {showPrices ? (
            <div className="ds-row">
              <div className="ds-field">
                <label className="ds-label">{t('price_before_discount')}</label>
                <input
                  className="ds-control"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="0"
                  dir="ltr"
                  value={values.priceBeforeDiscount}
                  onChange={(event) => update('priceBeforeDiscount', event.target.value)}
                />
              </div>
              <div className="ds-field">
                <label className="ds-label">{t('price')}</label>
                <input
                  className="ds-control"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="0"
                  dir="ltr"
                  value={values.price}
                  onChange={(event) => update('price', event.target.value)}
                />
              </div>
            </div>
          ) : null}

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
              <label className="ds-label">{t('short_description_ar')}</label>
              <textarea
                className="ds-control"
                rows={2}
                placeholder={t('placeholder_desc')}
                value={values.shortDescAr}
                onChange={(event) => update('shortDescAr', event.target.value)}
              />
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
            </div>
          </div>

          <div className="ds-field">
            <label className="ds-label">{t('description_ar')}</label>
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
            <label className="ds-label">{t('description_en')}</label>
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
              <label className="ds-label">{t('content_ar')}</label>
              <textarea
                className="ds-control"
                rows={3}
                placeholder={t('placeholder_desc')}
                value={values.contentAr}
                onChange={(event) => update('contentAr', event.target.value)}
              />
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
            </div>
          </div>

          <div className="app-features">
            {values.features.map((feature, index) => (
              <div className="app-features__row" key={index}>
                <div className="ds-field">
                  <label className="ds-label">{t('feature_title')}</label>
                  <input
                    className="ds-control"
                    placeholder={t('placeholder_desc')}
                    value={feature.title}
                    onChange={(event) => updateFeature(index, 'title', event.target.value)}
                  />
                </div>
                <div className="ds-field">
                  <label className="ds-label">{t('feature_description')}</label>
                  <input
                    className="ds-control"
                    placeholder={t('placeholder_desc')}
                    value={feature.description}
                    onChange={(event) => updateFeature(index, 'description', event.target.value)}
                  />
                </div>
                {values.features.length > 1 ? (
                  <button
                    type="button"
                    className="app-features__remove"
                    aria-label={t('delete')}
                    onClick={() => removeFeature(index)}
                  >
                    <CloseIcon />
                  </button>
                ) : null}
              </div>
            ))}
            <div className="app-features__add-box">
              <span className="ds-hint">{t('add_feature_item_hint')}</span>
              <button
                type="button"
                className="ds-btn ds-btn--primary ds-btn--sm"
                onClick={addFeature}
              >
                + {t('add_item')}
              </button>
            </div>
          </div>

          <div className="ds-toggle-row">
            <label className="toggle-row-label" htmlFor="app-active-switch">
              {t('show_in_website')}
            </label>
            <label className="toggle-switch">
              <input
                id="app-active-switch"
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
            {isSaving ? <span className="ds-spinner" /> : null}
            <span>{t('save')}</span>
          </button>
        </div>
      </form>
    </DsDialog>
  );
};
