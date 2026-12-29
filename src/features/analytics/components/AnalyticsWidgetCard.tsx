import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/cn';
import { useI18n } from '@/i18n/useI18n';
import { MdiIcon } from './MdiIcon';
import { GaSpinner } from './GaSpinner';

interface AnalyticsWidgetCardProps {
  title: string;
  append?: React.ReactNode;
  isLoading: boolean;
  error?: string | null;
  isEmpty?: boolean;
  onRetry: () => void;
  minHeight?: number;
  emptyMinHeight?: number;
  className?: string;
  children: React.ReactNode;
}

/** Shared card chrome for the analytics widgets: title row, loading, error and empty states. */
export const AnalyticsWidgetCard: React.FC<AnalyticsWidgetCardProps> = ({
  title,
  append,
  isLoading,
  error,
  isEmpty = false,
  onRetry,
  minHeight = 250,
  emptyMinHeight,
  className,
  children,
}) => {
  const { tk } = useI18n();
  const contentStyle = { minHeight: `${minHeight}px` };

  const renderBody = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center my-8" style={contentStyle}>
          <GaSpinner size={36} />
        </div>
      );
    }
    if (error) {
      return (
        <div
          className="ga-error-container flex flex-col items-center justify-center text-center p-6"
          style={contentStyle}
        >
          <h5 className="text-[14px] font-bold text-[color:var(--ga-fg)] mb-1">
            {tk('ga_error_fetch')}
          </h5>
          {error && (
            <p className="text-[12px] text-[color:var(--ga-muted)] max-w-[350px] mb-3">{error}</p>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRetry}
            leftIcon={<MdiIcon name="refresh" size={16} />}
            className="px-4 font-medium"
          >
            {tk('ga_retry')}
          </Button>
        </div>
      );
    }
    if (isEmpty) {
      return (
        <div
          className="ga-empty text-[14px]"
          style={emptyMinHeight ? { minHeight: `${emptyMinHeight}px` } : contentStyle}
        >
          {tk('no_data_available')}
        </div>
      );
    }
    return children;
  };

  return (
    <Card padding="none" className={cn('ga-card flex flex-col h-full mb-6', className)}>
      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-1">
        <h3 className="ga-card-title">{title}</h3>
        {append}
      </div>
      <div className="flex-1 flex flex-col p-4 pt-2">{renderBody()}</div>
    </Card>
  );
};
