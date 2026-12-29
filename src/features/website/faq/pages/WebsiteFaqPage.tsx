import React, { useEffect, useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { TableActions } from '@/features/applications/components/TableActions';
import { TablePagination } from '@/features/applications/components/TablePagination';
import { DeleteConfirmModal } from '@/features/website/about/components/DeleteConfirmModal';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import { useDeleteFaq, useFaqs, useSaveFaq } from '../hooks/useWebsiteFaq';
import { FaqFormValues, FaqRow } from '../types/websiteFaq.types';
import { FaqFormDialog } from '../components/FaqFormDialog';
import { FaqViewDialog } from '../components/FaqViewDialog';
import '../faq.css';

const PER_PAGE = 10;

interface Column {
  title: string;
  width: string;
  align?: 'center';
}

const buildColumns = (t: (key: string) => string): Column[] => [
  { title: t('id'), width: '10%' },
  { title: t('question'), width: '45%' },
  { title: t('order'), width: '15%' },
  { title: t('status'), width: '15%' },
  { title: t('actions'), width: '15%', align: 'center' },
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

const FaqEmptyIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M11 18h2v-2h-2v2m1-16A10 10 0 0 0 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8m0-14a4 4 0 0 0-4 4h2a2 2 0 0 1 2-2a2 2 0 0 1 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5a4 4 0 0 0-4-4Z" />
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

const questionText = (row: FaqRow, lang: 'ar' | 'en'): string => {
  const q = row.question;
  if (!q) return '—';
  if (typeof q === 'string') return q || '—';
  return (lang === 'en' ? q.en || q.ar : q.ar || q.en) || '—';
};

interface ListState {
  items: FaqRow[];
  total: number;
  lastPage: number;
}

const EMPTY_LIST: ListState = { items: [], total: 0, lastPage: 1 };

export const WebsiteFaqPage: React.FC = () => {
  const { lang } = useI18n();
  const { success, error: toastError } = useToast();
  const t = (key: string) => translateKey(lang, key);
  const columns = buildColumns(t);

  const [search, setSearch] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [list, setList] = useState<ListState>(EMPTY_LIST);

  const query = useFaqs(appliedSearch, page, PER_PAGE);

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

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<FaqRow | null>(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [viewing, setViewing] = useState<FaqRow | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<FaqRow | null>(null);

  const saveMutation = useSaveFaq();
  const deleteMutation = useDeleteFaq();

  const runSearch = () => {
    setPage(1);
    setAppliedSearch(search.trim());
  };

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (row: FaqRow) => {
    setEditing(row);
    setFormOpen(true);
  };

  const openView = (row: FaqRow) => {
    setViewing(row);
    setViewOpen(true);
  };

  const openDelete = (row: FaqRow) => {
    setDeleteTarget(row);
    setDeleteOpen(true);
  };

  const handleSave = async (values: FaqFormValues) => {
    const id = editing?.id;
    try {
      const message = await saveMutation.mutateAsync({ id, values });
      success(message || t('saved_successfully'));
      setEditing(null);
      void query.refetch();
    } catch (caught) {
      toastError((caught as { message?: string } | null)?.message || t('something_went_wrong'));
      throw caught;
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget?.id) return;
    try {
      const message = await deleteMutation.mutateAsync(deleteTarget.id);
      success(message || t('deleted_successfully'));
      setDeleteOpen(false);
      setDeleteTarget(null);
      void query.refetch();
    } catch (caught) {
      toastError((caught as { message?: string } | null)?.message || t('something_went_wrong'));
    }
  };

  const deleteLabel = deleteTarget
    ? (typeof deleteTarget.question === 'string'
        ? deleteTarget.question
        : deleteTarget.question?.ar || deleteTarget.question?.en) || `#${deleteTarget.id}`
    : '';

  return (
    <section className="faq-page">
      <PageHeader
        breadcrumbs={[t('home'), t('website'), t('faq')]}
        title={t('faq')}
        actionLabel={t('add_faq')}
        onAction={openAdd}
      />

      <div className="faq-table-wrapper">
        <div className="faq-table-card">
          <div className="table-toolbar">
            <div className="table-toolbar__search">
              <div className="table-toolbar__search-box">
                <SearchIcon />
                <input
                  type="search"
                  className="table-toolbar__search-input"
                  placeholder={t('search_faq')}
                  aria-label={t('search_faq')}
                  value={search}
                  onChange={(event) => {
                    const val = event.target.value;
                    setSearch(val);
                    if (!val.trim() && appliedSearch) {
                      setPage(1);
                      setAppliedSearch('');
                    }
                  }}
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
                  {list.total} {t('questions')}
                </span>
              </div>
            </div>
          </div>

          {query.isFetching ? (
            <SkeletonTable columns={columns} />
          ) : (
            <div className="v-table faq-data-table text-no-wrap rounded-0">
              <div className="v-table__wrapper">
                <table>
                  <thead>
                    <tr>
                      {columns.map((column, index) => (
                        <th
                          key={index}
                          className={
                            column.align === 'center'
                              ? 'v-data-table-column--align-center'
                              : undefined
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
                        const active = row.is_active === true || row.is_active === 1;
                        const qText = questionText(row, lang);
                        return (
                          <tr key={String(row.id)}>
                            <td>
                              <span className="faq-table__id">{row.id}</span>
                            </td>
                            <td>
                              <span
                                className="faq-table__question"
                                dir={lang === 'ar' ? 'rtl' : 'ltr'}
                                title={qText}
                              >
                                {qText}
                              </span>
                            </td>
                            <td>
                              <span className="faq-table__order">{row.order ?? '—'}</span>
                            </td>
                            <td>
                              <div className={`faq-table__badge ${active ? 'is-active' : 'is-inactive'}`}>
                                <span className="faq-table__badge-dot" />
                                <span>{active ? t('active') : t('inactive')}</span>
                              </div>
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
                              <FaqEmptyIcon />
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

          {!query.isFetching ? (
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

      <FaqFormDialog
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        faq={editing}
        isSaving={saveMutation.isPending}
        onSubmit={handleSave}
      />

      <FaqViewDialog
        isOpen={viewOpen}
        onClose={() => setViewOpen(false)}
        faq={viewing}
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
