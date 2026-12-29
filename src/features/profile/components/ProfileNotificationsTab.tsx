import React from 'react';
import { Toggle } from '@/components/ui/Toggle';
import { useToast } from '@/components/feedback/Toast';
import { tr } from '@/i18n';
import { useNotificationSettings, useUpdateNotificationSettings } from '../hooks/useProfile';

export const ProfileNotificationsTab: React.FC = () => {
  const toast = useToast();
  const { data: settings } = useNotificationSettings();
  const updateMutation = useUpdateNotificationSettings();

  const handleToggle = async (key: string, value: boolean) => {
    try {
      await updateMutation.mutateAsync({ [key]: value });
      toast.success(tr('تم تحديث تفضيلات الإشعارات'));
    } catch {
      toast.error(tr('حدث خطأ أثناء تحديث الإشعارات'));
    }
  };

  return (
    <div className="bg-white dark:bg-dark-card rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-6 space-y-4">
      {/* Item 1: طلبات التواصل الجديدة */}
      <div className="p-4 rounded-xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-dark-card flex items-center justify-between">
        <div>
          <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-0.5">
            {tr('طلبات التواصل الجديدة')}
          </h4>
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            {tr('استلام إشعار عند وصول طلب تواصل جديد')}
          </p>
        </div>
        <Toggle
          checked={settings?.contactRequests ?? true}
          onChange={(val) => handleToggle('contactRequests', val)}
        />
      </div>

      {/* Item 2: العملاء الجدد */}
      <div className="p-4 rounded-xl border border-slate-200/70 dark:border-slate-800 bg-white dark:bg-dark-card flex items-center justify-between">
        <div>
          <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-0.5">
            {tr('العملاء الجدد')}
          </h4>
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            {tr('إشعار عند إضافة عميل جديد للنظام')}
          </p>
        </div>
        <Toggle
          checked={settings?.newCustomers ?? true}
          onChange={(val) => handleToggle('newCustomers', val)}
        />
      </div>
    </div>
  );
};
