import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Manager } from '../types/manager.types';
import { useCreateManager, useUpdateManager } from '../hooks/useManagers';
import { tr } from '@/i18n';

const managerSchema = z
  .object({
    fullName: z.string().min(3, tr('الاسم الكامل يجب أن لا يقل عن 3 أحرف')),
    username: z
      .string()
      .min(3, tr('اسم المستخدم يجب أن لا يقل عن 3 أحرف'))
      .regex(/^[a-zA-Z0-9._]+$/, tr('اسم المستخدم يجب أن يحتوي على حروف إنجليزية وأرقام فقط')),
    email: z.string().email(tr('البريد الإلكتروني غير صالح')),
    phone: z.string().min(8, tr('رقم الهاتف غير صالح')),
    password: z.string().optional(),
    confirmPassword: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.password && data.password.length > 0) {
        return data.password === data.confirmPassword;
      }
      return true;
    },
    {
      message: tr('كلمات المرور غير متطابقة'),
      path: ['confirmPassword'],
    }
  );

type ManagerFormValues = z.infer<typeof managerSchema>;

export interface ManagerFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  managerToEdit?: Manager | null;
}

export const ManagerFormModal: React.FC<ManagerFormModalProps> = ({
  isOpen,
  onClose,
  managerToEdit,
}) => {
  const isEdit = Boolean(managerToEdit);
  const createMutation = useCreateManager();
  const updateMutation = useUpdateManager();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ManagerFormValues>({
    resolver: zodResolver(managerSchema),
    defaultValues: {
      fullName: '',
      username: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    },
  });

  useEffect(() => {
    if (managerToEdit) {
      // Strip country code if present for cleaner input
      const phoneDigits = managerToEdit.phone.replace('+966', '').trim();
      reset({
        fullName: managerToEdit.fullName,
        username: managerToEdit.username,
        email: managerToEdit.email,
        phone: phoneDigits,
        password: '',
        confirmPassword: '',
      });
    } else {
      reset({
        fullName: '',
        username: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
      });
    }
  }, [managerToEdit, reset, isOpen]);

  const onSubmit = async (values: ManagerFormValues) => {
    const formattedPhone = values.phone.startsWith('+') ? values.phone : `+966 ${values.phone}`;

    if (isEdit && managerToEdit) {
      await updateMutation.mutateAsync({
        id: managerToEdit.id,
        fullName: values.fullName,
        username: values.username,
        email: values.email,
        phone: formattedPhone,
      });
    } else {
      await createMutation.mutateAsync({
        fullName: values.fullName,
        username: values.username,
        email: values.email,
        phone: formattedPhone,
        password: values.password,
      });
    }
    onClose();
  };

  const isLoading = createMutation.isPending || updateMutation.isPending || isSubmitting;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? tr('تعديل بينات المدير') : tr('إضافة مدير جديد')}
      size="md"
      footer={
        <div className="flex items-center justify-between w-full">
          <Button
            type="submit"
            form="manager-form"
            variant="primary"
            isLoading={isLoading}
          >
            {isEdit ? tr('حفظ') : tr('إضافة')}
          </Button>
          <Button variant="ghost" onClick={onClose} disabled={isLoading}>
            {tr('إلغاء')}
          </Button>
        </div>
      }
    >
      <form id="manager-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Row 1: Full name and username */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label={tr('الاسم الكامل')}
            placeholder={tr('مثال: أحمد محمد الشريف')}
            requiredIndicator
            error={errors.fullName?.message}
            {...register('fullName')}
          />
          <Input
            label={tr('اسم المستخدم')}
            placeholder={tr('مثال: ahmed.admin')}
            requiredIndicator
            error={errors.username?.message}
            dir="ltr"
            {...register('username')}
          />
        </div>

        {/* Row 2: Email */}
        <Input
          label={tr('البريد الإلكتروني')}
          type="email"
          placeholder="example@domain.com"
          requiredIndicator
          error={errors.email?.message}
          dir="ltr"
          {...register('email')}
        />

        {/* Row 3: Phone with country code selector */}
        <div className="text-right">
          <label className="block text-xs font-semibold text-slate-700 dark:text-dark-text mb-1.5">
            {tr('رقم الهاتف')} <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center gap-2" dir="ltr">
            <div className="px-3 py-2 bg-slate-100 dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-lg text-xs font-semibold text-slate-600 dark:text-dark-muted select-none">
              +966
            </div>
            <div className="flex-1">
              <input
                type="tel"
                placeholder="5xxxxxxxx"
                className="w-full px-3.5 py-2 text-sm bg-white dark:bg-dark-surface border border-slate-200 dark:border-dark-border rounded-lg text-slate-900 dark:text-dark-text placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-600"
                {...register('phone')}
              />
            </div>
          </div>
          {errors.phone && (
            <p className="mt-1 text-xs text-red-500 font-medium">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Row 4: Password & Confirm Password */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label={tr('كلمة المرور')}
            type="password"
            placeholder="••••••••"
            error={errors.password?.message}
            dir="ltr"
            {...register('password')}
          />
          <Input
            label={tr('تأكيد كلمة المرور')}
            type="password"
            placeholder="••••••••"
            error={errors.confirmPassword?.message}
            dir="ltr"
            {...register('confirmPassword')}
          />
        </div>
      </form>
    </Modal>
  );
};

