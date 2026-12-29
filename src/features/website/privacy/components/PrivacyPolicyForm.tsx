import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { tr } from '@/i18n';
import { PrivacyData, PrivacyItemData } from '../types/privacy.types';

interface PrivacyPolicyFormProps {
  values: PrivacyData;
  onChange: (values: PrivacyData) => void;
  onSave: () => void;
  isSaving: boolean;
}

const TEXTAREA_CLASS =
  'w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card text-slate-900 dark:text-dark-text focus:outline-none focus:ring-1 focus:ring-brand-500 leading-relaxed';

const EMPTY_ITEM: PrivacyItemData = { descriptionAr: '', descriptionEn: '' };

export const PrivacyPolicyForm: React.FC<PrivacyPolicyFormProps> = ({
  values,
  onChange,
  onSave,
  isSaving,
}) => {
  const updateField = (
    field: 'descriptionAr' | 'descriptionEn' | 'subDescriptionAr' | 'subDescriptionEn',
    value: string
  ) => {
    onChange({ ...values, [field]: value } as PrivacyData);
  };

  const updateItem = (index: number, field: keyof PrivacyItemData, value: string) => {
    const items = values.items.map((item, itemIndex) =>
      itemIndex === index ? ({ ...item, [field]: value } as PrivacyItemData) : item
    );
    onChange({ ...values, items });
  };

  const addItem = () => {
    onChange({ ...values, items: [...values.items, { ...EMPTY_ITEM }] });
  };

  const removeItem = (index: number) => {
    onChange({ ...values, items: values.items.filter((_, itemIndex) => itemIndex !== index) });
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSave();
      }}
      className="space-y-5"
    >
      <Card className="space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-dark-text">{tr('الوصف الرئيسي')}</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="privacy-description-ar"
              className="block text-xs font-semibold text-slate-700 dark:text-dark-text mb-1.5 text-right"
            >
              {tr('الوصف ( عربي )')}
            </label>
            <textarea
              id="privacy-description-ar"
              rows={4}
              value={values.descriptionAr}
              onChange={(event) => updateField('descriptionAr', event.target.value)}
              className={TEXTAREA_CLASS}
              placeholder={tr('نص سياسة الخصوصية بالعربية')}
            />
          </div>
          <div>
            <label
              htmlFor="privacy-description-en"
              className="block text-xs font-semibold text-slate-700 dark:text-dark-text mb-1.5 text-right"
            >
              {tr('الوصف ( English )')}
            </label>
            <textarea
              id="privacy-description-en"
              rows={4}
              dir="ltr"
              value={values.descriptionEn}
              onChange={(event) => updateField('descriptionEn', event.target.value)}
              className={TEXTAREA_CLASS}
              placeholder="Privacy policy description in English"
            />
          </div>
          <div>
            <label
              htmlFor="privacy-sub-description-ar"
              className="block text-xs font-semibold text-slate-700 dark:text-dark-text mb-1.5 text-right"
            >
              {tr('الوصف الفرعي ( عربي )')}
            </label>
            <textarea
              id="privacy-sub-description-ar"
              rows={3}
              value={values.subDescriptionAr}
              onChange={(event) => updateField('subDescriptionAr', event.target.value)}
              className={TEXTAREA_CLASS}
              placeholder={tr('وصف فرعي بالعربية')}
            />
          </div>
          <div>
            <label
              htmlFor="privacy-sub-description-en"
              className="block text-xs font-semibold text-slate-700 dark:text-dark-text mb-1.5 text-right"
            >
              {tr('الوصف الفرعي ( English )')}
            </label>
            <textarea
              id="privacy-sub-description-en"
              rows={3}
              dir="ltr"
              value={values.subDescriptionEn}
              onChange={(event) => updateField('subDescriptionEn', event.target.value)}
              className={TEXTAREA_CLASS}
              placeholder="Sub description in English"
            />
          </div>
        </div>
      </Card>

      <Card className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-dark-text">{tr('بنود السياسة')}</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addItem}
            leftIcon={<Plus className="w-3.5 h-3.5" />}
          >
            {tr('إضافة بند')}
          </Button>
        </div>

        {values.items.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-dark-muted text-right py-2">
            {tr('لا توجد بنود مضافة، اضغط على زر إضافة بند لإضافة أول بند.')}
          </p>
        ) : (
          <div className="space-y-4">
            {values.items.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 dark:border-dark-border p-3 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-600 dark:text-dark-muted">
                    {tr('البند')} {index + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="p-1 rounded text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    title={tr('حذف البند')}
                    aria-label={`${tr('حذف البند')} ${index + 1}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor={`privacy-item-${index}-ar`}
                      className="block text-[11px] font-semibold text-slate-600 dark:text-dark-muted mb-1 text-right"
                    >
                      {tr('البند ( عربي )')}
                    </label>
                    <textarea
                      id={`privacy-item-${index}-ar`}
                      rows={3}
                      value={item.descriptionAr}
                      onChange={(event) => updateItem(index, 'descriptionAr', event.target.value)}
                      className={TEXTAREA_CLASS}
                      placeholder={tr('نص البند بالعربية')}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`privacy-item-${index}-en`}
                      className="block text-[11px] font-semibold text-slate-600 dark:text-dark-muted mb-1 text-right"
                    >
                      {tr('البند ( English )')}
                    </label>
                    <textarea
                      id={`privacy-item-${index}-en`}
                      rows={3}
                      dir="ltr"
                      value={item.descriptionEn}
                      onChange={(event) => updateItem(index, 'descriptionEn', event.target.value)}
                      className={TEXTAREA_CLASS}
                      placeholder="Item text in English"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" isLoading={isSaving}>
          {tr('حفظ سياسة الخصوصية')}
        </Button>
      </div>
    </form>
  );
};
