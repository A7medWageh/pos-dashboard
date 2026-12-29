import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { tr } from '@/i18n';

export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = tr('تعذر تحميل البيانات'),
  message = tr('حدث خطأ أثناء جلب البيانات من الخادم، يرجى المحاولة مرة أخرى.'),
  onRetry,
  className,
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center p-8 text-center rounded-xl bg-red-50/50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 ${className || ''}`}
    >
      <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/40 flex items-center justify-center text-red-600 dark:text-red-400 mb-3">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h4 className="text-sm font-bold text-red-900 dark:text-red-300 mb-1">
        {title}
      </h4>
      <p className="text-xs text-red-700 dark:text-red-400 max-w-sm mb-4">
        {message}
      </p>
      {onRetry && (
        <Button
          variant="outline"
          size="sm"
          onClick={onRetry}
          leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
          className="border-red-300 text-red-700 hover:bg-red-100/50 dark:border-red-800 dark:text-red-300"
        >
          {tr('إعادة المحاولة')}
        </Button>
      )}
    </div>
  );
};

