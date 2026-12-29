import React from 'react';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';
import {
  ApplicationItem,
  ApplicationPackage,
} from '../types/application.types';
import { PackagesOverlay } from './PackagesOverlay';
import { TableActions } from './TableActions';
import { TableEmptyState } from './TableEmptyState';

export interface ApplicationsTableProps {
  rows: ApplicationItem[];
  expandedFeature: ApplicationItem | null;
  closingId: string | null;
  onEdit: (app: ApplicationItem) => void;
  onTogglePackages: (app: ApplicationItem) => void;
  onClosePackages: () => void;
  onSubscribers: (app: ApplicationItem) => void;
  onAddPackage: () => void;
  onEditPackage: (pkg: ApplicationPackage) => void;
  onDeletePackage: (pkg: ApplicationPackage) => void;
  onTogglePackage: (pkg: ApplicationPackage) => void;
}

const ChevronIcon: React.FC<{ open: boolean }> = ({ open }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="11"
    height="11"
    viewBox="0 0 11 11"
    fill="none"
    className={`packages-chevron-icon${open ? ' is-open' : ''}`}
  >
    <path
      d="M8.3125 3.9375L5.25 7L2.1875 3.9375"
      stroke="currentColor"
      strokeWidth="0.875"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ApplicationsTable: React.FC<ApplicationsTableProps> = ({
  rows,
  expandedFeature,
  closingId,
  onEdit,
  onTogglePackages,
  onClosePackages,
  onSubscribers,
  onAddPackage,
  onEditPackage,
  onDeletePackage,
  onTogglePackage,
}) => {
  const { lang } = useI18n();

  const headers = [
    appT(lang, 'identifierCode'),
    appT(lang, 'titleColumn'),
    appT(lang, 'link'),
    appT(lang, 'packages'),
    appT(lang, 'subscribedCompaniesCount'),
    appT(lang, 'actions'),
  ];

  return (
    <div className="v-table__wrapper">
      <table className="admin-data-table text-no-wrap rounded-0">
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((app) => {
            const isOpen = expandedFeature?.id === app.id;
            return (
              <React.Fragment key={app.id}>
                <tr>
                  <td>
                    <span className="admin-cell-id">{app.id}</span>
                  </td>
                  <td>
                    <div className="admin-username-cell">
                      <div className="admin-avatar">
                        <span>{(app.title || '?')[0]}</span>
                      </div>
                      <span className="admin-cell-name">{app.title}</span>
                    </div>
                  </td>
                  <td>
                    <span className="admin-cell-slug" dir="ltr">
                      {app.slug}
                    </span>
                  </td>
                  <td>
                    <div className="apps-packages-cell">
                      <span className="apps-packages-count">
                        {app.packages.length} {appT(lang, 'packageUnit')}
                      </span>
                      <button
                        type="button"
                        className={`apps-packages-btn${isOpen ? ' is-active' : ''}`}
                        onClick={() => onTogglePackages(app)}
                      >
                        <span>{appT(lang, 'packages')}</span>
                        <ChevronIcon open={isOpen} />
                      </button>
                    </div>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="subscribers-count-btn"
                      onClick={() => onSubscribers(app)}
                    >
                      <span className="subscribers-count-number">
                        {app.subscribedCompaniesCount}
                      </span>
                      <span className="subscribers-count-label">{appT(lang, 'companyUnit')}</span>
                    </button>
                  </td>
                  <td>
                    <TableActions showView={false} showEdit onEdit={() => onEdit(app)} />
                  </td>
                </tr>
                {isOpen ? (
                  <tr className="packages-expanded-tr">
                    <td colSpan={6} className="packages-expanded-td">
                      <div
                        className={`packages-floating-wrapper${
                          closingId === app.id ? ' is-closing' : ''
                        }`}
                      >
                        <PackagesOverlay
                          feature={expandedFeature}
                          onClose={onClosePackages}
                          onAdd={onAddPackage}
                          onEdit={onEditPackage}
                          onDelete={onDeletePackage}
                          onToggle={onTogglePackage}
                        />
                      </div>
                    </td>
                  </tr>
                ) : null}
              </React.Fragment>
            );
          })}
          {rows.length === 0 ? (
            <tr>
              <td colSpan={6} className="admin-data-table__empty-cell">
                <TableEmptyState />
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
};
