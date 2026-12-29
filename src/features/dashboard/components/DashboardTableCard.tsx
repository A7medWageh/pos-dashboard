import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/useI18n';
import { MdiIcon } from '@/components/ui/MdiIcon';

export interface DashboardTableHeader {
  title: string;
  key: string;
}

interface DashboardTableCardProps {
  title: string;
  subtitle?: string;
  viewAllTo?: string;
  headers: DashboardTableHeader[];
  loading?: boolean;
  empty?: boolean;
  skeletonRows?: number;
  children: React.ReactNode;
}

export const DashboardTableCard: React.FC<DashboardTableCardProps> = ({
  title,
  subtitle,
  viewAllTo,
  headers,
  loading = false,
  empty = false,
  skeletonRows = 5,
  children,
}) => {
  const { tk } = useI18n();

  return (
    <div className="dashboard-table-card">
      <div className="dashboard-table-card__header">
        <div className="dashboard-card-header">
          <div className="dashboard-card-header__text">
            <h2 className="dashboard-card-header__title">{title}</h2>
            {subtitle && <p className="dashboard-card-header__subtitle">{subtitle}</p>}
          </div>
          {viewAllTo && (
            <Link to={viewAllTo} className="dashboard-card-header__link">
              <span>{tk('view_all')}</span>
              <MdiIcon icon="chevron-right" size={16} className="flip-in-rtl" />
            </Link>
          )}
        </div>
      </div>

      <div className="dashboard-table">
        <div className="v-table__wrapper" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%' }} aria-busy={loading}>
            <thead>
              <tr>
                {headers.map((header) => (
                  <th key={header.key} scope="col">
                    {tk(header.title)}
                  </th>
                ))}
              </tr>
            </thead>
            {loading ? (
              <tbody>
                {Array.from({ length: skeletonRows }).map((_, row) => (
                  <tr key={row} className="is-skeleton">
                    {headers.map((header, col) => (
                      <td key={header.key}>
                        <span
                          className="dashboard-table__skeleton"
                          style={{ inlineSize: `${col === 0 ? 75 : 55 + ((row + col) % 3) * 10}%` }}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ) : empty ? (
              <tbody>
                <tr className="is-empty">
                  <td colSpan={headers.length}>
                    <div className="dashboard-table__empty">
                      <span className="dashboard-table__empty-icon" aria-hidden="true">
                        <MdiIcon icon="tray" size={20} />
                      </span>
                      <span>{tk('no_data_available')}</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            ) : (
              <tbody>{children}</tbody>
            )}
          </table>
        </div>
      </div>
    </div>
  );
};
