import React from 'react';
import { cn } from '@/utils/cn';

interface SegmentOption {
  value: string;
  label: string;
}

interface AnalyticsSegmentedControlProps {
  value: string;
  options: SegmentOption[];
  onChange: (value: string) => void;
}

/** Vuetify v-btn-toggle replica: elevated group, primary-filled selection. */
export const AnalyticsSegmentedControl: React.FC<AnalyticsSegmentedControlProps> = ({
  value,
  options,
  onChange,
}) => (
  <div className="inline-flex items-stretch rounded-lg overflow-hidden shadow-sm">
    {options.map((option, index) => (
      <button
        key={option.value}
        type="button"
        onClick={() => onChange(option.value)}
        className={cn(
          'px-3 h-8 text-[14px] font-medium leading-none transition-colors whitespace-nowrap focus:outline-none',
          index > 0 && 'border-s',
          value === option.value
            ? 'ga-primary-fill'
            : 'bg-[color:var(--ga-card)] text-[color:var(--ga-fg)] hover:bg-[color:var(--ga-accent)]'
        )}
        style={{
          borderColor: 'var(--ga-border)',
        }}
      >
        {option.label}
      </button>
    ))}
  </div>
);
