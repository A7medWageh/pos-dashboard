import React from 'react';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';
import { AddonItem } from '../types/application.types';
import { TableActions } from './TableActions';
import { TableEmptyState } from './TableEmptyState';

export interface AddonsTableProps {
  rows: AddonItem[];
  onView: (addon: AddonItem) => void;
  onEdit: (addon: AddonItem) => void;
  onSubscribers: (addon: AddonItem) => void;
}

const ImagePlaceholder: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M2.91663 11.6665L6.26058 8.32255C6.53406 8.04915 6.90493 7.89557 7.29163 7.89557C7.67832 7.89557 8.04919 8.04915 8.32267 8.32255L11.6666 11.6665M10.2083 10.2082L11.3648 9.05171C11.6382 8.77832 12.0091 8.62473 12.3958 8.62473C12.7825 8.62473 13.1534 8.77832 13.4268 9.05171L14.5833 10.2082M10.2083 5.83317H10.2156M4.37496 14.5832H13.125C13.5117 14.5832 13.8827 14.4295 14.1562 14.156C14.4296 13.8825 14.5833 13.5116 14.5833 13.1248V4.37484C14.5833 3.98806 14.4296 3.61713 14.1562 3.34364C13.8827 3.07015 13.5117 2.9165 13.125 2.9165H4.37496C3.98819 2.9165 3.61725 3.07015 3.34376 3.34364C3.07027 3.61713 2.91663 3.98806 2.91663 4.37484V13.1248C2.91663 13.5116 3.07027 13.8825 3.34376 14.156C3.61725 14.4295 3.98819 14.5832 4.37496 14.5832Z"
      stroke="currentColor"
      strokeWidth="1.09375"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AddonsTable: React.FC<AddonsTableProps> = ({
  rows,
  onView,
  onEdit,
  onSubscribers,
}) => {
  const { lang } = useI18n();

  const headers = [
    appT(lang, 'image'),
    appT(lang, 'titleColumn'),
    appT(lang, 'link'),
    appT(lang, 'yearlyPrice'),
    appT(lang, 'status'),
    appT(lang, 'subscribedCompaniesCount'),
    appT(lang, 'createdAt'),
    appT(lang, 'actions'),
  ];

  const displayTitle = (addon: AddonItem) =>
    lang === 'en' ? addon.titleEn || addon.titleAr : addon.titleAr || addon.titleEn;

  return (
    <div className="v-table__wrapper">
      <table className="admin-data-table addons-data-table text-no-wrap rounded-0">
        <colgroup>
          <col style={{ width: 100 }} />
          <col />
          <col />
          <col style={{ width: 140 }} />
          <col style={{ width: 140 }} />
          <col style={{ width: 150 }} />
          <col style={{ width: 160 }} />
          <col style={{ width: 100 }} />
        </colgroup>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((addon) => (
            <tr key={addon.id}>
              <td>
                <div className="addons-image-box">
                  {addon.logoUrl ? (
                    <img src={addon.logoUrl} alt="" className="addons-image-thumb" />
                  ) : (
                    <ImagePlaceholder />
                  )}
                </div>
              </td>
              <td>
                <span className="addons-title-text">{displayTitle(addon)}</span>
              </td>
              <td>
                {addon.slug ? (
                  <a
                    href={addon.slug.startsWith('http') ? addon.slug : `https://${addon.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="addons-link-text"
                    dir="ltr"
                  >
                    {addon.slug}
                  </a>
                ) : (
                  <span className="text-disabled">-</span>
                )}
              </td>
              <td>
                <span className="addons-price-text">
                  {addon.yearlyPrice ?? 0} {appT(lang, 'sar')}
                </span>
              </td>
              <td>
                <div
                  className={`addons-status-badge ${
                    addon.isActive ? 'addons-status-badge--active' : 'addons-status-badge--inactive'
                  }`}
                >
                  <span className="addons-status-badge__dot" />
                  <span className="addons-status-badge__label">
                    {appT(lang, addon.isActive ? 'statusActive' : 'statusInactive')}
                  </span>
                </div>
              </td>
              <td>
                <button
                  type="button"
                  className="subscribers-count-btn"
                  onClick={() => onSubscribers(addon)}
                >
                  <span className="subscribers-count-number">{addon.subscribedCompaniesCount}</span>
                  <span className="subscribers-count-label">{appT(lang, 'companyUnit')}</span>
                </button>
              </td>
              <td>
                <span className="addons-date-text">
                  {addon.createdAt ? addon.createdAt.split('T')[0] : '-'}
                </span>
              </td>
              <td>
                <TableActions
                  showView
                  showEdit
                  onView={() => onView(addon)}
                  onEdit={() => onEdit(addon)}
                />
              </td>
            </tr>
          ))}
          {rows.length === 0 ? (
            <tr>
              <td colSpan={8} className="admin-data-table__empty-cell">
                <TableEmptyState />
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
};
