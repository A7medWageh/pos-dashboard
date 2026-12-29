import React, { useEffect, useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { TableActions } from '@/features/applications/components/TableActions';
import { TablePagination } from '@/features/applications/components/TablePagination';
import { DeleteConfirmModal } from '@/features/website/about/components/DeleteConfirmModal';
import { useToast } from '@/components/feedback/Toast';
import { tr } from '@/i18n';
import { useWebsiteFeatures } from '../hooks/useWebsiteFeatures';
import { featureService } from '../services/featureService';
import { WebsiteFeature } from '../types/feature.types';
import { AdvantageIcon } from '../components/AdvantageIcon';
import { AdvantageAddEditDialog } from '../components/AdvantageAddEditDialog';
import { AdvantageViewDialog } from '../components/AdvantageViewDialog';
import '../features.css';

const PER_PAGE = 10;

interface Column {
  title: string;
  width: string;
  align?: 'center';
}

const COLUMNS: Column[] = [
  { title: tr('الرابط'), width: '16%' },
  { title: tr('العنوان'), width: '26%' },
  { title: tr('الوصف'), width: '32%' },
  { title: tr('تم الانشاء  في'), width: '14%' },
  { title: tr('الاجراءات'), width: '12%', align: 'center' },
];

const SearchIcon: React.FC = () => (
  <svg
    className="table-toolbar__search-icon"
    aria-hidden="true"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.125 10.5C8.54125 10.5 10.5 8.54125 10.5 6.125C10.5 3.70875 8.54125 1.75 6.125 1.75C3.70875 1.75 1.75 3.70875 1.75 6.125C1.75 8.54125 3.70875 10.5 6.125 10.5Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.25 12.25L9.21667 9.21667"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ClearIcon: React.FC = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M9 3L3 9M3 3l6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

function formatDate(value: string): string {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

interface ListState {
  items: WebsiteFeature[];
  total: number;
  lastPage: number;
}

const EMPTY_LIST: ListState = { items: [], total: 0, lastPage: 1 };

const SkeletonTable: React.FC = () => (
  <div
    className="skeleton-data-table v-table v-table--has-bottom v-table--hover v-table--density-default v-data-table text-no-wrap rounded-0"
    aria-busy="true"
  >
    <div className="v-table__wrapper">
      <table>
        <thead>
          <tr>
            {COLUMNS.map((column, index) => (
              <th key={index}>{column.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 7 }, (_, row) => (
            <tr key={row}>
              {COLUMNS.map((_, column) => (
                <td key={column}>
                  <div
                    className="skeleton-cell"
                    style={{ inlineSize: `${55 + ((row * 7 + column * 13) % 35)}%` }}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export const WebsiteFeaturesPage: React.FC = () => {
  const { success, error: toastError } = useToast();

  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [list, setList] = useState<ListState>(EMPTY_LIST);

  const query = useWebsiteFeatures(appliedSearch, page, PER_PAGE);

  // Live keeps the last fetched rows/count visible while the next request is in
  // flight, and only zeroes them out when the request fails.
  useEffect(() => {
    if (query.data) {
      setList({
        items: query.data.items,
        total: query.data.total,
        lastPage: query.data.lastPage,
      });
    } else if (query.isError) {
      setList(EMPTY_LIST);
    }
  }, [query.data, query.isError]);

  const isLoading = query.isFetching;

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<WebsiteFeature | null>(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [viewing, setViewing] = useState<WebsiteFeature | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<WebsiteFeature | null>(null);
  const [deleting, setDeleting] = useState(false);

  const runSearch = () => {
    setPage(1);
    setAppliedSearch(search.trim());
  };

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (feature: WebsiteFeature) => {
    setEditing(feature);
    setFormOpen(true);
  };

  const openView = (feature: WebsiteFeature) => {
    setViewing(feature);
    setViewOpen(true);
  };

  const openDelete = (feature: WebsiteFeature) => {
    setDeleteTarget(feature);
    setDeleteOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const message = await featureService.deleteFeature(deleteTarget.slug);
      success(message || tr('success'));
      setDeleteOpen(false);
      setDeleteTarget(null);
      void query.refetch();
    } catch (caught) {
      toastError((caught as { message?: string } | null)?.message || tr('حدث خطأ ما'));
    } finally {
      setDeleting(false);
    }
  };

  const deleteLabel =
    deleteTarget?.titleAr || deleteTarget?.slug || '';

  return (
    <section className="advantages-page">
      <PageHeader
        breadcrumbs={[tr('الرئيسية'), tr('الموقع الإلكتروني'), tr('المميزات')]}
        title={tr('المميزات')}
        actionLabel={tr('اضافة ميزه')}
        onAction={openAdd}
      />

      <div className="advantages-table-wrapper">
        <div className="advantages-table-card">
          <div className="table-toolbar">
            <div className="table-toolbar__search">
              <div className="table-toolbar__search-box">
                <SearchIcon />
                <input
                  type="search"
                  className="table-toolbar__search-input"
                  placeholder={tr('بحث بالعنوان ')}
                  aria-label={tr('بحث بالعنوان ')}
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  onKeyUp={(event) => {
                    if (event.key === 'Enter') runSearch();
                  }}
                />
                {search ? (
                  <button
                    type="button"
                    className="table-toolbar__clear-btn"
                    aria-label={tr('مسح البحث')}
                    onClick={() => {
                      setSearch('');
                      setPage(1);
                      setAppliedSearch('');
                    }}
                  >
                    <ClearIcon />
                  </button>
                ) : null}
              </div>
            </div>
            <div className="table-toolbar__end-group">
              <div className="table-toolbar__count">
                <span>
                  {list.total} {tr('المميزات')}
                </span>
              </div>
            </div>
          </div>

          {isLoading ? (
            <SkeletonTable />
          ) : (
            <div className="v-table advantages-data-table rounded-0">
              <div className="v-table__wrapper">
                <table>
                  <thead>
                    <tr>
                      {COLUMNS.map((column, index) => (
                        <th
                          key={index}
                          className={
                            column.align === 'center' ? 'v-data-table-column--align-center' : undefined
                          }
                          style={{ width: column.width, minWidth: column.width }}
                        >
                          <div className="v-data-table-header__content">
                            <span>{column.title}</span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {list.items.length > 0 ? (
                      list.items.map((feature) => (
                        <tr key={feature.slug || feature.id}>
                          <td>
                            <span className="advantages-table__slug" title={feature.slug}>
                              {feature.slug}
                            </span>
                          </td>
                          <td>
                            <div className="advantages-table__title-cell">
                              <div className="advantages-table__icon-box">
                                <AdvantageIcon icon={feature.icon} size={20} />
                              </div>
                              <div className="advantages-table__title-texts">
                                <span
                                  className="advantages-table__title-ar"
                                  title={feature.titleAr}
                                >
                                  {feature.titleAr || '-'}
                                </span>
                                {feature.titleEn ? (
                                  <span
                                    className="advantages-table__title-en"
                                    title={feature.titleEn}
                                  >
                                    {feature.titleEn}
                                  </span>
                                ) : null}
                              </div>
                            </div>
                          </td>
                          <td>
                            <div className="advantages-table__desc-wrapper">
                              <span
                                className="advantages-table__desc"
                                title={feature.descriptionAr}
                              >
                                {feature.descriptionAr || '-'}
                              </span>
                            </div>
                          </td>
                          <td>
                            <span className="advantages-table__date">
                              {formatDate(feature.createdAt)}
                            </span>
                          </td>
                          <td className="v-data-table-column--align-center">
                            <TableActions
                              showView
                              showEdit
                              showDelete
                              onView={() => openView(feature)}
                              onEdit={() => openEdit(feature)}
                              onDelete={() => openDelete(feature)}
                            />
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr className="v-data-table-rows-no-data">
                        <td colSpan={COLUMNS.length}>
                          <div className="ds-empty">
                            <span className="ds-empty__icon">
                              <AdvantageIcon icon="mdi-star-outline" size={24} />
                            </span>
                            <p className="ds-empty__title">{tr('لا يوجد بيانات')}</p>
                            <p className="ds-empty__hint">
                              {tr('جرّب تعديل البحث أو أضف عنصرًا جديدًا')}
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {!isLoading ? (
            <TablePagination
              page={page}
              itemsPerPage={PER_PAGE}
              totalItems={list.total}
              totalPages={list.lastPage}
              loading={false}
              onChange={setPage}
            />
          ) : null}
        </div>
      </div>

      <AdvantageAddEditDialog
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        advantage={editing}
        onSaved={() => {
          void query.refetch();
        }}
      />

      <AdvantageViewDialog
        isOpen={viewOpen}
        onClose={() => setViewOpen(false)}
        advantage={viewing}
      />

      <DeleteConfirmModal
        isOpen={deleteOpen}
        onClose={() => {
          setDeleteOpen(false);
          setDeleteTarget(null);
        }}
        itemLabel={deleteLabel}
        onConfirm={confirmDelete}
        isLoading={deleting}
      />
    </section>
  );
};
