import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/useI18n';
import { useInactiveCustomers } from '../hooks/useDashboard';
import type { DashboardRange } from '../services/dashboardService';
import { DashboardTableCard, type DashboardTableHeader } from './DashboardTableCard';
import { DashboardStatusPill, type DashboardStatusTone } from './DashboardStatusPill';
import { ContactActions } from './ContactActions';

const HEADERS: DashboardTableHeader[] = [
  { title: 'company_name', key: 'companyName' },
  { title: 'last_activity_date', key: 'lastActivity' },
  { title: 'subscription', key: 'subscription' },
  { title: 'subscription_date', key: 'subscriptionDate' },
  { title: 'amount', key: 'amount' },
  { title: 'status', key: 'status' },
  { title: 'contact', key: 'contact' },
];

export const InactiveCustomersTable: React.FC<{ range: DashboardRange; subtitle?: string }> = ({
  range,
  subtitle,
}) => {
  const { tk } = useI18n();
  const { data, isPending, isError } = useInactiveCustomers(range);
  const rows = data?.data ?? [];
  const empty = isError || rows.length === 0;

  return (
    <DashboardTableCard
      title={tk('inactive_users')}
      subtitle={subtitle}
      viewAllTo="/companies?status=un_active"
      headers={HEADERS}
      loading={isPending}
      empty={empty}
    >
      {rows.map((item) => {
        const tone: DashboardStatusTone =
          item.status === 'active' ? 'success' : item.status === 'expired' ? 'destructive' : 'warning';
        return (
          <tr key={item.id}>
            <td className="font-weight-medium">
              <Link
                to={`/companies?${new URLSearchParams({ q: item.companyName }).toString()}`}
                className="dashboard-table__company"
              >
                {item.companyName}
              </Link>
            </td>
            <td className="ds-tabular">{item.lastActivity}</td>
            <td>{item.subscription}</td>
            <td className="ds-tabular">{item.subscriptionDate}</td>
            <td className="ds-tabular">
              <bdi>{item.amount}</bdi>
            </td>
            <td>
              <DashboardStatusPill tone={tone}>{tk(item.status)}</DashboardStatusPill>
            </td>
            <td>
              <ContactActions phone={item.phone} email={item.email} />
            </td>
          </tr>
        );
      })}
    </DashboardTableCard>
  );
};
