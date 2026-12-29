import React, { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { RefreshCw } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Coupon, CreateCouponDto, UpdateCouponDto } from '../types/coupon.types';
import { useApplicableModels } from '../hooks/useCoupons';
import { tr } from '@/i18n';

const PERIOD_OPTIONS = [
  { value: '1_month', label: tr('شهر') },
  { value: '3_months', label: tr('3 أشهر') },
  { value: '6_months', label: tr('6 أشهر') },
  { value: '1_year', label: tr('سنة') },
] as const;

const couponSchema = z
  .object({
    code: z
      .string()
      .min(1, tr('هذا الحقل مطلوب'))
      .regex(/^[A-Za-z0-9_-]+$/, tr('قد يحتوي الحقل على أحرف أبجدية وأرقام فقط')),
    titleAr: z.string().min(1, tr('هذا الحقل مطلوب')),
    titleEn: z.string().min(1, tr('هذا الحقل مطلوب')),
    discountType: z.enum(['نسبة مئوية', 'مبلغ ثابت']),
    discountValue: z.string().min(1, tr('هذا الحقل مطلوب')),
    maxUsers: z.coerce.number().min(1, tr('هذا الحقل مطلوب')),
    applicableTo: z.string().min(1, tr('هذا الحقل مطلوب')),
    startDate: z.string().min(1, tr('هذا الحقل مطلوب')),
    endDate: z.string().min(1, tr('هذا الحقل مطلوب')),
    period: z.enum(['1_month', '3_months', '6_months', '1_year']),
    status: z.enum(['نشط', 'غير نشط']),
  })
  .refine((data) => Number(data.discountValue) >= 0, {
    message: tr('قيمة الخصم لا يمكن أن تكون سالبة'),
    path: ['discountValue'],
  })
  .refine((data) => data.discountType !== 'نسبة مئوية' || Number(data.discountValue) <= 100, {
    message: tr('النسبة المئوية يجب ألا تتجاوز 100%'),
    path: ['discountValue'],
  })
  .refine((data) => !data.startDate || !data.endDate || new Date(data.endDate) >= new Date(data.startDate), {
    message: tr('تاريخ النهاية يجب ألا يكون قبل تاريخ البداية'),
    path: ['endDate'],
  });

type CouponFormData = z.infer<typeof couponSchema>;

interface CouponFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  couponToEdit?: Coupon | null;
  onSubmit: (dto: CreateCouponDto | UpdateCouponDto) => Promise<void>;
  isLoading?: boolean;
}

const toDateInput = (value?: string) => (value ? value.slice(0, 10) : '');

const addPeriod = (startDate: string, period: CouponFormData['period']): string => {
  const start = new Date(`${startDate}T00:00:00`);
  if (Number.isNaN(start.getTime())) return '';
  if (period === '3_months') start.setMonth(start.getMonth() + 3);
  else if (period === '6_months') start.setMonth(start.getMonth() + 6);
  else if (period === '1_year') start.setFullYear(start.getFullYear() + 1);
  else start.setMonth(start.getMonth() + 1);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${start.getFullYear()}-${pad(start.getMonth() + 1)}-${pad(start.getDate())}`;
};

const randomCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return Array.from({ length: 8 }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
};

export const CouponFormModal: React.FC<CouponFormModalProps> = ({
  isOpen,
  onClose,
  couponToEdit,
  onSubmit,
  isLoading = false,
}) => {
  const isEditing = Boolean(couponToEdit);
  const { data: modelsData } = useApplicableModels();

  const applicableOptions = useMemo(
    () => (modelsData?.data ?? []).map((model) => ({ value: model.value, label: model.label })),
    [modelsData]
  );

  const defaultPeriod: CouponFormData['period'] = '1_month';

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CouponFormData>({
    resolver: zodResolver(couponSchema),
    defaultValues: {
      code: '',
      titleAr: '',
      titleEn: '',
      discountType: 'نسبة مئوية',
      discountValue: '',
      maxUsers: 100,
      applicableTo: '',
      startDate: toDateInput(new Date().toISOString()),
      endDate: toDateInput(new Date(Date.now() + 30 * 86_400_000).toISOString()),
      period: defaultPeriod,
      status: 'نشط',
    },
  });

  useEffect(() => {
    if (couponToEdit) {
      reset({
        code: couponToEdit.code,
        titleAr: couponToEdit.titleAr,
        titleEn: couponToEdit.titleEn,
        discountType: couponToEdit.discountType,
        discountValue: String(couponToEdit.discountRaw ?? ''),
        maxUsers: couponToEdit.maxUsers,
        applicableTo: couponToEdit.applicableTo,
        startDate: toDateInput(couponToEdit.startDate),
        endDate: toDateInput(couponToEdit.endDate),
        period: (couponToEdit.period as CouponFormData['period']) || defaultPeriod,
        status: couponToEdit.status === 'غير نشط' ? 'غير نشط' : 'نشط',
      });
    } else {
      reset({
        code: '',
        titleAr: '',
        titleEn: '',
        discountType: 'نسبة مئوية',
        discountValue: '',
        maxUsers: 100,
        applicableTo: applicableOptions[0]?.value ?? '',
        startDate: toDateInput(new Date().toISOString()),
        endDate: toDateInput(new Date(Date.now() + 30 * 86_400_000).toISOString()),
        period: defaultPeriod,
        status: 'نشط',
      });
    }
  }, [couponToEdit, reset, isOpen, applicableOptions]);

  // Default the apply-to scope to the first available model once models load.
  const currentApplyTo = watch('applicableTo');
  useEffect(() => {
    if (!currentApplyTo && applicableOptions[0]) {
      setValue('applicableTo', applicableOptions[0].value);
    }
  }, [applicableOptions, currentApplyTo, setValue]);

  // Recompute the end date from start date + period (matches live watchers).
  const startDate = watch('startDate');
  const period = watch('period');
  useEffect(() => {
    if (!startDate) return;
    const next = addPeriod(startDate, period);
    if (next) setValue('endDate', next);
  }, [startDate, period, setValue]);

  const onFormSubmit = async (data: CouponFormData) => {
    await onSubmit(data as CreateCouponDto);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? tr('تعديل كود خصم') : tr('إضافة كود خصم جديد')}
      size="md"
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        {/* كود الخصم */}
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Input
              label={tr('كود الخصم')}
              placeholder={tr('مثال: SUMMER25')}
              dir="ltr"
              {...register('code')}
              error={errors.code?.message}
            />
          </div>
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => setValue('code', randomCode(), { shouldValidate: true })}
            leftIcon={<RefreshCw className="w-4 h-4" />}
          >
            {tr('توليد')}
          </Button>
        </div>

        {/* العناوين: عربي وإنجليزي */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={tr('العنوان (عربي)')}
            placeholder={tr('ادخل العنوان')}
            {...register('titleAr')}
            error={errors.titleAr?.message}
          />
          <Input
            label={tr('العنوان (إنجليزي)')}
            placeholder={tr('ادخل العنوان')}
            dir="ltr"
            {...register('titleEn')}
            error={errors.titleEn?.message}
          />
        </div>

        {/* نوع الخصم وقيمة الخصم */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label={tr('نوع الخصم')}
            {...register('discountType')}
            error={errors.discountType?.message}
            options={[
              { value: 'نسبة مئوية', label: tr('نسبة مئوية (%)') },
              { value: 'مبلغ ثابت', label: tr('مبلغ ثابت (ر.س)') },
            ]}
          />
          <Input
            label={tr('قيمة الخصم')}
            type="number"
            placeholder="0-100"
            dir="ltr"
            {...register('discountValue')}
            error={errors.discountValue?.message}
          />
        </div>

        {/* عدد المستخدمين المسموح وتطبيق الخصم على */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={tr('عدد المستخدمين المسموح')}
            type="number"
            placeholder={tr('ادخل عدد المستخدمين')}
            dir="ltr"
            {...register('maxUsers')}
            error={errors.maxUsers?.message}
          />
          <Select
            label={tr('تطبيق الخصم على')}
            {...register('applicableTo')}
            error={errors.applicableTo?.message}
            options={
              applicableOptions.length > 0
                ? applicableOptions
                : [{ value: '', label: tr('جارٍ التحميل...') }]
            }
          />
        </div>

        {/* تاريخ البداية وتاريخ النهاية */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={tr('تاريخ البداية')}
            type="date"
            {...register('startDate')}
            error={errors.startDate?.message}
          />
          <Input
            label={tr('تاريخ النهاية')}
            type="date"
            {...register('endDate')}
            error={errors.endDate?.message}
          />
        </div>

        {/* المدة الزمنية والحالة */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label={tr('المدة الزمنية')}
            {...register('period')}
            error={errors.period?.message}
            options={PERIOD_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
          />
          <Select
            label={tr('الحالة')}
            {...register('status')}
            error={errors.status?.message}
            options={[
              { value: 'نشط', label: tr('نشط') },
              { value: 'غير نشط', label: tr('غير نشط') },
            ]}
          />
        </div>

        {/* Footer buttons */}
        <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
          <Button type="submit" variant="primary" isLoading={isLoading}>
            {tr('حفظ الكود')}
          </Button>
          <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
            {tr('إلغاء')}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
