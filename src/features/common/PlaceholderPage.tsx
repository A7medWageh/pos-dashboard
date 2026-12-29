import React from 'react';
import { Card } from '@/components/ui/Card';
import { Wrench } from 'lucide-react';
import { tr } from '@/i18n';

interface PlaceholderProps {
  title: string;
  description?: string;
}

export const PlaceholderPage: React.FC<PlaceholderProps> = ({
  title,
  description = tr('هذه الصفحة جاهزة للتطوير في الدفعة القادمة وفق متطلبات الـ Backend.'),
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-dark-text tracking-tight">
          {title}
        </h2>
      </div>

      <Card className="p-12 flex flex-col items-center justify-center text-center">
        <div className="w-14 h-14 rounded-2xl bg-brand-50 text-brand-600 dark:bg-brand-950/40 dark:text-sky-400 flex items-center justify-center mb-4">
          <Wrench className="w-7 h-7" />
        </div>
        <h3 className="text-base font-bold text-slate-800 dark:text-dark-text mb-1">
          {title}
        </h3>
        <p className="text-xs text-slate-500 dark:text-dark-muted max-w-md">
          {description}
        </p>
      </Card>
    </div>
  );
};

