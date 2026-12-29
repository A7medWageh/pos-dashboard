import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/useI18n';
import { useRecentSubscriptions } from '../hooks/useDashboard';
import type { DashboardRange } from '../services/dashboardService';
import { DashboardTableCard, type DashboardTableHeader } from './DashboardTableCard';
import { DashboardStatusPill, type DashboardStatusTone } from './DashboardStatusPill';

const HEADERS: DashboardTableHeader[] = [
  { title: 'company_name', key: 'companyName' },
  { title: 'subscription_package', key: 'packageName' },
  { title: 'subscription_date', key: 'subscriptionDate' },
  { title: 'expiry_date', key: 'expiryDate' },
  { title: 'amount', key: 'amount' },
  { title: 'status', key: 'status' },
];

export const RecentSubscriptionsTable: React.FC<{ range: DashboardRange; subtitle?: string }> = ({
  range,
  subtitle,
}) => {
  const { tk } = useI18n();
  const { data, isPending, isError } = useRecentSubscriptions(range);
  const rows = data?.data ?? [];
  const empty = isError || rows.length === 0;

  return (
    <DashboardTableCard
      title={tk('latest_subscriptions')}
      subtitle={subtitle}
      viewAllTo="/companies?tab=new_clients"
      headers={HEADERS}
      loading={isPending}
      empty={empty}
    >
      {rows.map((item) => {
        const tone: DashboardStatusTone =
          item.status === 'active' ? 'success' : item.isExpired ? 'destructive' : 'warning';
        return (
          <tr key={item.id}>
            <td className="font-weight-medium">
              {item.companyName && item.companyName !== '—' ? (
                <Link
                  to={`/companies?${new URLSearchParams({ q: item.companyName }).toString()}`}
                  className="dashboard-table__company"
                >
                  {item.companyName}
                </Link>
              ) : (
                item.companyName
              )}
            </td>
            <td>{item.packageName}</td>
            <td className="ds-tabular">{item.subscriptionDate}</td>
            <td className="ds-tabular">{item.expiryDate}</td>
            <td className="ds-tabular">
              <bdi>{item.amount}</bdi>
            </td>
            <td>
              <DashboardStatusPill tone={tone}>{item.statusLabel}</DashboardStatusPill>
            </td>
          </tr>
        );
      })}
    </DashboardTableCard>
  );
};
