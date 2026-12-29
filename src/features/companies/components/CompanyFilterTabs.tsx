import React from 'react';
import { COMPANY_TABS, CompanyCategory, CompanyTabCounts } from '../types/company.types';
import { cn } from '@/utils/cn';

interface CompanyFilterTabsProps {
  activeCategory: CompanyCategory;
  onSelectCategory: (category: CompanyCategory) => void;
  counts: CompanyTabCounts;
}

export const CompanyFilterTabs: React.FC<CompanyFilterTabsProps> = ({
  activeCategory,
  onSelectCategory,
  counts,
}) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1">
      {COMPANY_TABS.map((tab) => {
        const isActive = activeCategory === tab.key;
        return (
          <button
            key={tab.key}
            type="button"
            title={tab.hint}
            onClick={() => onSelectCategory(tab.key)}
            className={cn(
              'px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 flex items-center gap-2',
              isActive
                ? 'bg-brand-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-dark-card dark:text-dark-muted dark:hover:bg-dark-cardHover dark:hover:text-dark-text'
            )}
          >
            <span className="font-sans font-bold">{counts[tab.key]}</span>
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
