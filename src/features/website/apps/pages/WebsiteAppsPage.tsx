import React, { useEffect, useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { TableActions } from '@/features/applications/components/TableActions';
import { TablePagination } from '@/features/applications/components/TablePagination';
import { DeleteConfirmModal } from '@/features/website/about/components/DeleteConfirmModal';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import {
  useDeleteWebsiteApp,
  useSaveWebsiteApp,
  useWebsiteAppOptions,
  useWebsiteApps,
} from '../hooks/useWebsiteApps';
import { AppOption, WebsiteAppRow } from '../types/websiteApp.types';
import { ApplicationFormDialog } from '../components/ApplicationFormDialog';
import { ApplicationViewDialog } from '../components/ApplicationViewDialog';
import '../apps.css';

const PER_PAGE = 10;
const FALLBACK_LOGO = '/newLogo.png';

interface Column {
  title: string;
  width: string;
  align?: 'center';
}

const buildColumns = (lang: 'ar' | 'en'): Column[] => {
  const t = (key: string) => translateKey(lang, key);
  return [
    { title: t('image'), width: '15%' },
    { title: lang === 'ar' ? 'العنوان' : 'Title', width: '45%' },
    { title: t('status'), width: '25%' },
    { title: t('actions'), width: '15%', align: 'center' },
  ];
};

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

const AppsIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4 4h6v6H4V4m10 0h6v6h-6V4M4 14h6v6H4v-6m10 0h6v6h-6v-6Z" />
  </svg>
);

const SkeletonTable: React.FC<{ columns: Column[] }> = ({ columns }) => (
  <div
    className="skeleton-data-table v-table v-table--has-bottom v-table--hover v-table--density-default v-data-table text-no-wrap rounded-0"
    aria-busy="true"
  >
    <div className="v-table__wrapper">
      <table>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index}>{column.title}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 7 }, (_, row) => (
            <tr key={row}>
              {columns.map((_, column) => (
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

const optionValue = (option: AppOption | string | null | undefined): string => {
  if (option == null) return '';
  return typeof option === 'string' ? option : option.value;
};

interface ListState {
  items: WebsiteAppRow[];
  total: number;
  lastPage: number;
}

const EMPTY_LIST: ListState = { items: [], total: 0, lastPage: 1 };

export const WebsiteAppsPage: React.FC = () => {
  const { lang } = useI18n();
  const { success, error: toastError } = useToast();
  const t = (key: string) => translateKey(lang, key);
  const columns = buildColumns(lang);

  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [list, setList] = useState<ListState>(EMPTY_LIST);

  const query = useWebsiteApps(appliedSearch, page, PER_PAGE);

  // Live keeps the last fetched rows visible while the next request is in
  // flight and only zeroes them out when the request fails.
  useEffect(() => {
    if (query.data) {
      setList({ items: query.data.items, total: query.data.total, lastPage: query.data.lastPage });
    } else if (query.isError) {
      setList(EMPTY_LIST);
    }
  }, [query.data, query.isError]);

  const isLoading = query.isFetching;

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<WebsiteAppRow | null>(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [viewing, setViewing] = useState<WebsiteAppRow | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<WebsiteAppRow | null>(null);

  const optionsQuery = useWebsiteAppOptions(formOpen);
  const saveMutation = useSaveWebsiteApp();
  const deleteMutation = useDeleteWebsiteApp();

  const runSearch = () => {
    setPage(1);
    setAppliedSearch(search.trim());
  };

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (app: WebsiteAppRow) => {
    setEditing(app);
    setFormOpen(true);
  };

  const openView = (app: WebsiteAppRow) => {
    setViewing(app);
    setViewOpen(true);
  };

  const openDelete = (app: WebsiteAppRow) => {
    setDeleteTarget(app);
    setDeleteOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      const message = await deleteMutation.mutateAsync(optionValue(deleteTarget.slug));
      success(message || t('success'));
      setDeleteOpen(false);
      setDeleteTarget(null);
      void query.refetch();
    } catch (caught) {
      toastError((caught as { message?: string } | null)?.message || t('something_went_wrong'));
    }
  };

  const handleSubmit = async (
    values: Parameters<typeof saveMutation.mutateAsync>[0]['values'],
    image: File | null
  ) => {
    const originalSlug = editing ? optionValue(editing.slug) : undefined;
    const message = await saveMutation.mutateAsync({
      slug: originalSlug || undefined,
      values,
      image,
    });
    success(message || t('success'));
    void query.refetch();
  };

  const deleteLabel = optionValue(deleteTarget?.slug)
    ? deleteTarget?.translation?.title?.ar || deleteTarget?.title || optionValue(deleteTarget?.slug)
    : '';

  return (
    <section className="applications-page">
      <PageHeader
        breadcrumbs={[t('home'), t('website'), t('applications')]}
        title={t('applications')}
        actionLabel={t('add_application')}
        onAction={openAdd}
      />

      <div className="applications-table-wrapper">
        <div className="applications-table-card">
          <div className="table-toolbar">
            <div className="table-toolbar__search">
              <div className="table-toolbar__search-box">
                <SearchIcon />
                <input
                  type="search"
                  className="table-toolbar__search-input"
                  placeholder={t('search_application')}
                  aria-label={t('search_application')}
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
                    aria-label={t('clear_search')}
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
                  {list.total} {t('applications')}
                </span>
              </div>
            </div>
          </div>

          {isLoading ? (
            <SkeletonTable columns={columns} />
          ) : (
            <div className="v-table applications-data-table text-no-wrap rounded-0">
              <div className="v-table__wrapper">
                <table>
                  <thead>
                    <tr>
                      {columns.map((column, index) => (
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
                      list.items.map((app) => {
                        const isActive = Number(app.is_active) === 1;
                        const titleAr = app.translation?.title?.ar || app.title || '-';
                        const titleEn = app.translation?.title?.en || '';
                        const image = app.applications_section_image || app.image || FALLBACK_LOGO;
                        return (
                          <tr key={app.id ?? optionValue(app.slug)}>
                            <td>
                              <div className="applications-table__image-box">
                                <img src={image} alt="app-image" className="applications-table__thumb" />
                              </div>
                            </td>
                            <td>
                              <div className="applications-table__title-cell">
                                <span className="applications-table__title-ar" title={titleAr}>
                                  {titleAr}
                                </span>
                                {titleEn ? (
                                  <span
                                    className="applications-table__title-en"
                                    dir={lang === 'ar' ? 'ltr' : undefined}
                                    title={titleEn}
                                  >
                                    {titleEn}
                                  </span>
                                ) : null}
                              </div>
                            </td>
                            <td>
                              <div
                                className={`applications-table__status-badge ${
                                  isActive
                                    ? 'applications-table__status-badge--active'
                                    : 'applications-table__status-badge--inactive'
                                }`}
                              >
                                <span className="applications-table__status-text">
                                  {isActive ? t('active') : t('inactive')}
                                </span>
                                <span className="applications-table__status-dot" />
                              </div>
                            </td>
                            <td className="v-data-table-column--align-center">
                              <TableActions
                                showView
                                showEdit
                                showDelete
                                onView={() => openView(app)}
                                onEdit={() => openEdit(app)}
                                onDelete={() => openDelete(app)}
                              />
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr className="v-data-table-rows-no-data">
                        <td colSpan={columns.length}>
                          <div className="ds-empty">
                            <span className="ds-empty__icon">
                              <AppsIcon />
                            </span>
                            <p className="ds-empty__title">{t('no_data_available')}</p>
                            <p className="ds-empty__hint">{t('table_empty_hint')}</p>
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

      <ApplicationFormDialog
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        app={editing}
        slugs={optionsQuery.data?.slugs ?? []}
        plans={optionsQuery.data?.plans ?? []}
        isSaving={saveMutation.isPending}
        onSubmit={handleSubmit}
      />

      <ApplicationViewDialog
        isOpen={viewOpen}
        onClose={() => setViewOpen(false)}
        app={viewing}
      />

      <DeleteConfirmModal
        isOpen={deleteOpen}
        onClose={() => {
          setDeleteOpen(false);
          setDeleteTarget(null);
        }}
        itemLabel={deleteLabel}
        onConfirm={confirmDelete}
        isLoading={deleteMutation.isPending}
      />
    </section>
  );
};
