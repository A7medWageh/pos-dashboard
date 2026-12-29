import React, { useState } from 'react';
import { useI18n } from '@/i18n/useI18n';
import { useSupportTickets } from '../hooks/useDashboard';
import type { DashboardRange, SupportTicket } from '../services/dashboardService';
import { DashboardTableCard, type DashboardTableHeader } from './DashboardTableCard';
import { ContactActions } from './ContactActions';
import { ContactMessageDialog } from './ContactMessageDialog';

const HEADERS: DashboardTableHeader[] = [
  { title: 'complaint_number', key: 'id' },
  { title: 'name', key: 'name' },
  { title: 'email', key: 'email' },
  { title: 'phone', key: 'phone' },
  { title: 'message', key: 'message' },
  { title: 'issue_date', key: 'created_at' },
  { title: 'last_update', key: 'updated_at' },
];

export const SupportTicketsTable: React.FC<{ range: DashboardRange; subtitle?: string }> = ({
  range,
  subtitle,
}) => {
  const { tk } = useI18n();
  const { data, isPending, isError } = useSupportTickets(range);
  const rows = data?.data ?? [];
  const empty = isError || rows.length === 0;
  const [active, setActive] = useState<SupportTicket | null>(null);

  return (
    <>
      <DashboardTableCard
        title={tk('support_and_complaints')}
        subtitle={subtitle}
        viewAllTo="/website/contact"
        headers={HEADERS}
        loading={isPending}
        empty={empty}
      >
        {rows.map((ticket) => (
          <tr key={ticket.id}>
            <td className="ds-tabular">{ticket.id}</td>
            <td className="font-weight-medium">{ticket.name}</td>
            <td>{ticket.email}</td>
            <td className="ds-tabular">
              <span className="dashboard-table__phone">
                <bdi>{ticket.phone}</bdi>
                <ContactActions phone={ticket.phone} email={ticket.email} subtle />
              </span>
            </td>
            <td className="dashboard-table__message">
              <button
                type="button"
                className="dashboard-table__message-btn"
                title={tk('open_message')}
                onClick={() => setActive(ticket)}
              >
                {ticket.message}
              </button>
            </td>
            <td className="ds-tabular muted-cell">{ticket.createdAt}</td>
            <td className="ds-tabular muted-cell">{ticket.updatedAt}</td>
          </tr>
        ))}
      </DashboardTableCard>

      <ContactMessageDialog isOpen={!!active} ticket={active} onClose={() => setActive(null)} />
    </>
  );
};
