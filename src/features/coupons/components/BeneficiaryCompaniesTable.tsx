import React from 'react';
import { BeneficiaryCompany } from '../types/coupon.types';
import { Badge } from '@/components/ui/Badge';
import { tr } from '@/i18n';

interface BeneficiaryCompaniesTableProps {
  companies: BeneficiaryCompany[];
}

export const BeneficiaryCompaniesTable: React.FC<BeneficiaryCompaniesTableProps> = ({
  companies,
}) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-right border-collapse">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
            <th className="py-4 px-6 font-semibold w-[22%]">{tr('الشركة')}</th>
            <th className="py-4 px-6 font-semibold w-[14%]">{tr('كود الخصم')}</th>
            <th className="py-4 px-6 font-semibold w-[16%]">{tr('قيمة الخصم')}</th>
            <th className="py-4 px-6 font-semibold w-[22%]">{tr('طُبّق على')}</th>
            <th className="py-4 px-6 font-semibold w-[15%]">{tr('تاريخ الاستخدام')}</th>
            <th className="py-4 px-6 font-semibold text-center w-[11%]">{tr('الحالة')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
          {companies.map((company) => (
            <tr
              key={company.id}
              className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
            >
              {/* الشركة */}
              <td className="py-4 px-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-brand-primary/20 text-brand-primary dark:text-blue-300 font-bold text-sm flex items-center justify-center border border-blue-100 dark:border-brand-primary/30 shrink-0">
                    {company.initial}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900 dark:text-white truncate">
                      {company.companyName}
                    </div>
                    {company.companyOwner && (
                      <div className="text-xs text-slate-400 dark:text-slate-500 truncate">
                        {company.companyOwner}
                      </div>
                    )}
                  </div>
                </div>
              </td>

              {/* كود الخصم */}
              <td className="py-4 px-6 whitespace-nowrap">
                <span className="inline-flex items-center px-3 py-1 rounded-md bg-blue-50 dark:bg-brand-primary/10 text-brand-primary dark:text-blue-300 font-mono font-semibold text-xs border border-blue-100 dark:border-brand-primary/20">
                  {company.couponCode}
                </span>
              </td>

              {/* قيمة الخصم */}
              <td className="py-4 px-6 whitespace-nowrap font-bold text-slate-900 dark:text-white">
                {company.discountValue}
              </td>

              {/* طُبّق على */}
              <td className="py-4 px-6 text-slate-600 dark:text-slate-300">
                <span className="line-clamp-1">{company.appliedTo || '-'}</span>
              </td>

              {/* تاريخ الاستخدام */}
              <td className="py-4 px-6 whitespace-nowrap text-slate-600 dark:text-slate-300 font-mono text-xs">
                <div>{company.usedAt || '-'}</div>
                {company.usedAtTime && (
                  <div className="text-[11px] text-slate-400 dark:text-slate-500">
                    {company.usedAtTime}
                  </div>
                )}
              </td>

              {/* الحالة */}
              <td className="py-4 px-6 whitespace-nowrap text-center">
                {company.status === 'نشط' ? (
                  <Badge variant="success" dot>
                    {tr('نشط')}
                  </Badge>
                ) : company.status === 'غير نشط' ? (
                  <Badge variant="neutral">{tr('غير نشط')}</Badge>
                ) : (
                  <Badge variant="danger" dot>
                    {tr('منتهي')}
                  </Badge>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
