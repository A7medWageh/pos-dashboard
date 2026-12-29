import React, { useMemo, useState } from 'react';
import { Plus, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SkeletonTable } from '@/components/feedback/Skeleton';
import { ErrorState } from '@/components/feedback/ErrorState';
import { EmptyState } from '@/components/feedback/EmptyState';
import { useToast } from '@/components/feedback/Toast';
import {
  useCoupons,
  useBeneficiaryCompanies,
  useApplicableModels,
  useCreateCoupon,
  useUpdateCoupon,
  useDeleteCoupon,
  useFetchCoupon,
} from '../hooks/useCoupons';
import { Coupon, CreateCouponDto, UpdateCouponDto } from '../types/coupon.types';
import { CouponsTable } from '../components/CouponsTable';
import { BeneficiaryCompaniesTable } from '../components/BeneficiaryCompaniesTable';
import { CouponFormModal } from '../components/CouponFormModal';
import { CouponDetailsModal } from '../components/CouponDetailsModal';
import { CouponDeleteModal } from '../components/CouponDeleteModal';
import { tr } from '@/i18n';

interface PageControlsProps {
  page: number;
  totalPages: number;
  disabled?: boolean;
  onChange: (page: number) => void;
}

const PageControls: React.FC<PageControlsProps> = ({ page, totalPages, disabled, onChange }) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between gap-3 px-6 py-4 border-t border-slate-100 dark:border-slate-800">
      <span className="text-xs text-slate-400 dark:text-slate-500 font-sans">
        صفحة {page} من {totalPages}
      </span>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          leftIcon={<ChevronRight className="w-3.5 h-3.5" />}
          disabled={disabled || page <= 1}
          onClick={() => onChange(Math.max(1, page - 1))}
        >
          {tr('السابق')}
        </Button>
        <Button
          variant="outline"
          size="sm"
          rightIcon={<ChevronLeft className="w-3.5 h-3.5" />}
          disabled={disabled || page >= totalPages}
          onClick={() => onChange(Math.min(totalPages, page + 1))}
        >
          {tr('التالي')}
        </Button>
      </div>
    </div>
  );
};

export const CouponsPage: React.FC = () => {
  const { success, error } = useToast();
  const [activeTab, setActiveTab] = useState<'coupons' | 'beneficiaries'>('coupons');
  const [searchQuery, setSearchQuery] = useState('');
  const [couponPage, setCouponPage] = useState(1);
  const [beneficiaryPage, setBeneficiaryPage] = useState(1);

  // Modals state
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [couponToEdit, setCouponToEdit] = useState<Coupon | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState<Coupon | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [couponToDelete, setCouponToDelete] = useState<Coupon | null>(null);

  const trimmedSearch = searchQuery.trim();

  // Queries — coupons support a server-side `search`; beneficiaries are paginated only.
  const {
    data: couponsData,
    isLoading: isCouponsLoading,
    isError: isCouponsError,
    refetch: refetchCoupons,
  } = useCoupons(trimmedSearch || undefined, couponPage);

  const {
    data: beneficiariesData,
    isLoading: isBeneficiariesLoading,
    isError: isBeneficiariesError,
    refetch: refetchBeneficiaries,
  } = useBeneficiaryCompanies(trimmedSearch || undefined, beneficiaryPage);

  const { data: applicableModelsData } = useApplicableModels();
  const fetchCoupon = useFetchCoupon();

  const coupons = couponsData?.data ?? [];
  const beneficiaries = beneficiariesData?.data ?? [];
  const couponTotal = couponsData?.meta?.total ?? coupons.length;
  const beneficiaryTotal = beneficiariesData?.meta?.total ?? beneficiaries.length;

  const applicableLabels = useMemo(() => {
    const labels: Record<string, string> = {};
    (applicableModelsData?.data ?? []).forEach((model) => {
      labels[model.value] = model.label;
    });
    return labels;
  }, [applicableModelsData]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCouponPage(1);
    setBeneficiaryPage(1);
  };

  // Mutations
  const createMutation = useCreateCoupon();
  const updateMutation = useUpdateCoupon();
  const deleteMutation = useDeleteCoupon();

  const handleOpenAdd = () => {
    setCouponToEdit(null);
    setIsAddEditOpen(true);
  };

  const handleOpenEdit = async (coupon: Coupon) => {
    setCouponToEdit(coupon);
    setIsAddEditOpen(true);
    try {
      const full = await fetchCoupon(coupon.id);
      setCouponToEdit(full);
    } catch {
      // Keep the row data if the detail request fails.
    }
  };

  const handleOpenDetails = (coupon: Coupon) => {
    setSelectedCoupon(coupon);
    setIsDetailsOpen(true);
  };

  const handleOpenDelete = (coupon: Coupon) => {
    setCouponToDelete(coupon);
    setIsDeleteOpen(true);
  };

  const handleFormSubmit = async (dto: CreateCouponDto | UpdateCouponDto) => {
    try {
      if (couponToEdit) {
        await updateMutation.mutateAsync({ id: couponToEdit.id, dto });
        success(`تم تحديث كود الخصم "${dto.code || couponToEdit.code}" بنجاح`, tr('تم التعديل بنجاح'));
      } else {
        await createMutation.mutateAsync(dto as CreateCouponDto);
        success(`تم إنشاء كود الخصم "${dto.code}" بنجاح`, tr('تمت الإضافة بنجاح'));
      }
    } catch {
      error(tr('فشلت العملية، يرجى المحاولة مرة أخرى'), tr('حدث خطأ'));
    }
  };

  const handleDeleteConfirm = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      success(tr('تم حذف كود الخصم بنجاح'), tr('تم الحذف بنجاح'));
    } catch {
      error(tr('تعذر حذف الكود، يرجى إعادة المحاولة'), tr('خطأ في الحذف'));
    }
  };

  const isLoading = activeTab === 'coupons' ? isCouponsLoading : isBeneficiariesLoading;
  const isError = activeTab === 'coupons' ? isCouponsError : isBeneficiariesError;
  const currentCount =
    activeTab === 'coupons' ? couponTotal : beneficiaryTotal;

  return (
    <div className="space-y-6">
      {/* Top Header & Breadcrumbs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <nav className="text-xs text-slate-400 dark:text-slate-500 mb-1">
            <span>{tr('الرئيسية')}</span>
            <span className="mx-2">‹</span>
            <span className="text-slate-700 dark:text-slate-300 font-medium">{tr('كوبونات الخصم')}</span>
          </nav>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{tr('كوبونات الخصم')}</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {tr('إدارة أكواد الخصم والشركات المستفيدة')}
          </p>
        </div>

        {activeTab === 'coupons' && (
          <Button
            variant="primary"
            onClick={handleOpenAdd}
            className="shadow-sm shadow-brand-primary/20 inline-flex items-center justify-center gap-2"
            leftIcon={<Plus className="w-4 h-4 shrink-0" />}
          >
            {tr('إضافة كود')}
          </Button>
        )}
      </div>

      {/* Main Card with Tabs & Search */}
      <Card className="p-0 overflow-hidden border-slate-200/80 dark:border-slate-800">
        {/* Tabs Bar */}
        <div className="border-b border-slate-200 dark:border-slate-800 px-6 pt-4 flex gap-8">
          <button
            onClick={() => setActiveTab('coupons')}
            className={`pb-3 text-sm font-semibold transition-all relative ${
              activeTab === 'coupons'
                ? 'text-brand-primary dark:text-blue-400'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <span className="ml-1.5">{couponTotal}</span>
            <span>{tr('أكواد الخصم')}</span>            {activeTab === 'coupons' && (
              <span className="absolute bottom-0 right-0 left-0 h-0.5 bg-brand-primary rounded-t-full" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('beneficiaries')}
            className={`pb-3 text-sm font-semibold transition-all relative ${
              activeTab === 'beneficiaries'
                ? 'text-brand-primary dark:text-blue-400'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <span className="ml-1.5">{beneficiaryTotal}</span>
            <span>{tr('الشركات المستفيدة')}</span>
            {activeTab === 'beneficiaries' && (
              <span className="absolute bottom-0 right-0 left-0 h-0.5 bg-brand-primary rounded-t-full" />
            )}
          </button>
        </div>

        {/* Search Bar & Result Count */}
        <div className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 dark:border-slate-800">
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={
                activeTab === 'coupons'
                  ? tr('بحث بالكود أو العنوان...')
                  : tr('بحث بشركة أو الكود...')
              }
              className="w-full pr-10 pl-4 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-dark-surface text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
          </div>

          <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
            {currentCount} {tr('نتيجة')}
          </span>
        </div>

        {/* Tab Content with Complete UI State Handling */}
        {isLoading ? (
          <div className="p-6">
            <SkeletonTable rows={6} />
          </div>
        ) : isError ? (
          <div className="p-12">
            <ErrorState
              title={tr('فشل تحميل البيانات')}
              message={tr('تعذر جلب بيانات كوبونات الخصم، يرجى المحاولة مرة أخرى.')}
              onRetry={activeTab === 'coupons' ? refetchCoupons : refetchBeneficiaries}
            />
          </div>
        ) : activeTab === 'coupons' ? (
          coupons.length === 0 ? (
            <div className="p-12">
              <EmptyState
                title={tr('لا توجد أكواد خصم')}
                description={
                  searchQuery
                    ? tr('لم يتم العثور على أي كود يطابق بحثك.')
                    : tr('لم تتم إضافة أي كود خصم بعد. ابدأ بإضافة كودك الأول!')
                }
                actionLabel={searchQuery ? undefined : tr('إضافة كود جديد')}
                onAction={searchQuery ? undefined : handleOpenAdd}
              />
            </div>
          ) : (
            <>
              <CouponsTable
                coupons={coupons}
                onView={handleOpenDetails}
                onEdit={handleOpenEdit}
                onDelete={handleOpenDelete}
              />
              <PageControls
                page={couponPage}
                totalPages={couponsData?.meta?.totalPages ?? 1}
                onChange={setCouponPage}
              />
            </>
          )
        ) : beneficiaries.length === 0 ? (
          <div className="p-12">
            <EmptyState
              title={tr('لا توجد شركات مستفيدة')}
              description={
                searchQuery
                  ? tr('لم يتم العثور على أي شركة تطابق بحثك.')
                  : tr('لم تسجل أي شركة استخداماً لكوبونات الخصم حتى الآن.')
              }
            />
          </div>
        ) : (
          <>
            <BeneficiaryCompaniesTable companies={beneficiaries} />
            <PageControls
              page={beneficiaryPage}
              totalPages={beneficiariesData?.meta?.totalPages ?? 1}
              onChange={setBeneficiaryPage}
            />
          </>
        )}
      </Card>

      {/* Modals */}
      <CouponFormModal
        isOpen={isAddEditOpen}
        onClose={() => setIsAddEditOpen(false)}
        couponToEdit={couponToEdit}
        onSubmit={handleFormSubmit}
        isLoading={createMutation.isPending || updateMutation.isPending}
      />

      <CouponDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        coupon={selectedCoupon}
        applicableLabel={
          selectedCoupon ? applicableLabels[selectedCoupon.applicableTo] : undefined
        }
      />

      <CouponDeleteModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        coupon={couponToDelete}
        onConfirm={handleDeleteConfirm}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
};
