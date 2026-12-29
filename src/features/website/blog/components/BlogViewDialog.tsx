import React from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { BlogRow, BlogSeoRow } from '../types/websiteBlog.types';

export interface BlogViewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  blog: BlogRow | null;
}

const FALLBACK_LOGO = '/newLogo.png';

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

const formatDate = (value?: string | null): string => {
  if (!value) return '-';
  try {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  } catch {
    return value;
  }
};

const seoValue = (item: BlogSeoRow): string => {
  const content = typeof item.content === 'object' && item.content ? item.content : undefined;
  return (
    content?.ar ||
    item.translation?.content?.ar ||
    content?.en ||
    (typeof item.content === 'string' ? item.content : '') ||
    '-'
  );
};

export const BlogViewDialog: React.FC<BlogViewDialogProps> = ({ isOpen, onClose, blog }) => {
  const { lang } = useI18n();
  const t = (key: string) => translateKey(lang, key);

  const translation = blog?.translation || {};
  const image = blog?.image || FALLBACK_LOGO;
  const titleAr = translation.title?.ar || blog?.title || '-';
  const titleEn = translation.title?.en || '';

  const category = blog?.category;
  const categoryName =
    category == null
      ? '-'
      : typeof category === 'string'
        ? category
        : lang === 'en'
          ? category.translation?.name?.en || category.name || category.translation?.name?.ar || '-'
          : category.translation?.name?.ar || category.name || category.translation?.name?.en || '-';

  const slugValue = blog?.slug;
  const slug = slugValue ? (slugValue.startsWith('/') ? slugValue : `/${slugValue}`) : '-';

  const shortAr = translation.short_description?.ar;
  const shortEn = translation.short_description?.en;
  const shortDescription =
    (lang === 'ar'
      ? shortAr || shortEn || blog?.short_description
      : shortEn || shortAr || blog?.short_description) || '-';

  const descriptionAr = translation.description?.ar || blog?.description || '';
  const descriptionEn = translation.description?.en || '';

  const contentAr = translation.content?.ar || blog?.content || '';
  const contentEn = translation.content?.en || '';

  const metaItems = blog?.search_engine_optimizations || [];

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={480}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {blog ? (
        <>
          <div className="ds-dialog__header">
            <h3 className="ds-dialog__title">{t('blog_details')}</h3>
            <button
              type="button"
              className="ds-dialog__close"
              aria-label={t('close')}
              onClick={onClose}
            >
              <CloseIcon />
            </button>
          </div>

          <div className="ds-dialog__body">
            <div className="ds-panel view-bio">
              <div className="view-bio__info">
                <img src={image} alt="blog-thumb" className="view-bio__avatar" />
                <div className="view-bio__texts">
                  <span className="view-bio__title">{titleAr}</span>
                  {titleEn ? (
                    <span className="view-bio__subtitle" dir="ltr">
                      {titleEn}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="ds-info-grid">
              <div className="ds-info">
                <span className="ds-info__label">{t('category')}</span>
                <span className="ds-info__value">{categoryName}</span>
              </div>
              <div className="ds-info">
                <span className="ds-info__label">{t('link')}</span>
                <span className="ds-info__value view-link" dir="ltr">
                  {slug}
                </span>
              </div>
              <div className="ds-info">
                <span className="ds-info__label">{t('created_at')}</span>
                <span className="ds-info__value">{formatDate(blog.created_at)}</span>
              </div>
              <div className="ds-info">
                <span className="ds-info__label">{t('short_description')}</span>
                <span className="ds-info__value">{shortDescription}</span>
              </div>
            </div>

            {descriptionAr || descriptionEn ? (
              <div className="ds-info ds-info--full">
                <span className="ds-info__label">{t('description')}</span>
                {descriptionAr ? (
                  <div
                    className="ds-info__value view-html"
                    dir="rtl"
                    dangerouslySetInnerHTML={{ __html: descriptionAr }}
                  />
                ) : null}
                {descriptionEn ? (
                  <div
                    className="ds-info__value view-html"
                    dir="ltr"
                    dangerouslySetInnerHTML={{ __html: descriptionEn }}
                  />
                ) : null}
              </div>
            ) : null}

            {contentAr || contentEn ? (
              <div className="ds-info ds-info--full">
                <span className="ds-info__label">{t('content')}</span>
                {contentAr ? (
                  <p className="ds-info__value" dir="rtl">
                    {contentAr}
                  </p>
                ) : null}
                {contentEn ? (
                  <p className="ds-info__value" dir="ltr">
                    {contentEn}
                  </p>
                ) : null}
              </div>
            ) : null}

            {metaItems.length > 0 ? (
              <div className="ds-info ds-info--full">
                <span className="ds-info__label">{t('meta_elements')}</span>
                <div className="view-seo">
                  {metaItems.map((item, index) => (
                    <div key={item.id ?? index} className="view-seo__item">
                      <span className="view-seo__tag">{item.name}</span>
                      <span className="view-seo__value">{seoValue(item)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </DsDialog>
  );
};
