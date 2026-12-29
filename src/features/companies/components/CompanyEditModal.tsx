import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { tr } from '@/i18n';
import { CompanyItem } from '../types/company.types';
import { useTenantStatuses, useUpdateCompany } from '../hooks/useCompanies';

const companyEditSchema = z.object({
  username: z.string().min(2, tr('اسم المستخدم مطلوب')),
  phone: z.string().min(8, tr('رقم الهاتف غير صالح')),
  email: z.string().email(tr('البريد الإلكتروني غير صالح')),
  status: z.string().min(1, tr('حالة الحساب مطلوبة')),
});

type CompanyEditValues = z.infer<typeof companyEditSchema>;

export interface CompanyEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  company: CompanyItem | null;
}

export const CompanyEditModal: React.FC<CompanyEditModalProps> = ({ isOpen, onClose, company }) => {
  const updateMutation = useUpdateCompany();
  const { data: statuses = [] } = useTenantStatuses();

  const [pendingValues, setPendingValues] = useState<CompanyEditValues | null>(null);
  const [password, setPassword] = useState('');
  const [confirmError, setConfirmError] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CompanyEditValues>({
    resolver: zodResolver(companyEditSchema),
    defaultValues: { username: '', phone: '', email: '', status: '' },
  });

  useEffect(() => {
    if (company) {
      reset({
        username: company.username,
        phone: company.phone,
        email: company.email,
        status: company.accountStatusKey,
      });
    }
  }, [company, reset, isOpen]);

  const closeAll = () => {
    setPendingValues(null);
    setPassword('');
    setConfirmError('');
    setIsConfirming(false);
    onClose();
  };

  const onSubmit = (values: CompanyEditValues) => {
    setPendingValues(values);
    setPassword('');
    setConfirmError('');
    setIsConfirming(true);
  };

  // Live flow: password confirmation issues a fresh token, then PATCH /tenancy/tenants/{id}.
  const confirmAndSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !pendingValues || !password) return;
    try {
      await updateMutation.mutateAsync({
        dto: {
          id: company.id,
          username: pendingValues.username,
          phone: pendingValues.phone,
          email: pendingValues.email,
          status: pendingValues.status,
        },
        password,
      });
      closeAll();
    } catch (err) {
      setConfirmError((err as Error)?.message || tr('كلمة المرور غير صحيحة'));
    }
  };

  const isLoading = updateMutation.isPending || isSubmitting;

  return (
    <>
      <Modal
        isOpen={isOpen && !isConfirming}
        onClose={closeAll}
        title={tr('تعديل بيانات الشركة')}
        size="sm"
        footer={
          <div className="flex items-center justify-between w-full">
            <Button type="submit" form="company-edit-form" variant="primary" isLoading={isLoading}>
              {tr('حفظ')}
            </Button>
            <Button variant="ghost" onClick={closeAll} disabled={isLoading}>
              {tr('إلغاء')}
            </Button>
          </div>
        }
      >
        <p className="text-xs text-slate-500 dark:text-dark-muted">
          {tr('تحديث البيانات الأساسية وحالة حساب الشركة')}
        </p>
        <form id="company-edit-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label={tr('اسم المستخدم')}
            placeholder="mohamed"
            requiredIndicator
            error={errors.username?.message}
            {...register('username')}
          />

          <Input
            label={tr('رقم الهاتف')}
            placeholder="+9665..."
            requiredIndicator
            error={errors.phone?.message}
            dir="ltr"
            {...register('phone')}
          />

          <Input
            label={tr('البريد الإلكتروني')}
            type="email"
            placeholder="mohamed@email.com"
            requiredIndicator
            error={errors.email?.message}
            dir="ltr"
            {...register('email')}
          />

          <div className="w-full text-right">
            <label className="block text-xs font-semibold text-slate-700 dark:text-dark-text mb-1.5">
              {tr('حالة الحساب')}
            </label>
            <select
              className="w-full px-3.5 py-2 text-sm bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border rounded-lg text-slate-900 dark:text-dark-text focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-600"
              {...register('status')}
            >
              <option value="">{tr('اختر الحالة')}</option>
              {statuses.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
            {errors.status?.message && (
              <p className="mt-1 text-xs text-red-500 font-medium">{errors.status.message}</p>
            )}
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isOpen && isConfirming}
        onClose={() => setIsConfirming(false)}
        title={tr('تأكيد كلمة المرور')}
        size="sm"
        footer={
          <div className="flex items-center justify-between w-full">
            <Button
              type="submit"
              form="company-confirm-password-form"
              variant="primary"
              isLoading={updateMutation.isPending}
            >
              {tr('تأكيد')}
            </Button>
            <Button variant="ghost" onClick={() => setIsConfirming(false)} disabled={updateMutation.isPending}>
              {tr('إلغاء')}
            </Button>
          </div>
        }
      >
        <form id="company-confirm-password-form" onSubmit={confirmAndSave} className="space-y-4">
          <p className="text-xs text-slate-500 dark:text-dark-muted">
            {tr('يرجى إدخال كلمة المرور لتأكيد حفظ التعديلات')}
          </p>
          <Input
            label={tr('كلمة المرور')}
            type="password"
            placeholder="••••••••"
            dir="ltr"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setConfirmError('');
            }}
            error={confirmError}
            autoFocus
          />
        </form>
      </Modal>
    </>
  );
};
