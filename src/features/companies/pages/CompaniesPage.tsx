import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, ChevronDown, ChevronRight, ChevronLeft } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { ErrorState } from '@/components/feedback/ErrorState';
import { tr } from '@/i18n';
import { CompanyFilterTabs } from '../components/CompanyFilterTabs';
import { CompanyTable } from '../components/CompanyTable';
import { CompanyEditModal } from '../components/CompanyEditModal';
import { useCompanies } from '../hooks/useCompanies';
import {
  CompanyCategory,
  CompanyItem,
  EMPTY_TAB_COUNTS,
  TAB_TO_CATEGORY,
} from '../types/company.types';

type PlanFilter = '' | 'free' | 'paid';
type StatusFilter = '' | 'active' | 'un_active' | 'pending' | 'no_subscription';
type SourceFilter = '' | 'web' | 'salla' | 'zid';
type PeriodPreset = '' | 'week' | 'month' | '3months' | 'year' | 'custom';

const formatDateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Same presets as the live dashboard (verified: month = last 29 days). */
const presetRange = (preset: PeriodPreset): { startDate?: string; endDate?: string } => {
  const today = new Date();
  today.setHours(23, 59, 59, 999);
  if (preset === 'week') {
    const start = new Date(today);
    start.setDate(start.getDate() - 6);
    return { startDate: formatDateKey(start), endDate: formatDateKey(today) };
  }
  if (preset === 'month') {
    const start = new Date(today);
    start.setDate(start.getDate() - 29);
    return { startDate: formatDateKey(start), endDate: formatDateKey(today) };
  }
  if (preset === '3months') {
    const start = new Date(today);
    start.setDate(start.getDate() - 89);
    return { startDate: formatDateKey(start), endDate: formatDateKey(today) };
  }
  if (preset === 'year') {
    const start = new Date(today);
    start.setFullYear(start.getFullYear() - 1);
    start.setDate(start.getDate() + 1);
    return { startDate: formatDateKey(start), endDate: formatDateKey(today) };
  }
  return {};
};

const isDateKey = (v: string | null): v is string => Boolean(v && /^\d{4}-\d{2}-\d{2}$/.test(v));

const selectClass =
  'appearance-none pr-3.5 pl-8 py-2 text-xs bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-xl text-slate-700 dark:text-dark-text focus:outline-none cursor-pointer';

export const CompaniesPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Initial state resolved once from the URL using the same keys as the live app.
  const initial = useMemo(() => {
    const urlStatus = searchParams.get('status') ?? '';
    const tab = searchParams.get('tab') ?? '';
    const category: CompanyCategory =
      urlStatus === 'about_to_expire' ? 'expiring' : TAB_TO_CATEGORY[tab] ?? 'all';
    const statusMap: Record<string, StatusFilter> = { active: 'active', un_active: 'un_active', pending: 'pending', no_subscription: 'no_subscription' };
    const planParam = searchParams.get('plan') ?? '';
    const sourceParam = searchParams.get('source') ?? '';
    const start = searchParams.get('start_date');
    const end = searchParams.get('end_date');
    const validRange = isDateKey(start) && isDateKey(end) && start <= end;
    return {
      category,
      status: (urlStatus !== 'about_to_expire' ? statusMap[urlStatus] : undefined) ?? '',
      plan: (['free', 'paid'].includes(planParam) ? planParam : '') as PlanFilter,
      source: (['web', 'salla', 'zid'].includes(sourceParam) ? sourceParam : '') as SourceFilter,
      search: searchParams.get('q') ?? searchParams.get('search') ?? '',
      startDate: validRange ? start : '',
      endDate: validRange ? end : '',
      preset: (validRange ? 'custom' : '') as PeriodPreset,
      page: Math.max(1, Number(searchParams.get('page')) || 1),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [activeCategory, setActiveCategory] = useState<CompanyCategory>(initial.category);
  const [plan, setPlan] = useState<PlanFilter>(initial.plan);
  const [status, setStatus] = useState<StatusFilter>(initial.status);
  const [source, setSource] = useState<SourceFilter>(initial.source);
  const [period, setPeriod] = useState<PeriodPreset>(initial.preset);
  const [customStart, setCustomStart] = useState(initial.startDate);
  const [customEnd, setCustomEnd] = useState(initial.endDate);
  const [search, setSearch] = useState(initial.search);
  const [debouncedSearch, setDebouncedSearch] = useState(initial.search);
  const [page, setPage] = useState(initial.page);
  const [sortBy, setSortBy] = useState<string | undefined>(undefined);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [companyToEdit, setCompanyToEdit] = useState<CompanyItem | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const range = useMemo(() => {
    if (period === 'custom') {
      return isDateKey(customStart) && isDateKey(customEnd) && customStart <= customEnd
        ? { startDate: customStart, endDate: customEnd }
        : {};
    }
    return presetRange(period);
  }, [period, customStart, customEnd]);

  // Debounce search; also reset to page 1.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  // "/" focuses the search box, matching the live page.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return;
      e.preventDefault();
      searchRef.current?.focus();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // Keep the URL query in sync with the current filters (replace, like the live app).
  useEffect(() => {
    const next: Record<string, string> = {};
    const tab = activeCategory === 'all' ? '' : activeCategory === 'expiring' ? 'about_to_expire' : activeCategory;
    if (tab) next.tab = tab;
    if (plan) next.plan = plan;
    if (status) next.status = status;
    if (source) next.source = source;
    if (debouncedSearch) next.q = debouncedSearch;
    if (range.startDate && range.endDate) {
      next.start_date = range.startDate;
      next.end_date = range.endDate;
    }
    if (page > 1) next.page = String(page);
    setSearchParams(next, { replace: true });
  }, [activeCategory, plan, status, source, debouncedSearch, range, page, setSearchParams]);

  const { data, isPending, isFetching, isError, refetch } = useCompanies({
    category: activeCategory,
    plan: plan || undefined,
    status: status || undefined,
    source: source || undefined,
    startDate: range.startDate,
    endDate: range.endDate,
    search: debouncedSearch,
    page,
    sortBy,
    sortOrder,
  });

  const counts = data?.counts ?? EMPTY_TAB_COUNTS;
  const companies = data?.data ?? [];
  const meta = data?.meta;
  const total = meta?.total ?? 0;
  const limit = meta?.limit ?? 0;
  const totalPages = Math.max(1, meta?.totalPages ?? 1);
  const currentPage = Math.min(Math.max(1, meta?.page ?? page), totalPages);
  const rangeStart = total === 0 ? 0 : limit > 0 ? (currentPage - 1) * limit + 1 : 1;
  const rangeEnd = total === 0 ? 0 : limit > 0 ? Math.min(currentPage * limit, total) : total;

  const pageItems = useMemo<(number | '...')[]>(() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const set = new Set<number>([1, 2, 3, 4, totalPages, currentPage - 1, currentPage, currentPage + 1]);
    const pages = Array.from(set)
      .filter((p) => p >= 1 && p <= totalPages)
      .sort((a, b) => a - b);
    const out: (number | '...')[] = [];
    pages.forEach((p, i) => {
      if (i > 0 && p - (pages[i - 1] as number) > 1) out.push('...');
      out.push(p);
    });
    return out;
  }, [totalPages, currentPage]);

  const handleSort = (key: string) => {
    if (sortBy === key) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(key);
      setSortOrder('asc');
    }
    setPage(1);
  };

  const resetPage = () => setPage(1);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-dark-text tracking-tight">{tr('الشركات')}</h2>
        <p className="text-xs text-slate-500 dark:text-dark-muted mt-0.5">
          {tr('عرض وإدارة الشركات المسجلة في النظام')}
        </p>
      </div>

      <Card className="p-6 space-y-6">
        <CompanyFilterTabs
          activeCategory={activeCategory}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            resetPage();
          }}
          counts={counts}
        />

        {/* Toolbar: search first, then plan / status / source / period (live order). */}
        <div className="flex flex-col xl:flex-row items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-2 w-full xl:w-auto overflow-x-auto pb-1">
            <div className="relative w-full sm:w-64 shrink-0">
              <input
                ref={searchRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={tr('بحث بالرابط، اسم المستخدم، الهاتف...')}
                className="w-full pr-9 pl-3.5 py-2 text-xs bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-xl text-slate-800 dark:text-dark-text placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-600 transition-colors"
              />
              <div className="absolute right-3 top-2.5 text-slate-400 pointer-events-none">
                <Search className="w-4 h-4" />
              </div>
            </div>

            <div className="relative shrink-0">
              <select
                value={plan}
                onChange={(e) => {
                  setPlan(e.target.value as PlanFilter);
                  resetPage();
                }}
                className={selectClass}
              >
                <option value="">{tr('كل الباقات')}</option>
                <option value="paid">{tr('مدفوعة')}</option>
                <option value="free">{tr('مجانية')}</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
            </div>

            <div className="relative shrink-0">
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value as StatusFilter);
                  resetPage();
                }}
                className={selectClass}
              >
                <option value="">{tr('كل الحالات')}</option>
                <option value="active">{tr('نشط')}</option>
                <option value="un_active">{tr('غير مفعل')}</option>
                <option value="pending">{tr('قيد الانتظار')}</option>
                <option value="no_subscription">{tr('بدون اشتراك')}</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
            </div>

            <div className="relative shrink-0">
              <select
                value={source}
                onChange={(e) => {
                  setSource(e.target.value as SourceFilter);
                  resetPage();
                }}
                className={selectClass}
              >
                <option value="">{tr('كل المصادر')}</option>
                <option value="web">{tr('الموقع')}</option>
                <option value="salla">{tr('سلة')}</option>
                <option value="zid">{tr('زد')}</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
            </div>

            <div className="relative shrink-0">
              <select
                value={period}
                onChange={(e) => {
                  setPeriod(e.target.value as PeriodPreset);
                  resetPage();
                }}
                className={selectClass}
              >
                <option value="">{tr('كل الفترات')}</option>
                <option value="week">{tr('آخر أسبوع')}</option>
                <option value="month">{tr('آخر شهر')}</option>
                <option value="3months">{tr('3 شهور')}</option>
                <option value="year">{tr('سنة')}</option>
                <option value="custom">{tr('تاريخ محدد (من - إلى)')}</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5 pointer-events-none" />
            </div>

            {period === 'custom' && (
              <div className="flex items-center gap-1.5 shrink-0" dir="ltr">
                <input
                  type="date"
                  value={customStart}
                  onChange={(e) => {
                    setCustomStart(e.target.value);
                    resetPage();
                  }}
                  className="px-2 py-2 text-xs bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-xl text-slate-700 dark:text-dark-text focus:outline-none"
                  aria-label={tr('من تاريخ')}
                />
                <span className="text-slate-400 text-xs">-</span>
                <input
                  type="date"
                  value={customEnd}
                  onChange={(e) => {
                    setCustomEnd(e.target.value);
                    resetPage();
                  }}
                  className="px-2 py-2 text-xs bg-slate-50 dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-xl text-slate-700 dark:text-dark-text focus:outline-none"
                  aria-label={tr('إلى تاريخ')}
                />
              </div>
            )}
          </div>

          <span className="text-xs font-semibold text-slate-400 dark:text-dark-muted shrink-0 select-none font-sans">
            {total} {tr('شركة')}
          </span>
        </div>

        {isError ? (
          <ErrorState
            title={tr('فشل تحميل الشركات')}
            message={tr('تعذر جلب قائمة الشركات من الخادم، يرجى إعادة المحاولة.')}
            onRetry={() => {
              refetch();
            }}
          />
        ) : (
          <CompanyTable
            companies={companies}
            isLoading={isPending}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={handleSort}
            onOpen={(c) => navigate(`/companies/${c.id}`)}
            onEdit={(c) => setCompanyToEdit(c)}
          />
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-dark-border text-xs text-slate-500 dark:text-dark-muted select-none">
          <span className="font-sans">
            {total > 0
              ? `${tr('عرض')} ${rangeStart}-${rangeEnd} ${tr('من إجمالي')} ${total}`
              : tr('لا توجد نتائج')}
          </span>
          <div className="flex items-center gap-1 font-sans">
            <button
              type="button"
              disabled={currentPage <= 1 || isFetching}
              onClick={() => setPage(Math.max(currentPage - 1, 1))}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-dark-border hover:bg-slate-50 disabled:opacity-40"
              aria-label={tr('الصفحة السابقة')}
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            {pageItems.map((item, idx) =>
              item === '...' ? (
                <span key={`gap-${idx}`} className="px-1 text-slate-400">
                  …
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  disabled={isFetching}
                  onClick={() => setPage(item)}
                  className={`w-7 h-7 rounded-lg font-bold flex items-center justify-center ${
                    currentPage === item
                      ? 'bg-brand-600 text-white'
                      : 'hover:bg-slate-100 dark:hover:bg-dark-card'
                  }`}
                >
                  {item}
                </button>
              )
            )}
            <button
              type="button"
              disabled={currentPage >= totalPages || isFetching}
              onClick={() => setPage(Math.min(currentPage + 1, totalPages))}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-dark-border hover:bg-slate-50 disabled:opacity-40"
              aria-label={tr('الصفحة التالية')}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </Card>

      <CompanyEditModal
        isOpen={Boolean(companyToEdit)}
        onClose={() => setCompanyToEdit(null)}
        company={companyToEdit}
      />
    </div>
  );
};
