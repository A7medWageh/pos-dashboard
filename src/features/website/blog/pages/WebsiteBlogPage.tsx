import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '@/components/layout/PageHeader';
import { TableActions } from '@/features/applications/components/TableActions';
import { TablePagination } from '@/features/applications/components/TablePagination';
import { DeleteConfirmModal } from '@/features/website/about/components/DeleteConfirmModal';
import { useToast } from '@/components/feedback/Toast';
import { translateKey } from '@/i18n';
import { useI18n } from '@/i18n/useI18n';
import {
  useBlogCategories,
  useBlogs,
  useDeleteBlog,
  useDeleteBlogCategory,
  useSaveBlog,
  useSaveBlogCategory,
} from '../hooks/useWebsiteBlog';
import { websiteBlogService } from '../services/websiteBlogService';
import {
  BlogCategoryFormValues,
  BlogCategoryRow,
  BlogFiles,
  BlogFormValues,
  BlogRow,
} from '../types/websiteBlog.types';
import { BlogFormDialog } from '../components/BlogFormDialog';
import { BlogViewDialog } from '../components/BlogViewDialog';
import { BlogCategoryFormDialog } from '../components/BlogCategoryFormDialog';
import { BlogCategoryViewDialog } from '../components/BlogCategoryViewDialog';
import '../blog.css';

type BlogTab = 'blogs' | 'categories';

const PER_PAGE = 10;

interface Column {
  title: string;
  width: string;
  align?: 'center';
}

const buildBlogColumns = (t: (key: string) => string): Column[] => [
  { title: t('image'), width: '60px' },
  { title: t('link'), width: '22%' },
  { title: t('title'), width: '38%' },
  { title: t('created_at'), width: '18%' },
  { title: t('actions'), width: '14%', align: 'center' },
];

const buildCategoryColumns = (t: (key: string) => string): Column[] => [
  { title: t('id'), width: '120px' },
  { title: t('category_name'), width: '72%' },
  { title: t('actions'), width: '14%', align: 'center' },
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

const ThumbPlaceholderIcon: React.FC = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <path d="M21 15l-5-5L5 21" />
  </svg>
);

const PostEmptyIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m-2 10H7v-2h10v2m0-4H7V7h10v2m-4 8H7v-2h6v2Z" />
  </svg>
);

const CategoryEmptyIcon: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M11 13.5v8H3v-8h8m-2 2H5v4h4v-4M12 2l5.5 9h-11L12 2m0 3.86L10.08 9h3.84L12 5.86M17.5 13c2.5 0 4.5 2 4.5 4.5S20 22 17.5 22 13 20 13 17.5s2-4.5 4.5-4.5m0 2a2.5 2.5 0 0 0-2.5 2.5 2.5 2.5 0 0 0 2.5 2.5 2.5 2.5 0 0 0 2.5-2.5 2.5 2.5 0 0 0-2.5-2.5Z" />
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

const formatSlug = (value?: string | null): string => {
  if (!value) return '-';
  return value.startsWith('/') ? value : `/${value}`;
};

const blogTitle = (row: BlogRow, lang: 'ar' | 'en'): string => {
  const title = row.translation?.title;
  return lang === 'ar' ? title?.ar || row.title || '-' : title?.en || '';
};

const categoryName = (row: BlogCategoryRow, lang: 'ar' | 'en'): string => {
  const name = row.translation?.name;
  return lang === 'ar'
    ? name?.ar || (typeof row.name === 'string' ? row.name : '') || '-'
    : name?.en || '';
};

interface ListState<T> {
  items: T[];
  total: number;
  lastPage: number;
}

const EMPTY_BLOGS: ListState<BlogRow> = { items: [], total: 0, lastPage: 1 };
const EMPTY_CATEGORIES: ListState<BlogCategoryRow> = { items: [], total: 0, lastPage: 1 };

export const WebsiteBlogPage: React.FC = () => {
  const { lang } = useI18n();
  const { success, error: toastError } = useToast();
  const t = (key: string) => translateKey(lang, key);
  const [searchParams, setSearchParams] = useSearchParams();

  const tab: BlogTab = searchParams.get('tab') === 'categories' ? 'categories' : 'blogs';

  const setTab = (next: BlogTab) => {
    const updated = new URLSearchParams(searchParams);
    updated.set('tab', next);
    setSearchParams(updated, { replace: true });
  };

  // Blogs tab state
  const [blogSearch, setBlogSearch] = useState('');
  const [appliedBlogSearch, setAppliedBlogSearch] = useState('');
  const [blogPage, setBlogPage] = useState(1);
  const [blogsList, setBlogsList] = useState<ListState<BlogRow>>(EMPTY_BLOGS);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const blogsQuery = useBlogs(appliedBlogSearch, blogPage, PER_PAGE, tab === 'blogs');

  useEffect(() => {
    if (blogsQuery.data) {
      setBlogsList({
        items: blogsQuery.data.items,
        total: blogsQuery.data.total,
        lastPage: blogsQuery.data.lastPage,
      });
    } else if (blogsQuery.isError) {
      setBlogsList(EMPTY_BLOGS);
    }
  }, [blogsQuery.data, blogsQuery.isError]);

  // Categories tab state
  const [catSearch, setCatSearch] = useState('');
  const [appliedCatSearch, setAppliedCatSearch] = useState('');
  const [catPage, setCatPage] = useState(1);
  const [categoriesList, setCategoriesList] = useState<ListState<BlogCategoryRow>>(EMPTY_CATEGORIES);

  const categoriesQuery = useBlogCategories(appliedCatSearch, catPage, tab === 'categories');

  useEffect(() => {
    if (categoriesQuery.data) {
      setCategoriesList({
        items: categoriesQuery.data.items,
        total: categoriesQuery.data.total,
        lastPage: categoriesQuery.data.lastPage,
      });
    } else if (categoriesQuery.isError) {
      setCategoriesList(EMPTY_CATEGORIES);
    }
  }, [categoriesQuery.data, categoriesQuery.isError]);

  // Blog dialogs state
  const [blogFormOpen, setBlogFormOpen] = useState(false);
  const [blogViewOpen, setBlogViewOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<BlogRow | null>(null);
  const [blogDeleteOpen, setBlogDeleteOpen] = useState(false);
  const [blogDeleteTarget, setBlogDeleteTarget] = useState<BlogRow | null>(null);

  // Category dialogs state
  const [catFormOpen, setCatFormOpen] = useState(false);
  const [catViewOpen, setCatViewOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<BlogCategoryRow | null>(null);
  const [catDeleteOpen, setCatDeleteOpen] = useState(false);
  const [catDeleteTarget, setCatDeleteTarget] = useState<BlogCategoryRow | null>(null);

  const saveBlogMutation = useSaveBlog();
  const deleteBlogMutation = useDeleteBlog();
  const saveCategoryMutation = useSaveBlogCategory();
  const deleteCategoryMutation = useDeleteBlogCategory();

  const blogColumns = buildBlogColumns(t);
  const categoryColumns = buildCategoryColumns(t);

  // Blog handlers
  const openAddBlog = () => {
    setSelectedBlog(null);
    setBlogFormOpen(true);
  };

  const openEditBlog = async (row: BlogRow) => {
    setSelectedBlog(row);
    setBlogFormOpen(true);
    if (row.slug) {
      try {
        const fresh = await websiteBlogService.getBlog(row.slug);
        if (fresh) setSelectedBlog(fresh);
      } catch {
        // Keep the list row if the detail call fails.
      }
    }
  };

  const openViewBlog = async (row: BlogRow) => {
    setSelectedBlog(row);
    setBlogViewOpen(true);
    if (row.slug) {
      try {
        const fresh = await websiteBlogService.getBlog(row.slug);
        if (fresh) setSelectedBlog(fresh);
      } catch {
        // Keep the list row if the detail call fails.
      }
    }
  };

  const openDeleteBlog = (row: BlogRow) => {
    setBlogDeleteTarget(row);
    setBlogDeleteOpen(true);
  };

  const handleSaveBlog = async (values: BlogFormValues, files: BlogFiles) => {
    const slug = selectedBlog?.slug || (selectedBlog?.id ? String(selectedBlog.id) : undefined);
    try {
      const message = await saveBlogMutation.mutateAsync({ slug, values, files });
      success(message || t(slug ? 'saved_successfully' : 'added_successfully'));
      setSelectedBlog(null);
      void blogsQuery.refetch();
    } catch (caught) {
      toastError((caught as { message?: string } | null)?.message || t('something_went_wrong'));
      throw caught;
    }
  };

  const confirmDeleteBlog = async () => {
    const idOrSlug = blogDeleteTarget?.id ?? blogDeleteTarget?.slug;
    if (!idOrSlug) return;
    try {
      const message = await deleteBlogMutation.mutateAsync(idOrSlug);
      success(message || t('deleted_successfully'));
      setBlogDeleteOpen(false);
      setBlogDeleteTarget(null);
      void blogsQuery.refetch();
    } catch (caught) {
      toastError((caught as { message?: string } | null)?.message || t('something_went_wrong'));
    }
  };

  // Category handlers
  const openAddCategory = () => {
    setSelectedCategory(null);
    setCatFormOpen(true);
  };

  const openEditCategory = (row: BlogCategoryRow) => {
    setSelectedCategory(row);
    setCatFormOpen(true);
  };

  const openViewCategory = (row: BlogCategoryRow) => {
    setSelectedCategory(row);
    setCatViewOpen(true);
  };

  const openDeleteCategory = (row: BlogCategoryRow) => {
    setCatDeleteTarget(row);
    setCatDeleteOpen(true);
  };

  const handleSaveCategory = async (values: BlogCategoryFormValues) => {
    const id = selectedCategory?.id;
    try {
      const message = await saveCategoryMutation.mutateAsync({ id, values });
      success(message || t('saved_successfully'));
      setSelectedCategory(null);
      void categoriesQuery.refetch();
    } catch (caught) {
      toastError((caught as { message?: string } | null)?.message || t('something_went_wrong'));
      throw caught;
    }
  };

  const confirmDeleteCategory = async () => {
    if (!catDeleteTarget?.id) return;
    try {
      const message = await deleteCategoryMutation.mutateAsync(Number(catDeleteTarget.id));
      success(message || t('deleted_successfully'));
      setCatDeleteOpen(false);
      setCatDeleteTarget(null);
      void categoriesQuery.refetch();
    } catch (caught) {
      toastError((caught as { message?: string } | null)?.message || t('something_went_wrong'));
    }
  };

  const blogDeleteLabel = blogDeleteTarget
    ? blogDeleteTarget.translation?.title?.ar || blogDeleteTarget.title || blogDeleteTarget.slug || ''
    : '';

  const catDeleteLabel = catDeleteTarget
    ? catDeleteTarget.translation?.name?.ar ||
      (typeof catDeleteTarget.name === 'string' ? catDeleteTarget.name : '') ||
      `#${catDeleteTarget.id}`
    : '';

  return (
    <section className="blogs-page">
      <PageHeader
        breadcrumbs={[t('home'), t('website'), t(tab === 'blogs' ? 'blogs' : 'blogCategories')]}
        title={t(tab === 'blogs' ? 'blogs' : 'blogCategories')}
        actionLabel={t(tab === 'blogs' ? 'add_blog' : 'add_blog_category')}
        onAction={tab === 'blogs' ? openAddBlog : openAddCategory}
      />

      <div className="blogs-table-wrapper">
        <div className="blogs-table-card">
          <div className="apps-tabs-bar">
            <div className="apps-tabs-track" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'blogs'}
                className={`apps-tab-btn${tab === 'blogs' ? ' is-active' : ''}`}
                onClick={() => setTab('blogs')}
              >
                <span className="apps-tab-btn__text">{t('blogs')}</span>
                {blogsList.total > 0 ? (
                  <span className="apps-tab-btn__badge">{blogsList.total}</span>
                ) : null}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'categories'}
                className={`apps-tab-btn${tab === 'categories' ? ' is-active' : ''}`}
                onClick={() => setTab('categories')}
              >
                <span className="apps-tab-btn__text">{t('blogCategories')}</span>
                {categoriesList.total > 0 ? (
                  <span className="apps-tab-btn__badge">{categoriesList.total}</span>
                ) : null}
              </button>
            </div>
          </div>

          {tab === 'blogs' ? (
            <>
              <div className="table-toolbar">
                <div className="table-toolbar__search">
                  <div className="table-toolbar__search-box">
                    <SearchIcon />
                    <input
                      type="search"
                      className="table-toolbar__search-input"
                      placeholder={t('search_blog')}
                      aria-label={t('search_blog')}
                      value={blogSearch}
                      onChange={(event) => setBlogSearch(event.target.value)}
                      onKeyUp={(event) => {
                        if (event.key === 'Enter') {
                          setBlogPage(1);
                          setAppliedBlogSearch(blogSearch.trim());
                        }
                      }}
                    />
                    {blogSearch ? (
                      <button
                        type="button"
                        className="table-toolbar__clear-btn"
                        aria-label={t('clear_search')}
                        onClick={() => {
                          setBlogSearch('');
                          setBlogPage(1);
                          setAppliedBlogSearch('');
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
                      {blogsList.total} {t('blogs')}
                    </span>
                  </div>
                </div>
              </div>

              {blogsQuery.isFetching ? (
                <SkeletonTable columns={blogColumns} />
              ) : (
                <div className="v-table blogs-data-table text-no-wrap rounded-0">
                  <div className="v-table__wrapper">
                    <table>
                      <thead>
                        <tr>
                          {blogColumns.map((column, index) => (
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
                        {blogsList.items.length > 0 ? (
                          blogsList.items.map((row) => {
                            const rowKey = String(row.slug ?? row.id ?? '');
                            const showImage = Boolean(row.image) && !brokenImages[rowKey];
                            const titleAr = blogTitle(row, 'ar');
                            const titleEn = blogTitle(row, 'en');
                            return (
                              <tr key={rowKey}>
                                <td>
                                  <div className="blogs-table__image-box">
                                    {showImage ? (
                                      <img
                                        src={row.image || ''}
                                        alt="blog-thumb"
                                        className="blogs-table__thumb"
                                        onError={() =>
                                          setBrokenImages((prev) => ({ ...prev, [rowKey]: true }))
                                        }
                                      />
                                    ) : (
                                      <div className="blogs-table__thumb-placeholder">
                                        <ThumbPlaceholderIcon />
                                      </div>
                                    )}
                                  </div>
                                </td>
                                <td>
                                  <span
                                    className="blogs-table__slug"
                                    title={row.slug ?? undefined}
                                    dir="ltr"
                                  >
                                    {formatSlug(row.slug)}
                                  </span>
                                </td>
                                <td>
                                  <div className="blogs-table__title-cell">
                                    <span className="blogs-table__title-ar" title={titleAr}>
                                      {titleAr}
                                    </span>
                                    {titleEn ? (
                                      <span
                                        className="blogs-table__title-en"
                                        dir="ltr"
                                        title={titleEn}
                                      >
                                        {titleEn}
                                      </span>
                                    ) : null}
                                  </div>
                                </td>
                                <td>
                                  <span className="blogs-table__date">
                                    {formatDate(row.created_at)}
                                  </span>
                                </td>
                                <td className="v-data-table-column--align-center">
                                  <TableActions
                                    showView
                                    showEdit
                                    showDelete
                                    onView={() => openViewBlog(row)}
                                    onEdit={() => openEditBlog(row)}
                                    onDelete={() => openDeleteBlog(row)}
                                  />
                                </td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr className="v-data-table-rows-no-data">
                            <td colSpan={blogColumns.length}>
                              <div className="ds-empty">
                                <span className="ds-empty__icon">
                                  <PostEmptyIcon />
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

              {!blogsQuery.isFetching ? (
                <TablePagination
                  page={blogPage}
                  itemsPerPage={PER_PAGE}
                  totalItems={blogsList.total}
                  totalPages={blogsList.lastPage}
                  loading={false}
                  onChange={setBlogPage}
                />
              ) : null}
            </>
          ) : (
            <>
              <div className="table-toolbar">
                <div className="table-toolbar__search">
                  <div className="table-toolbar__search-box">
                    <SearchIcon />
                    <input
                      type="search"
                      className="table-toolbar__search-input"
                      placeholder={t('search_category')}
                      aria-label={t('search_category')}
                      value={catSearch}
                      onChange={(event) => setCatSearch(event.target.value)}
                      onKeyUp={(event) => {
                        if (event.key === 'Enter') {
                          setCatPage(1);
                          setAppliedCatSearch(catSearch.trim());
                        }
                      }}
                    />
                    {catSearch ? (
                      <button
                        type="button"
                        className="table-toolbar__clear-btn"
                        aria-label={t('clear_search')}
                        onClick={() => {
                          setCatSearch('');
                          setCatPage(1);
                          setAppliedCatSearch('');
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
                      {categoriesList.total} {t('blogCategories')}
                    </span>
                  </div>
                </div>
              </div>

              {categoriesQuery.isFetching ? (
                <SkeletonTable columns={categoryColumns} />
              ) : (
                <div className="v-table blogs-data-table text-no-wrap rounded-0">
                  <div className="v-table__wrapper">
                    <table>
                      <thead>
                        <tr>
                          {categoryColumns.map((column, index) => (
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
                        {categoriesList.items.length > 0 ? (
                          categoriesList.items.map((row) => {
                            const nameAr = categoryName(row, 'ar');
                            const nameEn = categoryName(row, 'en');
                            return (
                              <tr key={String(row.id)}>
                                <td>
                                  <span className="blogs-table__id-tag">{` #${row.id}`}</span>
                                </td>
                                <td>
                                  <div className="blogs-table__title-cell">
                                    <span className="blogs-table__title-ar" title={nameAr}>
                                      {nameAr}
                                    </span>
                                    {nameEn ? (
                                      <span
                                        className="blogs-table__title-en"
                                        dir="ltr"
                                        title={nameEn}
                                      >
                                        {nameEn}
                                      </span>
                                    ) : null}
                                  </div>
                                </td>
                                <td className="v-data-table-column--align-center">
                                  <TableActions
                                    showView
                                    showEdit
                                    showDelete
                                    onView={() => openViewCategory(row)}
                                    onEdit={() => openEditCategory(row)}
                                    onDelete={() => openDeleteCategory(row)}
                                  />
                                </td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr className="v-data-table-rows-no-data">
                            <td colSpan={categoryColumns.length}>
                              <div className="ds-empty">
                                <span className="ds-empty__icon">
                                  <CategoryEmptyIcon />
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

              {!categoriesQuery.isFetching ? (
                <TablePagination
                  page={catPage}
                  itemsPerPage={PER_PAGE}
                  totalItems={categoriesList.total}
                  totalPages={categoriesList.lastPage}
                  loading={false}
                  onChange={setCatPage}
                />
              ) : null}
            </>
          )}
        </div>
      </div>

      <BlogFormDialog
        isOpen={blogFormOpen}
        onClose={() => setBlogFormOpen(false)}
        blog={selectedBlog}
        isSaving={saveBlogMutation.isPending}
        onSubmit={handleSaveBlog}
      />

      <BlogViewDialog
        isOpen={blogViewOpen}
        onClose={() => setBlogViewOpen(false)}
        blog={selectedBlog}
      />

      <DeleteConfirmModal
        isOpen={blogDeleteOpen}
        onClose={() => {
          setBlogDeleteOpen(false);
          setBlogDeleteTarget(null);
        }}
        itemLabel={blogDeleteLabel}
        onConfirm={confirmDeleteBlog}
        isLoading={deleteBlogMutation.isPending}
      />

      <BlogCategoryFormDialog
        isOpen={catFormOpen}
        onClose={() => setCatFormOpen(false)}
        category={selectedCategory}
        isSaving={saveCategoryMutation.isPending}
        onSubmit={handleSaveCategory}
      />

      <BlogCategoryViewDialog
        isOpen={catViewOpen}
        onClose={() => setCatViewOpen(false)}
        category={selectedCategory}
      />

      <DeleteConfirmModal
        isOpen={catDeleteOpen}
        onClose={() => {
          setCatDeleteOpen(false);
          setCatDeleteTarget(null);
        }}
        itemLabel={catDeleteLabel}
        onConfirm={confirmDeleteCategory}
        isLoading={deleteCategoryMutation.isPending}
      />
    </section>
  );
};
