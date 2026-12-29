import React, { useEffect, useState } from 'react';
import { DsDialog } from '@/components/ui/DsDialog';
import { useToast } from '@/components/feedback/Toast';
import { tr } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { featureService } from '../services/featureService';
import {
  AdvantageFieldErrors,
  AdvantageFormValues,
  WebsiteFeature,
} from '../types/feature.types';
import { AdvantageIconPicker } from './AdvantageIconPicker';

const CLOSE_ICON = (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const EMPTY_FORM: AdvantageFormValues = {
  slug: '',
  icon: '',
  titleAr: '',
  titleEn: '',
  descriptionAr: '',
  descriptionEn: '',
  points: [],
};

function fromAdvantage(advantage: WebsiteFeature): AdvantageFormValues {
  return {
    slug: advantage.slug,
    icon: advantage.icon,
    titleAr: advantage.titleAr,
    titleEn: advantage.titleEn,
    descriptionAr: advantage.descriptionAr,
    descriptionEn: advantage.descriptionEn,
    points: [...advantage.points],
  };
}

function isSlugValid(slug: string): boolean {
  return /^[0-9A-Z_-]*$/i.test(slug);
}

function serverFieldErrors(error: unknown): AdvantageFieldErrors {
  const body = (error as { body?: unknown } | null)?.body;
  if (!body || typeof body !== 'object') return {};
  const errors: AdvantageFieldErrors = {};
  Object.entries(body as Record<string, unknown>).forEach(([key, value]) => {
    const message = Array.isArray(value) ? value[0] : value;
    if (typeof message === 'string') {
      errors[key as keyof AdvantageFieldErrors] = message;
    }
  });
  return errors;
}

export interface AdvantageAddEditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  advantage: WebsiteFeature | null;
  onSaved: () => void;
}

export const AdvantageAddEditDialog: React.FC<AdvantageAddEditDialogProps> = ({
  isOpen,
  onClose,
  advantage,
  onSaved,
}) => {
  const { lang } = useI18n();
  const { success, error: toastError } = useToast();
  const isEdit = Boolean(advantage?.slug);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<AdvantageFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<AdvantageFieldErrors>({});
  const [pointInput, setPointInput] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setForm(advantage ? fromAdvantage(advantage) : EMPTY_FORM);
    setErrors({});
    setPointInput('');
    setSaving(false);
  }, [isOpen, advantage]);

  const patch = (values: Partial<AdvantageFormValues>) => {
    setForm((current) => ({ ...current, ...values }));
  };

  const addPoint = () => {
    const value = pointInput.trim();
    if (!value) return;
    setForm((current) => ({ ...current, points: [...current.points, value] }));
    setPointInput('');
  };

  const removePoint = (index: number) => {
    setForm((current) => ({
      ...current,
      points: current.points.filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const validate = (): boolean => {
    const nextErrors: AdvantageFieldErrors = {};
    let valid = true;
    const slug = form.slug.trim();
    if (!slug) {
      nextErrors.slug = tr('هذا الحقل مطلوب');
      valid = false;
    } else if (!isSlugValid(slug)) {
      nextErrors.slug = tr('جميع الرموز غير صالحة');
      valid = false;
    }
    if (!form.icon.trim()) {
      nextErrors.icon = tr('هذا الحقل مطلوب');
      valid = false;
    }
    if (!form.titleAr.trim()) {
      nextErrors.title_ar = tr('هذا الحقل مطلوب');
      valid = false;
    }
    if (!form.titleEn.trim()) {
      nextErrors.title_en = tr('هذا الحقل مطلوب');
      valid = false;
    }
    if (!form.descriptionAr.trim()) {
      nextErrors.description_ar = tr('هذا الحقل مطلوب');
      valid = false;
    }
    if (!form.descriptionEn.trim()) {
      nextErrors.description_en = tr('هذا الحقل مطلوب');
      valid = false;
    }
    setErrors(nextErrors);
    return valid;
  };

  const submit = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const message = advantage
        ? await featureService.updateFeature(advantage.slug, form)
        : await featureService.createFeature(form);
      success(message || tr('success'));
      onClose();
      onSaved();
    } catch (caught) {
      const apiMessage =
        (caught as { message?: string } | null)?.message || tr('حدث خطأ ما');
      toastError(apiMessage);
      setErrors(serverFieldErrors(caught));
    } finally {
      setSaving(false);
    }
  };

  const controlClass = (hasError: boolean) =>
    `ds-control${hasError ? ' ds-control--error' : ''}`;

  return (
    <DsDialog
      isOpen={isOpen}
      onClose={onClose}
      maxWidth={588}
      persistent
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="ds-dialog__header">
        <h3 className="ds-dialog__title">
          {isEdit ? tr('تعديل ميزة') : tr('إضافة ميزة')}
        </h3>
        <button type="button" className="ds-dialog__close" aria-label={tr('إغلاق')} onClick={onClose}>
          {CLOSE_ICON}
        </button>
      </div>

      <div className="ds-dialog__body">
        <div className="ds-row">
          <div className="ds-field">
            <label className="ds-label">{tr('الرابط')}</label>
            <input
              type="text"
              placeholder="fast-delivery"
              className={controlClass(Boolean(errors.slug))}
              dir="ltr"
              value={form.slug}
              onChange={(event) => patch({ slug: event.target.value })}
            />
            {errors.slug ? <span className="ds-error">{errors.slug}</span> : null}
          </div>
          <div className="ds-field">
            <label className="ds-label">{tr('الأيقونة')}</label>
            <AdvantageIconPicker
              value={form.icon}
              onChange={(value) => patch({ icon: value })}
              hasError={Boolean(errors.icon)}
            />
            {errors.icon ? <span className="ds-error">{errors.icon}</span> : null}
          </div>
        </div>

        <div className="ds-row">
          <div className="ds-field">
            <label className="ds-label">{tr('العنوان بالعربي')}</label>
            <input
              type="text"
              placeholder={tr('العنوان بالعربي')}
              className={controlClass(Boolean(errors.title_ar))}
              value={form.titleAr}
              onChange={(event) => patch({ titleAr: event.target.value })}
            />
            {errors.title_ar ? <span className="ds-error">{errors.title_ar}</span> : null}
          </div>
          <div className="ds-field">
            <label className="ds-label">{tr('العنوان بالإنجليزي')}</label>
            <input
              type="text"
              placeholder={tr('العنوان بالإنجليزي')}
              className={controlClass(Boolean(errors.title_en))}
              dir="ltr"
              value={form.titleEn}
              onChange={(event) => patch({ titleEn: event.target.value })}
            />
            {errors.title_en ? <span className="ds-error">{errors.title_en}</span> : null}
          </div>
        </div>

        <div className="ds-row">
          <div className="ds-field">
            <label className="ds-label">{tr('الوصف (عربي)')}</label>
            <textarea
              rows={3}
              placeholder={tr('الوصف (عربي)')}
              className={controlClass(Boolean(errors.description_ar))}
              value={form.descriptionAr}
              onChange={(event) => patch({ descriptionAr: event.target.value })}
            />
            {errors.description_ar ? (
              <span className="ds-error">{errors.description_ar}</span>
            ) : null}
          </div>
          <div className="ds-field">
            <label className="ds-label">{tr('Description (English)')}</label>
            <textarea
              rows={3}
              placeholder={tr('Description (English)')}
              className={controlClass(Boolean(errors.description_en))}
              dir="ltr"
              value={form.descriptionEn}
              onChange={(event) => patch({ descriptionEn: event.target.value })}
            />
            {errors.description_en ? (
              <span className="ds-error">{errors.description_en}</span>
            ) : null}
          </div>
        </div>

        <div className="ds-field">
          <label className="ds-label">{tr('النقاط')}</label>
          <div className="advantage-modal__points-input-box">
            <input
              type="text"
              placeholder={tr('اكتب نقطة ثم Enter')}
              className="advantage-modal__point-input"
              value={pointInput}
              onChange={(event) => setPointInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  addPoint();
                }
              }}
            />
            <button type="button" className="advantage-modal__point-add-btn" onClick={addPoint}>
              {tr('إضافة')}
            </button>
          </div>
          {form.points.length > 0 ? (
            <div className="advantage-modal__points-list">
              {form.points.map((point, index) => (
                <span key={index} className="advantage-modal__point-chip">
                  <span>{point}</span>
                  <button
                    type="button"
                    className="advantage-modal__point-remove"
                    onClick={() => removePoint(index)}
                  >
                    {' ✕ '}
                  </button>
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="ds-dialog__footer">
        <button type="button" className="ds-btn ds-btn--outline" disabled={saving} onClick={onClose}>
          {tr('إلغاء')}
        </button>
        <button type="button" className="ds-btn ds-btn--primary" disabled={saving} onClick={submit}>
          {saving ? '...' : tr('حفظ')}
        </button>
      </div>
    </DsDialog>
  );
};
