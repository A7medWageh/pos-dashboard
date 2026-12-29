import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { useToast } from '@/components/feedback/Toast';
import { tr } from '@/i18n';
import { useUserPreferences, useUpdateUserPreferences } from '../hooks/useProfile';

export const ProfilePreferencesTab: React.FC = () => {
  const toast = useToast();
  const { data: preferences } = useUserPreferences();
  const updateMutation = useUpdateUserPreferences();

  const [language, setLanguage] = useState(preferences?.language || 'العربية');
  const [dateFormat, setDateFormat] = useState(preferences?.dateFormat || 'DD/MM/YYYY');

  useEffect(() => {
    if (preferences) {
      setLanguage(preferences.language || 'العربية');
      setDateFormat(preferences.dateFormat || 'DD/MM/YYYY');
    }
  }, [preferences]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateMutation.mutateAsync({
        language,
        dateFormat,
      });
      toast.success(tr('تم حفظ التفضيلات بنجاح'));
    } catch {
      toast.error(tr('حدث خطأ أثناء حفظ التفضيلات'));
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* اللغة */}
        <div>
          <Select
            label={tr('اللغة')}
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            options={[
              { value: 'العربية', label: tr('العربية') },
              { value: 'English', label: 'English' },
            ]}
          />
        </div>

        {/* تنسيق التاريخ */}
        <div>
          <Select
            label={tr('تنسيق التاريخ')}
            value={dateFormat}
            onChange={(e) => setDateFormat(e.target.value)}
            options={[
              { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
              { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
              { value: 'DD-MM-YYYY', label: 'DD-MM-YYYY' },
              { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
            ]}
          />
        </div>

        {/* Save Button */}
        <div className="pt-2 flex justify-end">
          <Button
            type="submit"
            variant="primary"
            isLoading={updateMutation.isPending}
            className="px-6 py-2.5 text-xs flex items-center gap-2 bg-[#1b55c6] hover:bg-blue-800 text-white font-semibold rounded-xl"
          >
            <Check className="w-4 h-4 ml-0.5" />
            <span>{tr('حفظ التفضيلات')}</span>
          </Button>
        </div>
      </form>
    </div>
  );
};
