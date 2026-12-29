import React, { useEffect, useRef, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { DsSelect } from '@/components/ui/DsSelect';
import { QuillEditor } from '@/components/ui/QuillEditor';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { useAllBlogCategories } from '../hooks/useWebsiteBlog';
import { BlogFiles, BlogFormValues, BlogRow } from '../types/websiteBlog.types';

export interface BlogFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  blog: BlogRow | null;
  isSaving: boolean;
  onSubmit: (values: BlogFormValues, files: BlogFiles) => Promise<void>;
}

interface SeoErrors {
  name?: string;
  contentAr?: string;
  contentEn?: string;
}

interface FormErrors {
  titleAr?: string;
  titleEn?: string;
  categoryId?: string;
  descriptionAr?: string;
  descriptionEn?: string;
  meta: Record<number, SeoErrors>;
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const SEO_NAME_PATTERN = /^[a-zA-Z\s\d.,!@#$%^&*()_+{}[\]:;<>,.?~\\/-]*$/i;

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

const hasHtmlText = (html: string): boolean =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .trim().length > 0;

const emptyMeta = () => [{ name: '', contentAr: '', contentEn: '' }];

const emptyValues = (): BlogFormValues => ({
  categoryId: '',
  titleAr: '',
  titleEn: '',
  shortDescAr: '',
  shortDescEn: '',
  descriptionAr: '',
  descriptionEn: '',
  contentAr: '',
  contentEn: '',
  metaItems: emptyMeta(),
});

const rowToValues = (row: BlogRow): BlogFormValues => {
  const translation = row.translation || {};
  const categoryId =
    (typeof row.category === 'object' && row.category ? row.category.id : undefined) ??
    row.category_id ??
    '';
  const metaItems = (row.search_engine_optimizations || []).map((item) => {
    const contentObject =
      typeof item.content === 'object' && item.content ? item.content : undefined;
    return {
      name: item.name || '',
      contentAr: item.translation?.content?.ar || contentObject?.ar || '',
      contentEn: item.translation?.content?.en || contentObject?.en || '',
    };
  });
  return {
    categoryId: String(categoryId),
    titleAr: translation.title?.ar || row.title || '',
    titleEn: translation.title?.en || '',
    shortDescAr: translation.short_description?.ar || row.short_description || '',
    shortDescEn: translation.short_description?.en || '',
    descriptionAr: translation.description?.ar || row.description || '',
    descriptionEn: translation.description?.en || '',
    contentAr: translation.content?.ar || row.content || '',
    contentEn: translation.content?.en || '',
    metaItems: metaItems.length > 0 ? metaItems : emptyMeta(),
  };
};

export const BlogFormDialog: React.FC<BlogFormDialogProps> = ({
  isOpen,
  onClose,
  blog,
  isSaving,
  onSubmit,
}) => {
  const { lang } = useI18n();
  const toast = useToast();
  const t = (key: string) => translateKey(lang, key);
  const required = t('field_required');
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const [values, setValues] = useState<BlogFormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({ meta: {} });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [resetKey, setResetKey] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previewRef = useRef('');

  const categoriesQuery = useAllBlogCategories(isOpen);
  const categoryOptions = (categoriesQuery.data?.items ?? [])
    .filter((category) => category.id !== undefined)
    .map((category) => ({
      value: String(category.id),
      label:
        lang === 'en'
          ? category.translation?.name?.en ||
            category.name ||
            category.translation?.name?.ar ||
            ''
          : category.name ||
            category.translation?.name?.ar ||
            category.translation?.name?.en ||
            '',
    }));

  const revokePreview = () => {
    if (previewRef.current.startsWith('blob:')) URL.revokeObjectURL(previewRef.current);
  };

  useEffect(() => () => revokePreview(), []);

  useEffect(() => {
    if (!isOpen) return;
    setValues(blog ? rowToValues(blog) : emptyValues());
    setErrors({ meta: {} });
    setFile(null);
    const initial = blog?.image || '';
    setPreview(initial);
    previewRef.current = initial;
    setResetKey((key) => key + 1);
    if (inputRef.current) inputRef.current.value = '';
  }, [isOpen, blog]);

  const isEditing = Boolean(blog && (blog.slug || blog.id));

  const update = <K extends keyof BlogFormValues>(key: K, value: BlogFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    if (key in errors) {
      setErrors((current) => {
        const next = { ...current };
        delete next[key as keyof Omit<FormErrors, 'meta'>];
        return next;
      });
    }
  };

  const updateMeta = (index: number, patch: Partial<BlogFormValues['metaItems'][number]>) => {
    setValues((current) => ({
      ...current,
      metaItems: current.metaItems.map((item, itemIndex) =>
        itemIndex === index ? { ...item, ...patch } : item
      ),
    }));
    if (errors.meta[index]) {
      setErrors((current) => {
        const row = { ...(current.meta[index] || {}) };
        if ('name' in patch) delete row.name;
        if ('contentAr' in patch) delete row.contentAr;
        if ('contentEn' in patch) delete row.contentEn;
        const nextMeta = { ...current.meta };
        if (Object.keys(row).length === 0) delete nextMeta[index];
        else nextMeta[index] = row;
        return { ...current, meta: nextMeta };
      });
    }
  };

  const addMeta = () =>
    setValues((current) => ({
      ...current,
      metaItems: [...current.metaItems, { name: '', contentAr: '', contentEn: '' }],
    }));

  const removeMeta = (index: number) =>
    setValues((current) => {
      const next = current.metaItems.filter((_, itemIndex) => itemIndex !== index);
      return {
        ...current,
        metaItems: next.length > 0 ? next : emptyMeta(),
      };
    });

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0];
    if (!selected) return;
    if (selected.size > MAX_IMAGE_BYTES) {
      toast.error(`${t('image_allowed_size')} 5 MB`);
      event.target.value = '';
      return;
    }
    if (!selected.type.startsWith('image/')) {
      toast.error(
        lang === 'ar'
          ? 'يجب تحديد صورة من نوع png, jpg, gif, webp'
          : 'Please select an image of type png, jpg, gif, webp.'
      );
      event.target.value = '';
      return;
    }
    revokePreview();
    setFile(selected);
    const url = URL.createObjectURL(selected);
    previewRef.current = url;
    setPreview(url);
  };

  const removeFile = (event: React.MouseEvent) => {
    event.stopPropagation();
    revokePreview();
    setFile(null);
    previewRef.current = '';
    setPreview('');
    if (inputRef.current) inputRef.current.value = '';
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: FormErrors = { meta: {} };
    if (!values.titleAr.trim()) next.titleAr = required;
    if (!values.titleEn.trim()) next.titleEn = required;
    if (!values.categoryId) next.categoryId = required;
    if (!hasHtmlText(values.descriptionAr)) next.descriptionAr = required;
    if (!hasHtmlText(values.descriptionEn)) next.descriptionEn = required;
    values.metaItems.forEach((item, index) => {
      const active = Boolean(item.name || item.contentAr || item.contentEn);
      if (!active) return;
      const rowErrors: SeoErrors = {};
      if (!item.name.trim()) rowErrors.name = required;
      else if (!SEO_NAME_PATTERN.test(item.name.trim())) rowErrors.name = t('char_validation');
      if (!item.contentAr.trim()) rowErrors.contentAr = required;
      if (!item.contentEn.trim()) rowErrors.contentEn = required;
      if (Object.keys(rowErrors).length > 0) next.meta[index] = rowErrors;
    });
    setErrors(next);
    if (
      next.titleAr ||
      next.titleEn ||
      next.categoryId ||
      next.descriptionAr ||
      next.descriptionEn ||
      Object.keys(next.meta).length > 0
    ) {
      return;
    }
    try {
      await onSubmit(values, { image: file });
      onClose();
    } catch {
      // The page surfaces the server message via toast; keep the dialog open.
    }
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
        <h3 className="ds-dialog__title">{isEditing ? t('edit_blog') : t('add_blog')}</h3>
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
            <label className="ds-label">{t('blog_image')}</label>
            <div
              className={`ds-upload upload-zone${preview ? ' has-image' : ''}`}
              role="button"
              tabIndex={0}
              onClick={() => inputRef.current?.click()}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') inputRef.current?.click();
              }}
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/png, image/jpeg, image/jpg, image/webp, image/gif"
                className="d-none"
                onChange={handleFile}
              />
              {preview ? (
                <div className="upload-zone__preview">
                  <img src={preview} alt="preview" className="upload-zone__thumb" />
                  <div className="upload-zone__info">
                    <span className="upload-zone__change">{t('click_to_change_image')}</span>
                    <span className="ds-upload__hint">PNG, JPG حتى 2MB</span>
                  </div>
                  <button
                    type="button"
                    className="upload-zone__remove"
                    title={t('remove')}
                    onClick={removeFile}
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
          </div>

          <div className="ds-row blog-row-3">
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
            <div className="ds-field">
              <label className="ds-label">
                <span>{`${t('category')} `}</span>
                <span className="ds-required">*</span>
              </label>
              <DsSelect
                value={values.categoryId}
                options={categoryOptions}
                onChange={(value) => update('categoryId', value)}
                placeholder={t('select_category')}
                hasError={Boolean(errors.categoryId)}
                dir={dir}
              />
              {errors.categoryId ? <span className="ds-error">{errors.categoryId}</span> : null}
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
                key={`desc-ar-${resetKey}`}
                value={values.descriptionAr}
                onChange={(html) => update('descriptionAr', html)}
                placeholder="Type your description..."
              />
            </div>
            {errors.descriptionAr ? <span className="ds-error">{errors.descriptionAr}</span> : null}
          </div>

          <div className="ds-field">
            <label className="ds-label">
              <span>{`${t('description_en')} `}</span>
              <span className="ds-required">*</span>
            </label>
            <div className="ds-editor" dir="ltr">
              <QuillEditor
                key={`desc-en-${resetKey}`}
                value={values.descriptionEn}
                onChange={(html) => update('descriptionEn', html)}
                placeholder="Type your description..."
              />
            </div>
            {errors.descriptionEn ? <span className="ds-error">{errors.descriptionEn}</span> : null}
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">{t('area_content_ar')}</label>
              <textarea
                className="ds-control"
                rows={3}
                value={values.contentAr}
                onChange={(event) => update('contentAr', event.target.value)}
                dir="rtl"
                placeholder={t('enter_content')}
              />
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('area_content_en')}</label>
              <textarea
                className="ds-control"
                rows={3}
                value={values.contentEn}
                onChange={(event) => update('contentEn', event.target.value)}
                dir="ltr"
                placeholder={t('enter_content')}
              />
            </div>
          </div>

          <div className="blog-seo">
            <div className="blog-seo__header">
              <span className="ds-dialog__section-title">{t('meta_elements')}</span>
              <button
                type="button"
                className="ds-btn ds-btn--ghost ds-btn--sm blog-seo__add"
                onClick={addMeta}
              >
                {`+ ${t('add_item')}`}
              </button>
            </div>
            {values.metaItems.map((item, index) => {
              const rowErrors = errors.meta[index] || {};
              return (
                <div key={index} className="ds-panel blog-seo__card">
                  <div className="blog-seo__header">
                    <span className="blog-seo__card-title">{`${t('item')} ${index + 1}`}</span>
                    <button
                      type="button"
                      className="blog-seo__remove"
                      title={t('remove')}
                      onClick={() => removeMeta(index)}
                    >
                      <CloseIcon size={14} strokeWidth={1.4} />
                    </button>
                  </div>
                  <div className="ds-field">
                    <label className="ds-label">{t('name')}</label>
                    <input
                      className={`ds-control${rowErrors.name ? ' ds-control--error' : ''}`}
                      value={item.name}
                      onChange={(event) => updateMeta(index, { name: event.target.value })}
                      placeholder={t('enter_name')}
                    />
                    {rowErrors.name ? <span className="ds-error">{rowErrors.name}</span> : null}
                  </div>
                  <div className="ds-row mt-2">
                    <div className="ds-field">
                      <label className="ds-label">{t('area_content_ar')}</label>
                      <input
                        className={`ds-control${rowErrors.contentAr ? ' ds-control--error' : ''}`}
                        value={item.contentAr}
                        onChange={(event) => updateMeta(index, { contentAr: event.target.value })}
                        dir="rtl"
                        placeholder={t('enter_content')}
                      />
                      {rowErrors.contentAr ? (
                        <span className="ds-error">{rowErrors.contentAr}</span>
                      ) : null}
                    </div>
                    <div className="ds-field">
                      <label className="ds-label">{t('area_content_en')}</label>
                      <input
                        className={`ds-control${rowErrors.contentEn ? ' ds-control--error' : ''}`}
                        value={item.contentEn}
                        onChange={(event) => updateMeta(index, { contentEn: event.target.value })}
                        dir="ltr"
                        placeholder={t('enter_content')}
                      />
                      {rowErrors.contentEn ? (
                        <span className="ds-error">{rowErrors.contentEn}</span>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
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
