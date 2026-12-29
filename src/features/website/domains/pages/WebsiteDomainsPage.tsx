import React, { useEffect, useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { TableActions } from '@/features/applications/components/TableActions';
import { TablePagination } from '@/features/applications/components/TablePagination';
import { DeleteConfirmModal } from '@/features/website/about/components/DeleteConfirmModal';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import {
  useAreasOfWork,
  useDeleteAreaOfWork,
  useSaveAreaOfWork,
} from '../hooks/useWebsiteDomains';
import {
  AreaOfWorkFiles,
  AreaOfWorkFormValues,
  AreaOfWorkRow,
} from '../types/websiteDomain.types';
import { AreaOfWorkFormDialog } from '../components/AreaOfWorkFormDialog';
import { AreaOfWorkViewDialog } from '../components/AreaOfWorkViewDialog';
import '../domains.css';

const PER_PAGE = 10;

interface Column {
  title: string;
  width: string;
  align?: 'center';
}

const buildColumns = (lang: 'ar' | 'en'): Column[] => {
  const t = (key: string) => translateKey(lang, key);
  return [
    { title: t('link'), width: '22%' },
    { title: t('title'), width: '26%' },
    { title: t('description'), width: '26%' },
    { title: t('created_at'), width: '14%' },
    { title: t('actions'), width: '12%', align: 'center' },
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

const BriefcaseIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M10 4h4a2 2 0 0 1 2 2v1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1h4V6a2 2 0 0 1 2-2m0 3h4V6h-4v1M5 10v9h14v-9h-4v1h-2v-1h-2v1H9v-1H5Z" />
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

type TextSource = { ar?: string | null; en?: string | null } | string | null | undefined;

const localized = (value: TextSource): { ar: string; en: string } => {
  if (value == null) return { ar: '', en: '' };
  if (typeof value === 'string') return { ar: value, en: '' };
  return { ar: value.ar || '', en: value.en || '' };
};

const translationOf = (row: AreaOfWorkRow, key: string): { ar: string; en: string } =>
  localized((row.translation?.[key] ?? null) as TextSource);

const rowTitle = (row: AreaOfWorkRow, lang: 'ar' | 'en'): string => {
  const translation = translationOf(row, 'title');
  const raw = localized(row.title);
  return lang === 'ar' ? translation.ar || raw.ar || '-' : translation.en || '';
};

const rowDescription = (row: AreaOfWorkRow): string => {
  const shortDesc = translationOf(row, 'short_description');
  const description = translationOf(row, 'description');
  return shortDesc.ar || description.ar || localized(row.description).ar || '-';
};

/** Live formats created_at as a local YYYY-MM-DD date; unparseable values fall through. */
const formatDate = (value?: string | null): string => {
  if (!value) return '-';
  try {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  } catch {
    return value;
  }
};

interface ListState {
  items: AreaOfWorkRow[];
  total: number;
  lastPage: number;
}

const EMPTY_LIST: ListState = { items: [], total: 0, lastPage: 1 };

export const WebsiteDomainsPage: React.FC = () => {
  const { lang } = useI18n();
  const { success, error: toastError } = useToast();
  const t = (key: string) => translateKey(lang, key);
  const columns = buildColumns(lang);

  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [list, setList] = useState<ListState>(EMPTY_LIST);

  const query = useAreasOfWork(appliedSearch, page, PER_PAGE);

  // Live keeps the last fetched rows on screen while the next request runs and
  // only clears them when the request fails.
  useEffect(() => {
    if (query.data) {
      setList({ items: query.data.items, total: query.data.total, lastPage: query.data.lastPage });
    } else if (query.isError) {
      setList(EMPTY_LIST);
    }
  }, [query.data, query.isError]);

  const isLoading = query.isFetching;

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AreaOfWorkRow | null>(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [viewing, setViewing] = useState<AreaOfWorkRow | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AreaOfWorkRow | null>(null);

  const saveMutation = useSaveAreaOfWork();
  const deleteMutation = useDeleteAreaOfWork();

  const runSearch = () => {
    setPage(1);
    setAppliedSearch(search.trim());
  };

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (row: AreaOfWorkRow) => {
    setEditing(row);
    setFormOpen(true);
  };

  const openView = (row: AreaOfWorkRow) => {
    setViewing(row);
    setViewOpen(true);
  };

  const openDelete = (row: AreaOfWorkRow) => {
    setDeleteTarget(row);
    setDeleteOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget?.slug) return;
    try {
      const message = await deleteMutation.mutateAsync(deleteTarget.slug);
      success(message || t('deleted_successfully'));
      setDeleteOpen(false);
      setDeleteTarget(null);
      void query.refetch();
    } catch (caught) {
      toastError((caught as { message?: string } | null)?.message || 'حدث خطأ');
    }
  };

  const handleSubmit = async (values: AreaOfWorkFormValues, files: AreaOfWorkFiles) => {
    const originalSlug = editing?.slug || undefined;
    try {
      const message = await saveMutation.mutateAsync({
        slug: originalSlug,
        values,
        files,
      });
      success(message || t(originalSlug ? 'saved_successfully' : 'added_successfully'));
      setEditing(null);
      void query.refetch();
    } catch (caught) {
      toastError(
        (caught as { message?: string } | null)?.message || t('something_went_wrong')
      );
      throw caught;
    }
  };

  const deleteLabel = deleteTarget
    ? translationOf(deleteTarget, 'title').ar || localized(deleteTarget.title).ar || deleteTarget.slug || ''
    : '';

  return (
    <section className="areas-page">
      <PageHeader
        breadcrumbs={[t('home'), t('website'), t('areas_of_work')]}
        title={t('areas_of_work')}
        actionLabel={t('add_area_of_work')}
        onAction={openAdd}
      />

      <div className="areas-table-wrapper">
        <div className="areas-table-card">
          <div className="table-toolbar">
            <div className="table-toolbar__search">
              <div className="table-toolbar__search-box">
                <SearchIcon />
                <input
                  type="search"
                  className="table-toolbar__search-input"
                  placeholder={t('search_area_of_work')}
                  aria-label={t('search_area_of_work')}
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
                  {list.total} {t('areas_of_work')}
                </span>
              </div>
            </div>
          </div>

          {isLoading ? (
            <SkeletonTable columns={columns} />
          ) : (
            <div className="v-table areas-data-table text-no-wrap rounded-0">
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
                      list.items.map((row) => {
                        const titleAr = rowTitle(row, 'ar');
                        const titleEn = rowTitle(row, 'en');
                        const description = rowDescription(row);
                        return (
                          <tr key={row.slug ?? row.id}>
                            <td>
                              <span className="areas-table__slug" title={row.slug ?? undefined}>
                                {row.slug}
                              </span>
                            </td>
                            <td>
                              <div className="areas-table__title-cell">
                                <span className="areas-table__title-ar" title={titleAr}>
                                  {titleAr}
                                </span>
                                {titleEn ? (
                                  <span
                                    className="areas-table__title-en"
                                    dir="ltr"
                                    title={titleEn}
                                  >
                                    {titleEn}
                                  </span>
                                ) : null}
                              </div>
                            </td>
                            <td>
                              <div className="areas-table__desc-wrapper">
                                <span className="areas-table__desc" title={description}>
                                  {description}
                                </span>
                              </div>
                            </td>
                            <td>
                              <span className="areas-table__date">{formatDate(row.created_at)}</span>
                            </td>
                            <td className="v-data-table-column--align-center">
                              <TableActions
                                showView
                                showEdit
                                showDelete
                                onView={() => openView(row)}
                                onEdit={() => openEdit(row)}
                                onDelete={() => openDelete(row)}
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
                              <BriefcaseIcon />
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

      <AreaOfWorkFormDialog
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        area={editing}
        isSaving={saveMutation.isPending}
        onSubmit={handleSubmit}
      />

      <AreaOfWorkViewDialog
        isOpen={viewOpen}
        onClose={() => setViewOpen(false)}
        area={viewing}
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
