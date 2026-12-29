import React, { useEffect, useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { TableActions } from '@/features/applications/components/TableActions';
import { TablePagination } from '@/features/applications/components/TablePagination';
import { DeleteConfirmModal } from '@/features/website/about/components/DeleteConfirmModal';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import {
  useDeleteWebsiteDevice,
  useSaveWebsiteDevice,
  useWebsiteDevices,
} from '../hooks/useWebsiteDevices';
import { websiteDeviceService } from '../services/websiteDeviceService';
import { WebsiteDeviceFormValues, WebsiteDeviceRow } from '../types/websiteDevice.types';
import { DeviceFormDialog } from '../components/DeviceFormDialog';
import { DeviceViewDialog } from '../components/DeviceViewDialog';
import '../devices.css';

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
    { title: t('image'), width: '20%' },
    { title: t('title'), width: '40%' },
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

const DevicesIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6m19 2h-8c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h8c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1m-1 9h-6v-7h6v7Z" />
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

/** Mirrors the live row text resolver: translation first, then raw fields, JSON-decoded. */
const rowText = (row: WebsiteDeviceRow, lang: 'ar' | 'en'): string => {
  const translation = row.translation ?? {};
  const source =
    (translation.title as { ar?: string; en?: string } | undefined)?.[lang] ||
    (translation.label as { ar?: string; en?: string } | undefined)?.[lang] ||
    (translation.name as { ar?: string; en?: string } | undefined)?.[lang] ||
    row.title ||
    row.label ||
    row.name;
  if (!source) return '';
  if (typeof source === 'string') {
    const trimmed = source.trim();
    if (
      (trimmed.startsWith('{') && trimmed.endsWith('}')) ||
      (trimmed.startsWith('[') && trimmed.endsWith(']'))
    ) {
      try {
        const parsed = JSON.parse(trimmed) as { ar?: string; en?: string } | string;
        if (parsed && typeof parsed === 'object') {
          return lang === 'ar'
            ? parsed.ar || (Object.values(parsed)[0] as string) || ''
            : parsed.en || '';
        }
        return lang === 'ar' ? String(parsed ?? '') : '';
      } catch {
        return lang === 'ar' ? source : '';
      }
    }
    return lang === 'ar' ? source : '';
  }
  return '';
};

interface ListState {
  items: WebsiteDeviceRow[];
  total: number;
  lastPage: number;
}

const EMPTY_LIST: ListState = { items: [], total: 0, lastPage: 1 };

const rowKey = (row: WebsiteDeviceRow): string =>
  row.slug || String(row.id ?? '');

export const WebsiteDevicesPage: React.FC = () => {
  const { lang } = useI18n();
  const { success, error: toastError } = useToast();
  const t = (key: string) => translateKey(lang, key);
  const columns = buildColumns(lang);

  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [list, setList] = useState<ListState>(EMPTY_LIST);

  const query = useWebsiteDevices(appliedSearch, page, PER_PAGE);

  useEffect(() => {
    if (query.data) {
      setList({ items: query.data.items, total: query.data.total, lastPage: query.data.lastPage });
    } else if (query.isError) {
      setList(EMPTY_LIST);
    }
  }, [query.data, query.isError]);

  const isLoading = query.isFetching;

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<WebsiteDeviceRow | null>(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [viewing, setViewing] = useState<WebsiteDeviceRow | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<WebsiteDeviceRow | null>(null);

  const saveMutation = useSaveWebsiteDevice();
  const deleteMutation = useDeleteWebsiteDevice();

  const runSearch = () => {
    setPage(1);
    setAppliedSearch(search.trim());
  };

  const loadDetails = async (row: WebsiteDeviceRow): Promise<WebsiteDeviceRow> => {
    const key = rowKey(row);
    if (!key) return row;
    try {
      const details = await websiteDeviceService.getDevice(key);
      return details?.id ? details : row;
    } catch {
      return row;
    }
  };

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = async (row: WebsiteDeviceRow) => {
    setEditing(row);
    setFormOpen(true);
    const details = await loadDetails(row);
    setEditing(details);
  };

  const openView = async (row: WebsiteDeviceRow) => {
    setViewing(row);
    setViewOpen(true);
    const details = await loadDetails(row);
    setViewing(details);
  };

  const openDelete = (row: WebsiteDeviceRow) => {
    setDeleteTarget(row);
    setDeleteOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      const message = await deleteMutation.mutateAsync(rowKey(deleteTarget));
      success(message || t('success'));
      setDeleteOpen(false);
      setDeleteTarget(null);
      void query.refetch();
    } catch (caught) {
      toastError((caught as { message?: string } | null)?.message || t('something_went_wrong'));
    }
  };

  const handleSubmit = async (values: WebsiteDeviceFormValues, image: File | null) => {
    const message = await saveMutation.mutateAsync({
      slug: editing && editing.id ? rowKey(editing) : undefined,
      id: editing?.id,
      values,
      image,
    });
    success(message || t('success'));
    void query.refetch();
  };

  const deleteLabel = deleteTarget
    ? rowText(deleteTarget, 'ar') || String(deleteTarget.id)
    : '';

  return (
    <section className="devices-page">
      <PageHeader
        breadcrumbs={[t('home'), t('website'), t('devices')]}
        title={t('devices')}
        actionLabel={t('add_device')}
        onAction={openAdd}
      />

      <div className="devices-table-wrapper">
        <div className="devices-table-card">
          <div className="table-toolbar">
            <div className="table-toolbar__search">
              <div className="table-toolbar__search-box">
                <SearchIcon />
                <input
                  type="search"
                  className="table-toolbar__search-input"
                  placeholder={t('search_device')}
                  aria-label={t('search_device')}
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
                  {list.total} {t('devices')}
                </span>
              </div>
            </div>
          </div>

          {isLoading ? (
            <SkeletonTable columns={columns} />
          ) : (
            <div className="v-table devices-data-table text-no-wrap rounded-0">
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
                      list.items.map((device) => {
                        const isActive = Number(device.is_active) === 1;
                        const titleAr = rowText(device, 'ar') || '-';
                        const titleEn = rowText(device, 'en');
                        const image = device.device_image || device.image || FALLBACK_LOGO;
                        return (
                          <tr key={rowKey(device)}>
                            <td>
                              <div className="devices-table__image-box">
                                <img src={image} alt="device-image" className="devices-table__thumb" />
                              </div>
                            </td>
                            <td>
                              <div className="devices-table__title-cell">
                                <span className="devices-table__title-ar" title={titleAr}>
                                  {titleAr}
                                </span>
                                {titleEn && titleEn !== titleAr ? (
                                  <span
                                    className="devices-table__title-en"
                                    dir="ltr"
                                    title={titleEn}
                                  >
                                    {titleEn}
                                  </span>
                                ) : null}
                              </div>
                            </td>
                            <td>
                              <div
                                className={`devices-table__status-badge ${
                                  isActive
                                    ? 'devices-table__status-badge--active'
                                    : 'devices-table__status-badge--inactive'
                                }`}
                              >
                                <span className="devices-table__status-text">
                                  {isActive ? t('active') : t('inactive')}
                                </span>
                                <span className="devices-table__status-dot" />
                              </div>
                            </td>
                            <td className="v-data-table-column--align-center">
                              <TableActions
                                showView
                                showEdit
                                showDelete
                                onView={() => void openView(device)}
                                onEdit={() => void openEdit(device)}
                                onDelete={() => openDelete(device)}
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
                              <DevicesIcon />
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

      <DeviceFormDialog
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        device={editing}
        isSaving={saveMutation.isPending}
        onSubmit={handleSubmit}
      />

      <DeviceViewDialog
        isOpen={viewOpen}
        onClose={() => setViewOpen(false)}
        device={viewing}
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
