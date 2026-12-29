import React, { useEffect, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';
import { useSavePackage } from '../hooks/useApplications';
import { ApplicationPackage, PackageFormData } from '../types/application.types';
import { DsSwitch } from './DsSwitch';
import { DsSelect } from './DsSelect';

export interface PackageDialogProps {
  isOpen: boolean;
  onClose: () => void;
  isEdit: boolean;
  packageableId: string | null;
  packageData: ApplicationPackage | null;
}

interface ItemForm {
  id?: string;
  titleAr: string;
  titleEn: string;
  slug: string;
  limit: string;
}

interface FormState {
  order: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  price: string;
  priceBeforeDiscount: string;
  period: 'month' | 'year';
  limit: string;
  isActive: boolean;
  isRecommended: boolean;
  isPremium: boolean;
  isBusiness: boolean;
  items: ItemForm[];
}

const blankItem = (): ItemForm => ({ titleAr: '', titleEn: '', slug: '', limit: '' });

const blankForm = (): FormState => ({
  order: '1',
  slug: '',
  titleAr: '',
  titleEn: '',
  descAr: '',
  descEn: '',
  price: '',
  priceBeforeDiscount: '',
  period: 'month',
  limit: '10',
  isActive: true,
  isRecommended: false,
  isPremium: false,
  isBusiness: false,
  items: [blankItem()],
});

const fromPackage = (pkg: ApplicationPackage): FormState => ({
  order: String(pkg.order ?? 1),
  slug: pkg.slug || '',
  titleAr: pkg.titleAr || '',
  titleEn: pkg.titleEn || '',
  descAr: pkg.descAr || '',
  descEn: pkg.descEn || '',
  price: pkg.price !== null && pkg.price !== undefined ? String(pkg.price) : '',
  priceBeforeDiscount:
    pkg.priceBeforeDiscount !== null && pkg.priceBeforeDiscount !== undefined
      ? String(pkg.priceBeforeDiscount)
      : '',
  period: pkg.period || 'month',
  limit: String(pkg.limit ?? pkg.items[0]?.limit ?? 10),
  isActive: pkg.isActive ?? true,
  isRecommended: Boolean(pkg.isRecommended),
  isPremium: Boolean(pkg.isPremium),
  isBusiness: Boolean(pkg.isBusiness),
  items:
    pkg.items.length > 0
      ? pkg.items.map((item) => ({
          id: item.id,
          titleAr: item.titleAr || '',
          titleEn: item.titleEn || '',
          slug: item.slug || '',
          limit: item.limit !== null && item.limit !== undefined ? String(item.limit) : '',
        }))
      : [blankItem()],
});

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

const PlusIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M6 2.5V9.5M2.5 6H9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TrashIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M11.0833 4.08333L10.5776 11.1662C10.5566 11.4605 10.4249 11.736 10.209 11.9371C9.99304 12.1382 9.70891 12.25 9.41383 12.25H4.58616C4.29108 12.25 4.00695 12.1382 3.79101 11.9371C3.57507 11.736 3.44336 11.4605 3.42241 11.1662L2.91666 4.08333M5.83333 6.41667V9.91667M8.16666 6.41667V9.91667M8.74999 4.08333V2.33333C8.74999 2.17862 8.68854 2.03025 8.57914 1.92085C8.46974 1.81146 8.32137 1.75 8.16666 1.75H5.83333C5.67862 1.75 5.53025 1.81146 5.42085 1.92085C5.31145 2.03025 5.24999 2.17862 5.24999 2.33333V4.08333M2.33333 4.08333H11.6667"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const hasEnglish = (value: string) => /[A-Za-z]/.test(value);

export const PackageDialog: React.FC<PackageDialogProps> = ({
  isOpen,
  onClose,
  isEdit,
  packageableId,
  packageData,
}) => {
  const { lang } = useI18n();
  const [form, setForm] = useState<FormState>(blankForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const save = useSavePackage();

  useEffect(() => {
    if (!isOpen) return;
    setErrors({});
    setForm(isEdit && packageData ? fromPackage(packageData) : blankForm());
  }, [isOpen, isEdit, packageData]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const updateItem = <K extends keyof ItemForm>(index: number, key: K, value: ItemForm[K]) =>
    setForm((current) => ({
      ...current,
      items: current.items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item
      ),
    }));

  const addItem = () =>
    setForm((current) => ({ ...current, items: [...current.items, blankItem()] }));

  const removeItem = (index: number) =>
    setForm((current) => {
      const items = current.items.filter((_, itemIndex) => itemIndex !== index);
      return { ...current, items: items.length === 0 ? [blankItem()] : items };
    });

  const validate = () => {
    const next: Record<string, string> = {};
    const required = appT(lang, 'fieldRequired');
    const english = appT(lang, 'englishRequired');

    if (!form.order.trim()) next.order = required;
    if (!form.slug.trim()) {
      if (!isEdit) next.slug = required;
    } else if (!hasEnglish(form.slug)) next.slug = english;
    if (!form.titleAr.trim()) next.titleAr = required;
    if (!form.titleEn.trim()) next.titleEn = required;
    if (!form.descAr.trim()) next.descAr = required;
    if (!form.descEn.trim()) next.descEn = required;
    if (!form.priceBeforeDiscount.trim()) next.priceBeforeDiscount = required;

    form.items.forEach((item, index) => {
      if ((item.titleEn.trim() || item.slug.trim()) && !item.titleAr.trim()) {
        next[`item-${index}`] = required;
      }
    });

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const payload: PackageFormData = {
      order: Number(form.order) || 1,
      slug: form.slug,
      titleAr: form.titleAr.trim(),
      titleEn: form.titleEn.trim(),
      descAr: form.descAr.trim(),
      descEn: form.descEn.trim(),
      price: form.price ? Number(form.price) : Number(form.priceBeforeDiscount || 0),
      priceBeforeDiscount: form.priceBeforeDiscount
        ? Number(form.priceBeforeDiscount)
        : Number(form.price || 0),
      period: form.period || 'month',
      limit: form.limit !== '' ? Number(form.limit) : null,
      isActive: form.isActive,
      isRecommended: form.isRecommended,
      isPremium: form.isPremium,
      isBusiness: form.isBusiness,
      isFreeTrial: null,
      items: form.items.map((item) => ({
        id: item.id,
        titleAr: item.titleAr.trim(),
        titleEn: item.titleEn.trim(),
        slug: item.slug,
        limit: item.limit !== '' ? Number(item.limit) : null,
      })),
    };

    save.mutate(
      {
        featureId: packageableId as string,
        form: payload,
        packageId: isEdit ? packageData?.id : undefined,
      },
      { onSuccess: onClose }
    );
  };

  return (
    <DsDialog isOpen={isOpen} onClose={onClose} maxWidth={784} persistent dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">{appT(lang, isEdit ? 'editPackage' : 'addNewPackage')}</h3>
        <button type="button" className="ds-dialog__close" aria-label={appT(lang, 'close')} onClick={onClose}>
          <CloseIcon />
        </button>
      </div>

      <form className="ds-dialog__form" onSubmit={submit} noValidate>
        <div className="ds-dialog__body">
          <div className="pkg-dialog__row">
            <div className="ds-field pkg-dialog__col--fixed">
              <label className="ds-label" htmlFor="pkg-order">
                {appT(lang, 'packageOrder')}
              </label>
              <input
                id="pkg-order"
                type="number"
                min="0"
                className={`ds-control${errors.order ? ' ds-control--error' : ''}`}
                value={form.order}
                onChange={(event) => update('order', event.target.value)}
              />
              {errors.order ? <p className="ds-error">{errors.order}</p> : null}
            </div>
            <div className="ds-field pkg-dialog__col">
              <label className="ds-label" htmlFor="pkg-slug">
                {appT(lang, 'link')}
              </label>
              <input
                id="pkg-slug"
                className={`ds-control${errors.slug ? ' ds-control--error' : ''}`}
                value={form.slug}
                onChange={(event) => update('slug', event.target.value)}
                placeholder={appT(lang, 'englishRequired')}
                dir="ltr"
              />
              {errors.slug ? <p className="ds-error">{errors.slug}</p> : null}
            </div>
          </div>

          <div className="pkg-dialog__row">
            <div className="ds-field pkg-dialog__col">
              <label className="ds-label" htmlFor="pkg-title-ar">
                {appT(lang, 'titleAr')}
              </label>
              <input
                id="pkg-title-ar"
                className={`ds-control${errors.titleAr ? ' ds-control--error' : ''}`}
                value={form.titleAr}
                onChange={(event) => update('titleAr', event.target.value)}
                placeholder="مثال: الباقة الأساسية"
              />
              {errors.titleAr ? <p className="ds-error">{errors.titleAr}</p> : null}
            </div>
            <div className="ds-field pkg-dialog__col">
              <label className="ds-label" htmlFor="pkg-title-en">
                {appT(lang, 'titleEn')}
              </label>
              <input
                id="pkg-title-en"
                className={`ds-control${errors.titleEn ? ' ds-control--error' : ''}`}
                value={form.titleEn}
                onChange={(event) => update('titleEn', event.target.value)}
                placeholder="e.g. Basic Plan"
                dir="ltr"
              />
              {errors.titleEn ? <p className="ds-error">{errors.titleEn}</p> : null}
            </div>
          </div>

          <div className="pkg-dialog__row">
            <div className="ds-field pkg-dialog__col">
              <label className="ds-label" htmlFor="pkg-desc-ar">
                {appT(lang, 'description')} ({appT(lang, 'arabic')})
              </label>
              <textarea
                id="pkg-desc-ar"
                className={`ds-control${errors.descAr ? ' ds-control--error' : ''}`}
                rows={2}
                value={form.descAr}
                onChange={(event) => update('descAr', event.target.value)}
                placeholder="وصف الباقة..."
              />
              {errors.descAr ? <p className="ds-error">{errors.descAr}</p> : null}
            </div>
            <div className="ds-field pkg-dialog__col">
              <label className="ds-label" htmlFor="pkg-desc-en">
                {appT(lang, 'description')} ({appT(lang, 'english')})
              </label>
              <textarea
                id="pkg-desc-en"
                className={`ds-control${errors.descEn ? ' ds-control--error' : ''}`}
                rows={2}
                value={form.descEn}
                onChange={(event) => update('descEn', event.target.value)}
                placeholder="Package description..."
                dir="ltr"
              />
              {errors.descEn ? <p className="ds-error">{errors.descEn}</p> : null}
            </div>
          </div>

          <div className="pkg-dialog__row">
            <div className="ds-field pkg-dialog__col">
              <label className="ds-label" htmlFor="pkg-price-before">
                {appT(lang, 'originalPrice')}
              </label>
              <input
                id="pkg-price-before"
                type="number"
                className={`ds-control${errors.priceBeforeDiscount ? ' ds-control--error' : ''}`}
                value={form.priceBeforeDiscount}
                onChange={(event) => update('priceBeforeDiscount', event.target.value)}
                placeholder="0"
              />
              {errors.priceBeforeDiscount ? (
                <p className="ds-error">{errors.priceBeforeDiscount}</p>
              ) : null}
            </div>
            <div className="ds-field pkg-dialog__col">
              <label className="ds-label" htmlFor="pkg-price">
                {appT(lang, 'discountedPrice')}
              </label>
              <input
                id="pkg-price"
                type="number"
                className="ds-control"
                value={form.price}
                onChange={(event) => update('price', event.target.value)}
                placeholder="0"
              />
            </div>
            <div className="ds-field pkg-dialog__col">
              <label className="ds-label" htmlFor="pkg-period">
                {appT(lang, 'periodTime')}
              </label>
              <DsSelect
                id="pkg-period"
                value={form.period}
                onChange={(value) => update('period', value)}
                options={[
                  { label: appT(lang, 'monthly'), value: 'month' as const },
                  { label: appT(lang, 'yearly'), value: 'year' as const },
                ]}
              />
            </div>
            <div className="ds-field pkg-dialog__col">
              <label className="ds-label" htmlFor="pkg-limit">
                {appT(lang, 'allowedLimit')}
              </label>
              <input
                id="pkg-limit"
                type="number"
                className="ds-control"
                value={form.limit}
                onChange={(event) => update('limit', event.target.value)}
                placeholder="10"
              />
            </div>
          </div>

          <div className="pkg-dialog__row pkg-dialog__row--status">
            <div className="ds-field pkg-dialog__col--fixed">
              <label className="ds-label" htmlFor="pkg-status">
                {appT(lang, 'status')}
              </label>
              <DsSelect
                id="pkg-status"
                value={form.isActive ? '1' : '0'}
                onChange={(value) => update('isActive', value === '1')}
                options={[
                  { label: appT(lang, 'active'), value: '1' },
                  { label: appT(lang, 'inactive'), value: '0' },
                ]}
              />
            </div>
            <div className="pkg-dialog__switches">
              <DsSwitch
                checked={form.isRecommended}
                onChange={(checked) => update('isRecommended', checked)}
                label={appT(lang, 'recommended')}
              />
              <DsSwitch
                checked={form.isPremium}
                onChange={(checked) => update('isPremium', checked)}
                label={appT(lang, 'featured')}
              />
              {packageableId ? null : (
                <DsSwitch
                  checked={form.isBusiness}
                  onChange={(checked) => update('isBusiness', checked)}
                  label={appT(lang, 'isBusinessPackage')}
                />
              )}
            </div>
          </div>

          <div className="pkg-dialog__items">
            <div className="pkg-dialog__items-header">
              <span className="ds-dialog__section-title">{appT(lang, 'packageItems')}</span>
              <button type="button" className="ds-btn ds-btn--outline ds-btn--sm" onClick={addItem}>
                <PlusIcon />
                <span>{appT(lang, 'addItem')}</span>
              </button>
            </div>
            <div className="pkg-dialog__items-list">
              {form.items.map((item, index) => (
                <div key={index} className="pkg-dialog__item">
                  <div className="pkg-dialog__item-header">
                    <span className="pkg-dialog__item-num">
                      {appT(lang, 'item')} {index + 1}
                    </span>
                    <button
                      type="button"
                      className="pkg-dialog__item-remove"
                      aria-label={appT(lang, 'delete')}
                      onClick={() => removeItem(index)}
                    >
                      <TrashIcon />
                    </button>
                  </div>
                  <div className="pkg-dialog__row">
                    <div className="ds-field pkg-dialog__col">
                      <input
                        className={`ds-control${errors[`item-${index}`] ? ' ds-control--error' : ''}`}
                        value={item.titleAr}
                        onChange={(event) => updateItem(index, 'titleAr', event.target.value)}
                        placeholder={appT(lang, 'itemTitleAr')}
                      />
                      {errors[`item-${index}`] ? (
                        <p className="ds-error">{errors[`item-${index}`]}</p>
                      ) : null}
                    </div>
                    <div className="ds-field pkg-dialog__col">
                      <input
                        className="ds-control"
                        value={item.titleEn}
                        onChange={(event) => updateItem(index, 'titleEn', event.target.value)}
                        placeholder={appT(lang, 'itemTitleEn')}
                        dir="ltr"
                      />
                    </div>
                  </div>
                  <div className="pkg-dialog__row">
                    <div className="ds-field pkg-dialog__col">
                      <input
                        className="ds-control"
                        value={item.slug}
                        onChange={(event) => updateItem(index, 'slug', event.target.value)}
                        placeholder={appT(lang, 'itemSlugOptional')}
                        dir="ltr"
                      />
                    </div>
                    <div className="ds-field pkg-dialog__col--fixed">
                      <input
                        type="number"
                        min="1"
                        className="ds-control"
                        value={item.limit}
                        onChange={(event) => updateItem(index, 'limit', event.target.value)}
                        placeholder={`${appT(lang, 'limit')} (${form.limit || '-'})`}
                        title={appT(lang, 'limit')}
                        dir="ltr"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="ds-dialog__footer">
          <button type="button" className="ds-btn ds-btn--outline" onClick={onClose}>
            {appT(lang, 'cancel')}
          </button>
          <button type="submit" className="ds-btn ds-btn--primary" disabled={save.isPending}>
            {save.isPending
              ? appT(lang, 'loading')
              : appT(lang, isEdit ? 'saveChanges' : 'savePackage')}
          </button>
        </div>
      </form>
    </DsDialog>
  );
};
