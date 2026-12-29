import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { tr } from '@/i18n';
import { TermsData, TermsItemData } from '../types/privacy.types';

interface TermsFormProps {
  values: TermsData;
  onChange: (values: TermsData) => void;
  onSave: () => void;
  isSaving: boolean;
}

const TEXTAREA_CLASS =
  'w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card text-slate-900 dark:text-dark-text focus:outline-none focus:ring-1 focus:ring-brand-500 leading-relaxed';

const EMPTY_TERM: TermsItemData = {
  titleAr: '',
  titleEn: '',
  descriptionAr: '',
  descriptionEn: '',
};

export const TermsForm: React.FC<TermsFormProps> = ({ values, onChange, onSave, isSaving }) => {
  const updateItem = (index: number, field: keyof TermsItemData, value: string) => {
    const items = values.items.map((item, itemIndex) =>
      itemIndex === index ? ({ ...item, [field]: value } as TermsItemData) : item
    );
    onChange({ items });
  };

  const addItem = () => {
    onChange({ items: [...values.items, { ...EMPTY_TERM }] });
  };

  const removeItem = (index: number) => {
    onChange({ items: values.items.filter((_, itemIndex) => itemIndex !== index) });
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
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-dark-text">
            {tr('بنود الشروط والأحكام')}
          </h3>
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
                  <Input
                    label={tr('العنوان ( عربي )')}
                    id={`term-${index}-title-ar`}
                    value={item.titleAr}
                    onChange={(event) => updateItem(index, 'titleAr', event.target.value)}
                    placeholder={tr('عنوان البند بالعربية')}
                  />
                  <Input
                    label={tr('العنوان ( English )')}
                    id={`term-${index}-title-en`}
                    dir="ltr"
                    value={item.titleEn}
                    onChange={(event) => updateItem(index, 'titleEn', event.target.value)}
                    placeholder="Item title in English"
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor={`term-${index}-description-ar`}
                      className="block text-[11px] font-semibold text-slate-600 dark:text-dark-muted mb-1 text-right"
                    >
                      {tr('الوصف ( عربي )')}
                    </label>
                    <textarea
                      id={`term-${index}-description-ar`}
                      rows={3}
                      value={item.descriptionAr}
                      onChange={(event) => updateItem(index, 'descriptionAr', event.target.value)}
                      className={TEXTAREA_CLASS}
                      placeholder={tr('نص البند بالعربية')}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor={`term-${index}-description-en`}
                      className="block text-[11px] font-semibold text-slate-600 dark:text-dark-muted mb-1 text-right"
                    >
                      {tr('الوصف ( English )')}
                    </label>
                    <textarea
                      id={`term-${index}-description-en`}
                      rows={3}
                      dir="ltr"
                      value={item.descriptionEn}
                      onChange={(event) => updateItem(index, 'descriptionEn', event.target.value)}
                      className={TEXTAREA_CLASS}
                      placeholder="Item description in English"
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
          {tr('حفظ الشروط والأحكام')}
        </Button>
      </div>
    </form>
  );
};
