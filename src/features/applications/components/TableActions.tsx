import React from 'react';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';

export interface TableActionsProps {
  showView?: boolean;
  showEdit?: boolean;
  showDelete?: boolean;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

const EyeIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M8.75 7C8.75 7.46413 8.56563 7.90925 8.23744 8.23744C7.90925 8.56563 7.46413 8.75 7 8.75C6.53587 8.75 6.09075 8.56563 5.76256 8.23744C5.43437 7.90925 5.25 7.46413 5.25 7C5.25 6.53587 5.43437 6.09075 5.76256 5.76256C6.09075 5.43437 6.53587 5.25 7 5.25C7.46413 5.25 7.90925 5.43437 8.23744 5.76256C8.56563 6.09075 8.75 6.53587 8.75 7Z"
      stroke="currentColor"
      strokeWidth="1.16667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M1.43384 6.99984C2.177 4.63325 4.38842 2.9165 7 2.9165C9.61217 2.9165 11.823 4.63325 12.5662 6.99984C11.823 9.36642 9.61217 11.0832 7 11.0832C4.38842 11.0832 2.177 9.36642 1.43384 6.99984Z"
      stroke="currentColor"
      strokeWidth="1.16667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PencilIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6.41666 2.91684H3.49999C3.19058 2.91684 2.89383 3.03976 2.67504 3.25855C2.45624 3.47734 2.33333 3.77409 2.33333 4.08351V10.5002C2.33333 10.8096 2.45624 11.1063 2.67504 11.3251C2.89383 11.5439 3.19058 11.6668 3.49999 11.6668H9.91666C10.2261 11.6668 10.5228 11.5439 10.7416 11.3251C10.9604 11.1063 11.0833 10.8096 11.0833 10.5002V7.58351M10.2585 2.09201C10.3661 1.98058 10.4949 1.8917 10.6372 1.83056C10.7795 1.76941 10.9326 1.73723 11.0875 1.73588C11.2424 1.73454 11.3961 1.76406 11.5394 1.82272C11.6828 1.88138 11.8131 1.96801 11.9226 2.07755C12.0322 2.18709 12.1188 2.31735 12.1775 2.46073C12.2361 2.60411 12.2656 2.75774 12.2643 2.91264C12.2629 3.06755 12.2308 3.22064 12.1696 3.36298C12.1085 3.50532 12.0196 3.63405 11.9082 3.74168L6.89966 8.75018H5.24999V7.10051L10.2585 2.09201Z"
      stroke="currentColor"
      strokeWidth="1.16667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TrashIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M11.0833 4.08333L10.5776 11.1662C10.5566 11.4605 10.4249 11.736 10.209 11.9371C9.99304 12.1382 9.70891 12.25 9.41383 12.25H4.58616C4.29108 12.25 4.00695 12.1382 3.79101 11.9371C3.57507 11.736 3.44336 11.4605 3.42241 11.1662L2.91666 4.08333M5.83333 6.41667V9.91667M8.16666 6.41667V9.91667M8.74999 4.08333V2.33333C8.74999 2.17862 8.68854 2.03025 8.57914 1.92085C8.46974 1.81146 8.32137 1.75 8.16666 1.75H5.83333C5.67862 1.75 5.53025 1.81146 5.42085 1.92085C5.31145 2.03025 5.24999 2.17862 5.24999 2.33333V4.08333M2.33333 4.08333H11.6667"
      stroke="currentColor"
      strokeWidth="1.16667"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const TableActions: React.FC<TableActionsProps> = ({
  showView = true,
  showEdit = false,
  showDelete = false,
  onView,
  onEdit,
  onDelete,
}) => {
  const { lang } = useI18n();

  return (
    <div className="table-actions">
      {showView ? (
        <button
          type="button"
          className="table-actions__btn table-actions__btn--view"
          title={appT(lang, 'view')}
          aria-label={appT(lang, 'view')}
          onClick={onView}
        >
          <EyeIcon />
        </button>
      ) : null}
      {showEdit ? (
        <button
          type="button"
          className="table-actions__btn table-actions__btn--edit"
          title={appT(lang, 'edit')}
          aria-label={appT(lang, 'edit')}
          onClick={onEdit}
        >
          <PencilIcon />
        </button>
      ) : null}
      {showDelete ? (
        <button
          type="button"
          className="table-actions__btn table-actions__btn--delete"
          title={appT(lang, 'delete')}
          aria-label={appT(lang, 'delete')}
          onClick={onDelete}
        >
          <TrashIcon />
        </button>
      ) : null}
    </div>
  );
};
