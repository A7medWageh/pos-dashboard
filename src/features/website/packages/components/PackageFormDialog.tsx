import React, { useEffect, useMemo, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { DsSelect } from '@/components/ui/DsSelect';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import {
  usePackageFeatureSlugs,
  useSaveWebsitePackage,
  useSyncPackageOrder,
} from '../hooks/useWebsitePackages';
import {
  LocalizedText,
  PackageItemFormValue,
  WebsitePackageFormValues,
  WebsitePackageRow,
} from '../types/websitePackage.types';

export interface PackageFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  packageData: WebsitePackageRow | null;
  packageableId: number | null;
  onSaved: () => void;
}

interface ItemErrors {
  slug?: string;
  titleAr?: string;
  titleEn?: string;
  limit?: string;
}

interface FormErrors {
  slug?: string;
  order?: string;
  titleAr?: string;
  titleEn?: string;
  descriptionAr?: string;
  descriptionEn?: string;
  priceBeforeDiscount?: string;
  period?: string;
  businessAr?: string;
  businessEn?: string;
  packageItems: ItemErrors[];
}

const emptyItem = (): PackageItemFormValue => ({
  titleAr: '',
  titleEn: '',
  slug: '',
  limit: null,
});

const emptyValues = (): WebsitePackageFormValues => ({
  slug: '',
  order: null,
  titleAr: '',
  titleEn: '',
  descriptionAr: '',
  descriptionEn: '',
  businessDescriptionAr: '',
  businessDescriptionEn: '',
  price: '',
  priceBeforeDiscount: '',
  period: 'month',
  isActive: true,
  isRecommended: false,
  isBusiness: false,
  isPremium: false,
  isFreeTrial: false,
  discount: false,
  packageItems: [emptyItem()],
});

const emptyErrors = (): FormErrors => ({ packageItems: [] });

const asBool = (value: unknown): boolean => {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    return ['1', 'true', 'yes', 'y'].includes(normalized);
  }
  return Boolean(value);
};

const asText = (value: LocalizedText, lang: 'ar' | 'en'): string => {
  if (!value) return '';
  if (typeof value === 'string') return lang === 'ar' ? value : '';
  return value[lang] ?? '';
};

const rowToValues = (row: WebsitePackageRow): WebsitePackageFormValues => {
  const translation = row.translation ?? {};
  const title = translation.title ?? row.title;
  const description = translation.description ?? row.description;
  const rows = row.package_items ?? row.items ?? [];
  const items: PackageItemFormValue[] = rows.length
    ? rows.map((item) => ({
        titleAr: asText(item.title, 'ar') || asText(item.translation?.title, 'ar'),
        titleEn: asText(item.title, 'en') || asText(item.translation?.title, 'en'),
        slug: item.slug ?? '',
        limit: item.limit ?? null,
      }))
    : [emptyItem()];

  const order =
    row.order !== '' && row.order !== null && row.order !== undefined ? Number(row.order) : null;
  const price = row.price != null ? String(row.price) : '';
  const before = row.price_before_discount != null ? String(row.price_before_discount) : '';

  return {
    slug: row.slug ?? '',
    order,
    titleAr: asText(title, 'ar') || (typeof row.title === 'string' ? row.title : row.title?.ar) || '',
    titleEn: asText(title, 'en') || (typeof row.title === 'object' ? row.title?.en ?? '' : ''),
    descriptionAr:
      asText(description, 'ar') ||
      (typeof row.description === 'string' ? row.description : row.description?.ar) ||
      '',
    descriptionEn:
      asText(description, 'en') ||
      (typeof row.description === 'object' ? row.description?.en ?? '' : ''),
    businessDescriptionAr: asText(translation.business_description, 'ar'),
    businessDescriptionEn: asText(translation.business_description, 'en'),
    price,
    priceBeforeDiscount: before || price,
    period: row.period === 'year' ? 'year' : 'month',
    isActive: asBool(row.is_active),
    isRecommended: asBool(row.is_recommended),
    isBusiness: asBool(row.is_business),
    isPremium: asBool(row.is_premium),
    isFreeTrial: asBool(row.is_free_trial),
    discount: Boolean(price && before && price !== before),
    packageItems: items,
  };
};

const sanitizeMoney = (raw: string): string => {
  let next = raw.replace(/[^0-9.]/g, '');
  if (next.includes('.')) {
    const [whole, ...rest] = next.split('.');
    next = `${whole}.${(rest.join('') ?? '').slice(0, 2)}`;
  }
  return next;
};

const SERVER_FIELD_MAP: Record<string, Exclude<keyof FormErrors, 'packageItems'>> = {
  slug: 'slug',
  order: 'order',
  price: 'priceBeforeDiscount',
  price_before_discount: 'priceBeforeDiscount',
  period: 'period',
  'title.ar': 'titleAr',
  'title.en': 'titleEn',
  'description.ar': 'descriptionAr',
  'description.en': 'descriptionEn',
  'business_description.ar': 'businessAr',
  'business_description.en': 'businessEn',
};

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

const PlusIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M6 2.5V9.5M2.5 6H9.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const RemoveIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path
      d="M9 3L3 9M3 3L9 9"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

const CheckIcon: React.FC = () => (
  <svg
    width="10"
    height="8"
    viewBox="0 0 10 8"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M1 4.2L3.5 6.7L9 1"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PackageFormDialog: React.FC<PackageFormDialogProps> = ({
  isOpen,
  onClose,
  packageData,
  packageableId,
  onSaved,
}) => {
  const { lang } = useI18n();
  const { success, error: toastError } = useToast();
  const t = (key: string) => translateKey(lang, key);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const [values, setValues] = useState<WebsitePackageFormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>(emptyErrors);
  const [saving, setSaving] = useState(false);
  const [originalOrder, setOriginalOrder] = useState<number | null>(null);

  const saveMutation = useSaveWebsitePackage();
  const syncOrder = useSyncPackageOrder();
  const featureQuery = usePackageFeatureSlugs(isOpen);
  const features = featureQuery.data ?? [];

  const isEditing = Boolean(packageData?.id);

  useEffect(() => {
    if (!isOpen) return;
    if (packageData) {
      const next = rowToValues(packageData);
      setValues(next);
      setOriginalOrder(
        next.order !== '' && next.order !== null ? Number(next.order) : null
      );
    } else {
      setValues(emptyValues());
      setOriginalOrder(null);
    }
    setErrors(emptyErrors());
  }, [isOpen, packageData]);

  const featureOptions = useMemo(
    () =>
      features.map((feature) => ({
        value: feature.slug,
        label: feature.name ?? feature.slug,
      })),
    [features]
  );

  const limitEnabled = (slug: string): boolean =>
    Boolean(features.find((feature) => feature.slug === slug)?.has_limit_options);

  const update = <K extends keyof WebsitePackageFormValues>(
    key: K,
    value: WebsitePackageFormValues[K]
  ) => {
    setValues((current) => ({ ...current, [key]: value }));
    const field = {
      slug: 'slug',
      order: 'order',
      titleAr: 'titleAr',
      titleEn: 'titleEn',
      descriptionAr: 'descriptionAr',
      descriptionEn: 'descriptionEn',
      priceBeforeDiscount: 'priceBeforeDiscount',
      period: 'period',
      businessDescriptionAr: 'businessAr',
      businessDescriptionEn: 'businessEn',
    }[key as string] as Exclude<keyof FormErrors, 'packageItems'> | undefined;
    if (field) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  };

  const updateItem = (index: number, patch: Partial<PackageItemFormValue>) => {
    setValues((current) => ({
      ...current,
      packageItems: current.packageItems.map((item, position) =>
        position === index ? { ...item, ...patch } : item
      ),
    }));
    setErrors((current) => {
      const nextItems = [...current.packageItems];
      const itemErrors = { ...(nextItems[index] ?? {}) };
      if ('slug' in patch) delete itemErrors.slug;
      if ('titleAr' in patch) delete itemErrors.titleAr;
      if ('titleEn' in patch) delete itemErrors.titleEn;
      if ('limit' in patch) delete itemErrors.limit;
      if (Object.keys(itemErrors).length) nextItems[index] = itemErrors;
      else delete nextItems[index];
      return { ...current, packageItems: nextItems };
    });
  };

  const addItem = () => {
    setValues((current) => ({
      ...current,
      packageItems: [...current.packageItems, emptyItem()],
    }));
  };

  const removeItem = (index: number) => {
    setValues((current) => {
      const next = current.packageItems.filter((_, position) => position !== index);
      return {
        ...current,
        packageItems: next.length ? next : [emptyItem()],
      };
    });
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const required = t('field_required');
    const next: FormErrors = { packageItems: [] };
    let valid = true;

    if (!values.slug.trim()) {
      next.slug = required;
      valid = false;
    } else if (!/^[0-9A-Z_-]*$/i.test(values.slug)) {
      next.slug = t('char_validation');
      valid = false;
    }

    if (values.order !== '' && values.order !== null && values.order !== undefined) {
      const numericOrder = Number(values.order);
      if (!Number.isInteger(numericOrder) || numericOrder < 0) {
        next.order = t('order_min_validation');
        valid = false;
      }
    }

    if (!values.titleAr.trim()) {
      next.titleAr = required;
      valid = false;
    }
    if (!values.titleEn.trim()) {
      next.titleEn = required;
      valid = false;
    }
    if (!values.descriptionAr.trim()) {
      next.descriptionAr = required;
      valid = false;
    }
    if (!values.descriptionEn.trim()) {
      next.descriptionEn = required;
      valid = false;
    }
    if (!values.isBusiness && !values.priceBeforeDiscount) {
      next.priceBeforeDiscount = required;
      valid = false;
    }
    if (!values.period) {
      next.period = required;
      valid = false;
    }
    if (values.isBusiness) {
      if (!values.businessDescriptionAr.trim()) {
        next.businessAr = required;
        valid = false;
      }
      if (!values.businessDescriptionEn.trim()) {
        next.businessEn = required;
        valid = false;
      }
    }

    if (!values.isBusiness) {
      next.packageItems = values.packageItems.map((item) => {
        const itemErrors: ItemErrors = {};
        if (!item.slug) {
          itemErrors.slug = required;
          valid = false;
        }
        if (!item.titleAr.trim()) {
          itemErrors.titleAr = required;
          valid = false;
        }
        if (!item.titleEn.trim()) {
          itemErrors.titleEn = required;
          valid = false;
        }
        if (limitEnabled(item.slug) && (item.limit === null || item.limit === '')) {
          itemErrors.limit = required;
          valid = false;
        }
        return itemErrors;
      });
    }

    setErrors(next);
    if (!valid) return;

    setSaving(true);
    try {
      const message = await saveMutation.mutateAsync({
        id: isEditing ? packageData?.id ?? null : null,
        values,
        packageableId,
      });
      success(message || t(isEditing ? 'saved_successfully' : 'added_successfully'));

      const numericOrder =
        values.order !== '' && values.order !== null && values.order !== undefined
          ? Number(values.order)
          : null;
      if (numericOrder !== null && numericOrder !== originalOrder) {
        try {
          await syncOrder.mutateAsync({
            id: isEditing ? Number(packageData?.id) : null,
            order: numericOrder,
            slug: values.slug.trim(),
          });
        } catch (caught) {
          console.error('Failed to sync package order', caught);
        }
      }

      onClose();
      onSaved();
    } catch (caught) {
      const response = (
        caught as {
          response?: {
            data?: { message?: string; body?: Record<string, unknown> };
          };
          message?: string;
        } | null
      )?.response;
      toastError(
        response?.data?.message ||
          (caught as { message?: string } | null)?.message ||
          t('something_went_wrong')
      );
      const body = response?.data?.body;
      if (body && typeof body === 'object') {
        setErrors((current) => {
          const mapped: FormErrors = { ...current };
          Object.entries(body).forEach(([key, value]) => {
            const field = SERVER_FIELD_MAP[key];
            if (!field) return;
            mapped[field] = Array.isArray(value) ? String(value[0]) : String(value);
          });
          return mapped;
        });
      }
    } finally {
      setSaving(false);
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
        <h3 className="ds-dialog__title">
          {isEditing ? t('edit_package') : t('add_package')}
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
          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">
                {t('slug')} <span className="ds-required">*</span>
              </label>
              <input
                className="ds-control"
                dir="ltr"
                placeholder={t('englishRequired')}
                value={values.slug}
                onChange={(event) => update('slug', event.target.value)}
              />
              {errors.slug ? <span className="ds-error">{errors.slug}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">{t('order')}</label>
              <input
                className="ds-control"
                type="number"
                min={0}
                placeholder="1"
                value={values.order === null ? '' : String(values.order)}
                onChange={(event) =>
                  update('order', event.target.value === '' ? null : event.target.value)
                }
              />
              {errors.order ? <span className="ds-error">{errors.order}</span> : null}
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">
                {t('title_ar')} <span className="ds-required">*</span>
              </label>
              <input
                className="ds-control"
                placeholder={t('enter_title_ar')}
                value={values.titleAr}
                onChange={(event) => update('titleAr', event.target.value)}
              />
              {errors.titleAr ? <span className="ds-error">{errors.titleAr}</span> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">
                {t('title_en')} <span className="ds-required">*</span>
              </label>
              <input
                className="ds-control"
                dir="ltr"
                placeholder={t('enter_title_en')}
                value={values.titleEn}
                onChange={(event) => update('titleEn', event.target.value)}
              />
              {errors.titleEn ? <span className="ds-error">{errors.titleEn}</span> : null}
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label">
                {t('description_ar')} <span className="ds-required">*</span>
              </label>
              <textarea
                className="ds-control"
                rows={2}
                placeholder={t('enter_description_ar')}
                value={values.descriptionAr}
                onChange={(event) => update('descriptionAr', event.target.value)}
              />
              {errors.descriptionAr ? (
                <span className="ds-error">{errors.descriptionAr}</span>
              ) : null}
            </div>
            <div className="ds-field">
              <label className="ds-label">
                {t('description_en')} <span className="ds-required">*</span>
              </label>
              <textarea
                className="ds-control"
                dir="ltr"
                rows={2}
                placeholder={t('enter_description_en')}
                value={values.descriptionEn}
                onChange={(event) => update('descriptionEn', event.target.value)}
              />
              {errors.descriptionEn ? (
                <span className="ds-error">{errors.descriptionEn}</span>
              ) : null}
            </div>
          </div>

          {!values.isBusiness ? (
            <div className="ds-panel pkg-form__pricing">
              <div className="pkg-form__pricing-row">
                <div className="ds-field">
                  <label className="ds-label">
                    {t('price')} <span className="ds-required">*</span>
                  </label>
                  <input
                    className="ds-control"
                    placeholder="0"
                    value={values.priceBeforeDiscount}
                    onChange={(event) =>
                      update('priceBeforeDiscount', sanitizeMoney(event.target.value))
                    }
                  />
                  {errors.priceBeforeDiscount ? (
                    <span className="ds-error">{errors.priceBeforeDiscount}</span>
                  ) : null}
                </div>

                {values.discount ? (
                  <div className="ds-field">
                    <label className="ds-label">{t('price_after_discount')}</label>
                    <input
                      className="ds-control"
                      placeholder="—"
                      value={values.price}
                      onChange={(event) => update('price', sanitizeMoney(event.target.value))}
                    />
                  </div>
                ) : null}

                <div className="ds-field pkg-form__switch-cell">
                  <div className="pkg-form__switch-item">
                    <span className="pkg-form__switch-label">{t('add_discount')}</span>
                    <label className="pkg-form__switch">
                      <input
                        type="checkbox"
                        checked={values.discount}
                        onChange={(event) => update('discount', event.target.checked)}
                      />
                      <span className="pkg-form__slider" />
                    </label>
                  </div>
                </div>

                <div className="ds-field">
                  <label className="ds-label">
                    {t('period')} <span className="ds-required">*</span>
                  </label>
                  <DsSelect
                    value={values.period}
                    options={[
                      { value: 'month', label: t('month') },
                      { value: 'year', label: t('year') },
                    ]}
                    onChange={(next) => update('period', next === 'year' ? 'year' : 'month')}
                    dir={dir}
                  />
                  {errors.period ? <span className="ds-error">{errors.period}</span> : null}
                </div>
              </div>
            </div>
          ) : null}

          <div className="ds-panel pkg-form__status-bar">
            <label className="pkg-form__checkbox-item" htmlFor="pkg-active-checkbox">
              <input
                id="pkg-active-checkbox"
                type="checkbox"
                className="pkg-form__checkbox-input"
                checked={values.isActive}
                onChange={(event) => update('isActive', event.target.checked)}
              />
              <span className="pkg-form__checkbox-box">
                {values.isActive ? <CheckIcon /> : null}
              </span>
              <span className="pkg-form__checkbox-label">{t('is_package_active')}</span>
            </label>

            <div className="pkg-form__switch-item">
              <span className="pkg-form__switch-label">{t('is_recommanded')}</span>
              <label className="pkg-form__switch">
                <input
                  type="checkbox"
                  checked={values.isRecommended}
                  onChange={(event) => update('isRecommended', event.target.checked)}
                />
                <span className="pkg-form__slider" />
              </label>
            </div>

            {packageableId === null ? (
              <div className="pkg-form__switch-item">
                <span className="pkg-form__switch-label">{t('is_business_package')}</span>
                <label className="pkg-form__switch">
                  <input
                    type="checkbox"
                    checked={values.isBusiness}
                    onChange={(event) => update('isBusiness', event.target.checked)}
                  />
                  <span className="pkg-form__slider" />
                </label>
              </div>
            ) : null}

            <div className="pkg-form__switch-item">
              <span className="pkg-form__switch-label">{t('is_premium')}</span>
              <label className="pkg-form__switch">
                <input
                  type="checkbox"
                  checked={values.isPremium}
                  onChange={(event) => update('isPremium', event.target.checked)}
                />
                <span className="pkg-form__slider" />
              </label>
            </div>
          </div>

          {values.isBusiness ? (
            <div className="pkg-form__business">
              <h5 className="ds-dialog__section-title pkg-form__business-title">
                {t('business_description')}
              </h5>
              <div className="ds-row">
                <div className="ds-field">
                  <label className="ds-label">
                    {t('business_description_ar')} <span className="ds-required">*</span>
                  </label>
                  <textarea
                    className="ds-control"
                    rows={2}
                    value={values.businessDescriptionAr}
                    onChange={(event) => update('businessDescriptionAr', event.target.value)}
                  />
                  {errors.businessAr ? (
                    <span className="ds-error">{errors.businessAr}</span>
                  ) : null}
                </div>
                <div className="ds-field">
                  <label className="ds-label">
                    {t('business_description_en')} <span className="ds-required">*</span>
                  </label>
                  <textarea
                    className="ds-control"
                    dir="ltr"
                    rows={2}
                    value={values.businessDescriptionEn}
                    onChange={(event) => update('businessDescriptionEn', event.target.value)}
                  />
                  {errors.businessEn ? (
                    <span className="ds-error">{errors.businessEn}</span>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          {!values.isBusiness ? (
            <div className="pkg-form__items">
              <div className="pkg-form__items-header">
                <span className="ds-dialog__section-title">{t('package_items')}</span>
                <button
                  type="button"
                  className="ds-btn ds-btn--outline ds-btn--sm"
                  onClick={addItem}
                >
                  <PlusIcon />
                  <span>{t('add_item')}</span>
                </button>
              </div>

              <div className="pkg-form__items-list">
                {values.packageItems.map((item, index) => {
                  const itemErrors = errors.packageItems[index] ?? {};
                  return (
                    <div className="pkg-form__item" key={index}>
                      <div className="pkg-form__item-top">
                        <span className="pkg-form__item-index">
                          {t('item')} {index + 1}
                        </span>
                        <button
                          type="button"
                          className="pkg-form__item-remove"
                          title={t('remove')}
                          onClick={() => removeItem(index)}
                        >
                          <RemoveIcon />
                        </button>
                      </div>

                      <div className="pkg-form__item-grid">
                        {packageableId !== null ? (
                          <div className="ds-field">
                            <label className="ds-label pkg-form__label-sm">
                              {t('slug')} <span className="ds-required">*</span>
                            </label>
                            <input
                              className="ds-control"
                              value={item.slug}
                              onChange={(event) =>
                                updateItem(index, { slug: event.target.value })
                              }
                            />
                            {itemErrors.slug ? (
                              <span className="ds-error">{itemErrors.slug}</span>
                            ) : null}
                          </div>
                        ) : (
                          <div className="ds-field">
                            <label className="ds-label pkg-form__label-sm">
                              {t('feature_slug')} <span className="ds-required">*</span>
                            </label>
                            <DsSelect
                              value={item.slug}
                              options={featureOptions}
                              onChange={(next) => updateItem(index, { slug: next })}
                              placeholder={t('select_feature')}
                              hasError={Boolean(itemErrors.slug)}
                              dir={dir}
                            />
                            {itemErrors.slug ? (
                              <span className="ds-error">{itemErrors.slug}</span>
                            ) : null}
                          </div>
                        )}

                        <div className="ds-field">
                          <label className="ds-label pkg-form__label-sm">
                            {t('title_ar')} <span className="ds-required">*</span>
                          </label>
                          <input
                            className="ds-control"
                            placeholder={t('enter_title_ar')}
                            value={item.titleAr}
                            onChange={(event) =>
                              updateItem(index, { titleAr: event.target.value })
                            }
                          />
                          {itemErrors.titleAr ? (
                            <span className="ds-error">{itemErrors.titleAr}</span>
                          ) : null}
                        </div>

                        <div className="ds-field">
                          <label className="ds-label pkg-form__label-sm">
                            {t('title_en')} <span className="ds-required">*</span>
                          </label>
                          <input
                            className="ds-control"
                            dir="ltr"
                            placeholder={t('enter_title_en')}
                            value={item.titleEn}
                            onChange={(event) =>
                              updateItem(index, { titleEn: event.target.value })
                            }
                          />
                          {itemErrors.titleEn ? (
                            <span className="ds-error">{itemErrors.titleEn}</span>
                          ) : null}
                        </div>
                      </div>

                      {limitEnabled(item.slug) ? (
                        <div className="pkg-form__item-limit">
                          <div className="ds-field" style={{ maxWidth: 220 }}>
                            <label className="ds-label pkg-form__label-sm">
                              {t('limit')} <span className="ds-required">*</span>
                            </label>
                            <input
                              className="ds-control"
                              type="number"
                              placeholder="1"
                              value={item.limit === null ? '' : String(item.limit)}
                              onChange={(event) => {
                                const numeric = Number(event.target.value);
                                updateItem(index, {
                                  limit: numeric <= 0 ? 1 : event.target.value,
                                });
                              }}
                            />
                            {itemErrors.limit ? (
                              <span className="ds-error">{itemErrors.limit}</span>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>

        <div className="ds-dialog__footer">
          <button
            type="button"
            className="ds-btn ds-btn--outline"
            disabled={saving}
            onClick={onClose}
          >
            {t('cancel')}
          </button>
          <button type="submit" className="ds-btn ds-btn--primary" disabled={saving}>
            {saving ? <span className="ds-spinner ds-spinner--sm" /> : null}
            <span>{isEditing ? t('confirm') : t('save')}</span>
          </button>
        </div>
      </form>
    </DsDialog>
  );
};
