import React, { useEffect, useMemo, useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { DsSelect } from '@/components/ui/DsSelect';
import { TableActions } from '@/features/applications/components/TableActions';
import { TablePagination } from '@/features/applications/components/TablePagination';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { DeleteConfirmModal } from '@/features/website/about/components/DeleteConfirmModal';
import {
  useDeleteWebsitePackage,
  useWebsitePackages,
} from '../hooks/useWebsitePackages';
import { websitePackageService } from '../services/websitePackageService';
import { WebsitePackageRow } from '../types/websitePackage.types';
import { PackageFormDialog } from '../components/PackageFormDialog';
import { PackageViewDialog } from '../components/PackageViewDialog';
import { PackageReorderDialog } from '../components/PackageReorderDialog';
import '../packages.css';

const PER_PAGE = 10;

type SortKey = 'slug' | 'price' | 'is_free_trial' | 'title' | 'is_active' | 'order' | 'period';

interface Column {
  title: string;
  key: SortKey | 'actions';
  width: string;
  align?: 'center';
  sortable: boolean;
}

interface Filters {
  search: string;
  status: 'all' | 'active' | 'inactive';
  period: 'all' | 'month' | 'year';
  sortKey: SortKey | null;
  sortOrder: 'asc' | 'desc';
  page: number;
}

const initialFilters: Filters = {
  search: '',
  status: 'all',
  period: 'all',
  sortKey: null,
  sortOrder: 'asc',
  page: 1,
};

const buildColumns = (lang: 'ar' | 'en'): Column[] => {
  const t = (key: string) => translateKey(lang, key);
  return [
    { title: t('slug'), key: 'slug', width: '20%', sortable: true },
    { title: t('price'), key: 'price', width: '12%', sortable: true },
    { title: t('type'), key: 'is_free_trial', width: '12%', sortable: true },
    // The flat catalog's `title` key belongs to factory_reset; the live page
    // header shows the page-scoped label, so keep the literal here.
    { title: lang === 'ar' ? 'العنوان' : 'Title', key: 'title', width: '18%', sortable: true },
    { title: t('status'), key: 'is_active', width: '12%', sortable: true },
    { title: t('order'), key: 'order', width: '8%', sortable: true },
    { title: t('period'), key: 'period', width: '8%', sortable: true },
    { title: t('actions'), key: 'actions', width: '10%', align: 'center', sortable: false },
  ];
};

const asBool = (value: unknown): boolean => {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    return ['1', 'true', 'yes', 'y'].includes(normalized);
  }
  return Boolean(value);
};

const rowTitle = (row: WebsitePackageRow): string => {
  const translated = row.translation?.title;
  const translatedAr = typeof translated === 'string' ? translated : translated?.ar;
  if (translatedAr) return translatedAr;
  if (typeof row.title === 'string') return row.title;
  return row.title?.ar ?? '';
};

const packageType = (row: WebsitePackageRow, lang: 'ar' | 'en'): string => {
  const t = (key: string) => translateKey(lang, key);
  if (asBool(row.is_free_trial)) return t('free');
  if (asBool(row.is_business)) return lang === 'ar' ? 'أعمال' : 'Business';
  if (asBool(row.is_premium)) return t('premium');
  const slug = (row.slug ?? '').replace('/packages/', '');
  return slug || t('basic');
};

const periodLabel = (row: WebsitePackageRow, lang: 'ar' | 'en'): string => {
  if (row.period === 'year') return translateKey(lang, 'year');
  if (row.period === 'month') return translateKey(lang, 'month');
  return row.period || '—';
};

const SearchIcon: React.FC = () => (
  <svg
    className="packages-toolbar__search-icon"
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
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

const ResetIcon: React.FC = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </svg>
);

const ReorderIcon: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m3 16 4 4 4-4" />
    <path d="M7 20V4" />
    <path d="m21 8-4-4-4 4" />
    <path d="M17 4v16" />
  </svg>
);

const AddIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M7 2.91666V11.0833M2.91666 7H11.0833"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const SortDirectionIcon: React.FC<{ order: 'asc' | 'desc' }> = ({ order }) => (
  <svg
    className="v-data-table-header__sort-icon"
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      fill="currentColor"
      d={
        order === 'desc'
          ? 'M11 4h2v12l5.5-5.5l1.42 1.42L12 19.84l-7.92-7.92l1.42-1.42L11 16V4Z'
          : 'M13 20h-2V8l-5.5 5.5l-1.42-1.42L12 4.16l7.92 7.92l-1.42 1.42L13 8v12Z'
      }
    />
  </svg>
);

const PackageClosedIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M21 16.5c0 .38-.21.71-.53.88l-7.9 4.44c-.16.12-.36.18-.57.18s-.41-.06-.57-.18l-7.9-4.44A.991.991 0 0 1 3 16.5v-9c0-.38.21-.71.53-.88l7.9-4.44c.16-.12.36-.18.57-.18s.41.06.57.18l7.9 4.44c.32.17.53.5.53.88v9M12 4.15L5.04 8.07L12 12l6.96-3.93L12 4.15M5 15.91l6 3.38v-6.71L5 9.21v6.7m14 0v-6.7l-6 3.37v6.71l6-3.38Z" />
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

interface ListState {
  items: WebsitePackageRow[];
  total: number;
  lastPage: number;
}

const EMPTY_LIST: ListState = { items: [], total: 0, lastPage: 1 };

export const WebsitePackagesPage: React.FC = () => {
  const { lang } = useI18n();
  const { success, error: toastError } = useToast();
  const t = (key: string) => translateKey(lang, key);
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const columns = useMemo(() => buildColumns(lang), [lang]);

  const packageableId = useMemo(() => {
    const raw = new URLSearchParams(window.location.search).get('packageable_id');
    if (raw === null || raw === '') return null;
    const numeric = Number(raw);
    return Number.isNaN(numeric) ? null : numeric;
  }, []);

  const [searchInput, setSearchInput] = useState('');
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [list, setList] = useState<ListState>(EMPTY_LIST);

  const query = useWebsitePackages({
    search: filters.search || undefined,
    page: filters.page,
    status: filters.status,
    period: filters.period,
    sortBy: filters.sortKey ?? undefined,
    sortOrder: filters.sortOrder,
  });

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
  const [editing, setEditing] = useState<WebsitePackageRow | null>(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [viewing, setViewing] = useState<WebsitePackageRow | null>(null);
  const [reorderOpen, setReorderOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<WebsitePackageRow | null>(null);

  const deleteMutation = useDeleteWebsitePackage();

  const hasFilters =
    filters.status !== 'all' ||
    filters.period !== 'all' ||
    searchInput.trim().length > 0;

  const applyFilters = (patch: Partial<Filters>) => {
    setFilters((current) => ({ ...current, ...patch }));
  };

  const runSearch = () => {
    applyFilters({ search: searchInput.trim(), page: 1 });
  };

  const changeStatus = (value: string) => {
    applyFilters({
      status: value === 'active' || value === 'inactive' ? value : 'all',
      search: searchInput.trim(),
      page: 1,
    });
  };

  const changePeriod = (value: string) => {
    applyFilters({
      period: value === 'month' || value === 'year' ? value : 'all',
      search: searchInput.trim(),
      page: 1,
    });
  };

  const clearSearch = () => {
    setSearchInput('');
    applyFilters({ search: '', page: 1 });
  };

  const resetFilters = () => {
    setSearchInput('');
    setFilters(initialFilters);
  };

  const toggleSort = (key: SortKey) => {
    setFilters((current) => {
      const order: 'asc' | 'desc' =
        current.sortKey === key && current.sortOrder === 'asc' ? 'desc' : 'asc';
      return { ...current, sortKey: key, sortOrder: order, page: 1 };
    });
  };

  const loadDetails = async (row: WebsitePackageRow): Promise<WebsitePackageRow> => {
    if (!row.id) return row;
    try {
      const details = await websitePackageService.getPackage(row.id);
      return details?.id ? details : row;
    } catch {
      return row;
    }
  };

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = async (row: WebsitePackageRow) => {
    setEditing(row);
    setFormOpen(true);
    const details = await loadDetails(row);
    setEditing(details);
  };

  const openView = async (row: WebsitePackageRow) => {
    setViewing(row);
    setViewOpen(true);
    const details = await loadDetails(row);
    setViewing(details);
  };

  const openDelete = (row: WebsitePackageRow) => {
    setDeleteTarget(row);
    setDeleteOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      const message = await deleteMutation.mutateAsync(deleteTarget.id);
      success(message || t('success'));
      setDeleteOpen(false);
      setDeleteTarget(null);
      void query.refetch();
    } catch (caught) {
      toastError(
        (caught as { message?: string } | null)?.message || t('something_went_wrong')
      );
    }
  };

  const deleteLabel = deleteTarget ? rowTitle(deleteTarget) || String(deleteTarget.id) : '';

  return (
    <section className="packages-page">
      <PageHeader
        breadcrumbs={[t('home'), t('website'), t('packages')]}
        title={t('packages')}
        action={
          <div className="packages-header__actions">
            <button
              type="button"
              className="packages-btn-reorder"
              onClick={() => setReorderOpen(true)}
            >
              <ReorderIcon />
              <span>{t('reorder_packages')}</span>
            </button>
            <button type="button" className="packages-btn-add" onClick={openAdd}>
              <AddIcon />
              <span>{t('add_package')}</span>
            </button>
          </div>
        }
      />

      <div className="packages-table-wrapper">
        <div className="packages-table-card">
          <div className="packages-toolbar">
            <div className="packages-toolbar__filters">
              <div className="packages-toolbar__search">
                <SearchIcon />
                <input
                  type="text"
                  className="packages-toolbar__search-input"
                  placeholder={t('search_in_packages')}
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  onKeyUp={(event) => {
                    if (event.key === 'Enter') runSearch();
                  }}
                />
                {searchInput ? (
                  <button
                    type="button"
                    className="packages-toolbar__clear-btn"
                    onClick={clearSearch}
                  >
                    ✕
                  </button>
                ) : null}
              </div>

              <div className="packages-toolbar__select-wrap packages-filter-select">
                <DsSelect
                  value={filters.status}
                  options={[
                    { value: 'all', label: t('all_statuses') },
                    { value: 'active', label: t('is_active') },
                    { value: 'inactive', label: t('not_active') },
                  ]}
                  onChange={changeStatus}
                  dir={dir}
                />
              </div>

              <div className="packages-toolbar__select-wrap packages-filter-select">
                <DsSelect
                  value={filters.period}
                  options={[
                    { value: 'all', label: t('all_periods') },
                    { value: 'month', label: t('month') },
                    { value: 'year', label: t('year') },
                  ]}
                  onChange={changePeriod}
                  dir={dir}
                />
              </div>

              {hasFilters ? (
                <button
                  type="button"
                  className="packages-toolbar__reset-btn"
                  onClick={resetFilters}
                >
                  <ResetIcon />
                  <span>{t('reset')}</span>
                </button>
              ) : null}
            </div>
          </div>

          {isLoading ? (
            <SkeletonTable columns={columns} />
          ) : (
            <div className="v-table packages-data-table text-no-wrap rounded-0">
              <div className="v-table__wrapper">
                <table>
                  <thead>
                    <tr>
                      {columns.map((column) => {
                        const isSorted = column.sortable && filters.sortKey === column.key;
                        return (
                          <th
                            key={column.key}
                            className={[
                              'v-data-table__td',
                              column.align === 'center'
                                ? 'v-data-table-column--align-center'
                                : 'v-data-table-column--align-start',
                              'v-data-table__th',
                              column.sortable ? 'v-data-table__th--sortable' : '',
                              isSorted ? 'v-data-table__th--sorted' : '',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                            style={{ width: column.width, minWidth: column.width }}
                            onClick={() => {
                              if (column.sortable && column.key !== 'actions') {
                                toggleSort(column.key);
                              }
                            }}
                          >
                            <div className="v-data-table-header__content">
                              <span>{column.title}</span>
                              {column.sortable ? (
                                <SortDirectionIcon
                                  order={isSorted ? filters.sortOrder : 'asc'}
                                />
                              ) : null}
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {list.items.length > 0 ? (
                      list.items.map((row) => {
                        const active = asBool(row.is_active);
                        const title = rowTitle(row);
                        return (
                          <tr key={row.id} className="v-data-table__tr">
                            <td
                              className="v-data-table__td v-data-table-column--align-start"
                              style={{ width: '20%' }}
                            >
                              <span className="packages-table__slug" dir="ltr">
                                {row.slug || '—'}
                              </span>
                            </td>
                            <td
                              className="v-data-table__td v-data-table-column--align-start"
                              style={{ width: '12%' }}
                            >
                              <span className="packages-table__price">
                                {row.price != null ? `${row.price} ${t('SAR')}` : '—'}
                              </span>
                            </td>
                            <td
                              className="v-data-table__td v-data-table-column--align-start"
                              style={{ width: '12%' }}
                            >
                              <span className="packages-table__type">
                                {packageType(row, lang)}
                              </span>
                            </td>
                            <td
                              className="v-data-table__td v-data-table-column--align-start"
                              style={{ width: '18%' }}
                            >
                              <div className="packages-table__title-cell">
                                <span className="packages-table__title-text">
                                  {title || '—'}
                                </span>
                                {asBool(row.is_recommended) ? (
                                  <span className="packages-table__badge packages-table__badge--recommended">
                                    {t('recommended')}
                                  </span>
                                ) : null}
                                {asBool(row.is_premium) ? (
                                  <span className="packages-table__badge packages-table__badge--premium">
                                    {t('premium')}
                                  </span>
                                ) : null}
                              </div>
                            </td>
                            <td
                              className="v-data-table__td v-data-table-column--align-start"
                              style={{ width: '12%' }}
                            >
                              <div
                                className={`packages-table__status-badge ${
                                  active
                                    ? 'packages-table__status-badge--active'
                                    : 'packages-table__status-badge--inactive'
                                }`}
                              >
                                <span className="packages-table__status-dot" />
                                <span className="packages-table__status-text">
                                  {active ? t('active') : t('inactive')}
                                </span>
                              </div>
                            </td>
                            <td
                              className="v-data-table__td v-data-table-column--align-start"
                              style={{ width: '8%' }}
                            >
                              <span className="packages-table__order">{row.order ?? 0}</span>
                            </td>
                            <td
                              className="v-data-table__td v-data-table-column--align-start"
                              style={{ width: '8%' }}
                            >
                              <span className="packages-table__period">
                                {periodLabel(row, lang)}
                              </span>
                            </td>
                            <td
                              className="v-data-table__td v-data-table-column--align-center"
                              style={{ width: '10%' }}
                            >
                              <TableActions
                                showView
                                showEdit
                                showDelete
                                onView={() => void openView(row)}
                                onEdit={() => void openEdit(row)}
                                onDelete={() => openDelete(row)}
                              />
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr className="v-data-table__tr v-data-table-rows-no-data">
                        <td colSpan={columns.length}>
                          <div className="ds-empty">
                            <span className="ds-empty__icon">
                              <PackageClosedIcon />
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
              page={filters.page}
              itemsPerPage={PER_PAGE}
              totalItems={list.total}
              totalPages={list.lastPage}
              loading={false}
              onChange={(page) => applyFilters({ page })}
            />
          ) : null}
        </div>
      </div>

      <PackageFormDialog
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        packageData={editing}
        packageableId={packageableId}
        onSaved={() => void query.refetch()}
      />

      <PackageViewDialog
        isOpen={viewOpen}
        onClose={() => setViewOpen(false)}
        packageData={viewing}
      />

      <PackageReorderDialog
        isOpen={reorderOpen}
        onClose={() => setReorderOpen(false)}
        onReordered={() => void query.refetch()}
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
