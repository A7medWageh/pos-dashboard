import React, { useEffect, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';
import { useApplicationDetail, useSaveApplication } from '../hooks/useApplications';
import { ApplicationFormData, ApplicationItem } from '../types/application.types';
import { DsSwitch } from './DsSwitch';
import { DsSelect } from './DsSelect';

export interface ApplicationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  application: ApplicationItem | null;
}

const EMPTY: ApplicationFormData = {
  titleAr: '',
  titleEn: '',
  slug: '',
  plan: 'free',
  isPublished: true,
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

export const ApplicationDialog: React.FC<ApplicationDialogProps> = ({
  isOpen,
  onClose,
  application,
}) => {
  const { lang } = useI18n();
  const isEdit = Boolean(application?.id);
  const [form, setForm] = useState<ApplicationFormData>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { data: detail } = useApplicationDetail(application?.id ?? null, isOpen && isEdit);
  const save = useSaveApplication();

  useEffect(() => {
    if (!isOpen) return;
    setErrors({});
    setForm(
      application
        ? {
            titleAr: application.titleAr,
            titleEn: application.titleEn,
            slug: application.slug,
            plan: application.plan,
            isPublished: application.isPublished,
          }
        : EMPTY
    );
  }, [isOpen, application]);

  useEffect(() => {
    const row = detail?.data;
    if (!isOpen || !row) return;
    setForm((current) => ({
      titleAr: row.titleAr || current.titleAr,
      titleEn: row.titleEn || current.titleEn,
      slug: row.slug || current.slug,
      plan: row.plan,
      isPublished: row.isPublished,
    }));
  }, [detail?.data, isOpen]);

  const update = <K extends keyof ApplicationFormData>(key: K, value: ApplicationFormData[K]) =>
    setForm((current) => ({ ...current, [key]: value }));

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.titleAr.trim()) next.titleAr = appT(lang, 'fieldRequired');
    if (!form.titleEn.trim()) next.titleEn = appT(lang, 'fieldRequired');
    if (!form.slug.trim()) next.slug = appT(lang, 'fieldRequired');
    else if (!/[A-Za-z]/.test(form.slug)) next.slug = appT(lang, 'englishRequired');
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    save.mutate(
      { id: isEdit ? application?.id : undefined, form },
      { onSuccess: onClose }
    );
  };

  return (
    <DsDialog isOpen={isOpen} onClose={onClose} maxWidth={560} persistent dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">
          {appT(lang, isEdit ? 'editApplication' : 'addApplication')}
        </h3>
        <button type="button" className="ds-dialog__close" aria-label={appT(lang, 'close')} onClick={onClose}>
          <CloseIcon />
        </button>
      </div>
      <form className="ds-dialog__form" onSubmit={submit} noValidate>
        <div className="ds-dialog__body">
          <div className="ds-row">
            <div className="ds-field">
              <label className="ds-label" htmlFor="app-title-ar">
                {appT(lang, 'titleAr')}
              </label>
              <input
                id="app-title-ar"
                className={`ds-control${errors.titleAr ? ' ds-control--error' : ''}`}
                value={form.titleAr}
                onChange={(event) => update('titleAr', event.target.value)}
                placeholder={appT(lang, 'placeholderAppTitle')}
              />
              {errors.titleAr ? <p className="ds-error">{errors.titleAr}</p> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label" htmlFor="app-title-en">
                {appT(lang, 'titleEn')}
              </label>
              <input
                id="app-title-en"
                className={`ds-control${errors.titleEn ? ' ds-control--error' : ''}`}
                value={form.titleEn}
                onChange={(event) => update('titleEn', event.target.value)}
                placeholder="e.g. Point of Sale"
                dir="ltr"
              />
              {errors.titleEn ? <p className="ds-error">{errors.titleEn}</p> : null}
            </div>
          </div>

          <div className="ds-row">
            <div className={`ds-field${isEdit ? ' feature-app-dialog__readonly' : ''}`}>
              <label className="ds-label" htmlFor="app-slug">
                {appT(lang, 'link')}
              </label>
              <input
                id="app-slug"
                className={`ds-control${errors.slug ? ' ds-control--error' : ''}`}
                value={form.slug}
                onChange={(event) => update('slug', event.target.value)}
                placeholder={appT(lang, 'placeholderAppSlug')}
                readOnly={isEdit}
                dir="ltr"
              />
              {errors.slug ? <p className="ds-error">{errors.slug}</p> : null}
            </div>
            <div className="ds-field">
              <label className="ds-label" htmlFor="app-plan">
                {appT(lang, 'selectPlan')}
              </label>
              <DsSelect
                id="app-plan"
                value={form.plan}
                onChange={(value) => update('plan', value)}
                options={[
                  { label: appT(lang, 'freePlan'), value: 'free' as const },
                  { label: appT(lang, 'premiumPlan'), value: 'premium' as const },
                ]}
              />
            </div>
          </div>

          <div className="ds-row">
            <div className="ds-field ds-field--full">
              <DsSwitch
                checked={form.isPublished}
                onChange={(checked) => update('isPublished', checked)}
                label={appT(lang, 'published')}
              />
            </div>
          </div>
        </div>

        <div className="ds-dialog__footer">
          <button type="button" className="ds-btn ds-btn--outline" onClick={onClose}>
            {appT(lang, 'cancel')}
          </button>
          <button type="submit" className="ds-btn ds-btn--primary" disabled={save.isPending}>
            {save.isPending ? appT(lang, 'loading') : appT(lang, 'save')}
          </button>
        </div>
      </form>
    </DsDialog>
  );
};
