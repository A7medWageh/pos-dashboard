import React, { useState, useEffect } from 'react';
import { Edit3, Plus, Trash2 } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Toggle } from '@/components/ui/Toggle';
import { Skeleton } from '@/components/feedback/Skeleton';
import { ErrorState } from '@/components/feedback/ErrorState';
import { useToast } from '@/components/feedback/Toast';
import { tr } from '@/i18n';
import {
  useWebsiteGeneral,
  useUpdatePackages,
  useUpdateGtm,
  useUpdateSnapPixel,
  useAddMetaItem,
  useDeleteMetaItem,
} from '../hooks/useWebsiteGeneral';
import { MetaItemModal } from '../components/MetaItemModal';
import { CreateMetaItemDto } from '../types/general.types';
import '../general.css';

export const WebsiteGeneralPage: React.FC = () => {
  const { success, error } = useToast();
  const { data, isLoading, isError, refetch } = useWebsiteGeneral();

  const updatePackagesMutation = useUpdatePackages();
  const updateGtmMutation = useUpdateGtm();
  const updateSnapPixelMutation = useUpdateSnapPixel();
  const addMetaMutation = useAddMetaItem();
  const deleteMetaMutation = useDeleteMetaItem();

  // Edit toggles per card
  const [isEditingPackages, setIsEditingPackages] = useState(false);
  const [isEditingGtm, setIsEditingGtm] = useState(false);
  const [isEditingSnap, setIsEditingSnap] = useState(false);
  const [isMetaModalOpen, setIsMetaModalOpen] = useState(false);

  // Form states
  const [monthlyPlansEnabled, setMonthlyPlansEnabled] = useState(true);
  const [freeTrialEnabled, setFreeTrialEnabled] = useState(false);
  const [freeTrialDays, setFreeTrialDays] = useState(14);
  const [gtmId, setGtmId] = useState('');
  const [snapEventName, setSnapEventName] = useState('');
  const [snapEventId, setSnapEventId] = useState('');

  useEffect(() => {
    if (data) {
      setMonthlyPlansEnabled(data.packages.monthlyPlansEnabled);
      setFreeTrialEnabled(data.packages.freeTrialEnabled);
      setFreeTrialDays(data.packages.freeTrialDays);
      setGtmId(data.googleTagManager.gtmId);
      setSnapEventName(data.snapPixel.eventName);
      setSnapEventId(data.snapPixel.eventId);
    }
  }, [data]);

  const handleSavePackages = async () => {
    try {
      await updatePackagesMutation.mutateAsync({
        monthlyPlansEnabled,
        freeTrialEnabled,
        freeTrialDays,
      });
      setIsEditingPackages(false);
      success(tr('تم تحديث خطط الباقات بنجاح'));
    } catch {
      error(tr('فشل تحديث خطط الباقات'));
    }
  };

  const handleSaveGtm = async () => {
    try {
      await updateGtmMutation.mutateAsync({ gtmId });
      setIsEditingGtm(false);
      success(tr('تم تحديث Google Tag Manager بنجاح'));
    } catch {
      error(tr('فشل التحديث'));
    }
  };

  const handleSaveSnap = async () => {
    try {
      await updateSnapPixelMutation.mutateAsync({
        eventName: snapEventName,
        eventId: snapEventId,
      });
      setIsEditingSnap(false);
      success(tr('تم تحديث Snap Pixel بنجاح'));
    } catch {
      error(tr('فشل التحديث'));
    }
  };

  const handleAddMeta = async (dto: CreateMetaItemDto) => {
    try {
      await addMetaMutation.mutateAsync(dto);
      success(tr('تمت إضافة عنصر الميتا بنجاح'));
    } catch {
      error(tr('فشلت إضافة عنصر الميتا'));
    }
  };

  const handleDeleteMeta = async (id: string) => {
    try {
      await deleteMetaMutation.mutateAsync(id);
      success(tr('تم حذف عنصر الميتا'));
    } catch {
      error(tr('فشل الحذف'));
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-12">
        <ErrorState
          title={tr('خطأ في تحميل الإعدادات')}
          message={tr('تعذر جلب الإعدادات العامة للموقع، يرجى المحاولة مرة أخرى.')}
          onRetry={refetch}
        />
      </div>
    );
  }

  return (
    <div className="general-page">
      {/* Header & Breadcrumbs */}
      <div>
        <nav className="text-xs text-slate-400 dark:text-slate-500 mb-1">
          <span>{tr('الرئيسية')}</span>
          <span className="mx-2">‹</span>
          <span>{tr('الموقع الإلكتروني')}</span>
          <span className="mx-2">‹</span>
          <span className="text-slate-700 dark:text-slate-300 font-medium">{tr('الإعدادات العامة')}</span>
        </nav>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{tr('الإعدادات العامة')}</h1>
      </div>

      {/* 2x2 Grid matching live settings page */}
      <div className="general-grid">
        {/* Card 1: خطط الباقات */}
        <Card className="general-card">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setIsEditingPackages(!isEditingPackages)}
              className="text-slate-400 hover:text-brand-primary dark:hover:text-blue-400 transition-colors"
              title={tr('تعديل')}
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <h3 className="font-bold text-brand-primary dark:text-blue-400 text-sm">
              {tr('خطط الباقات')}
            </h3>
          </div>

          {!isEditingPackages ? (
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-700 dark:text-slate-300 font-medium">
                  {monthlyPlansEnabled ? tr('مفعل') : tr('معطل')}
                </span>
                <span className="text-slate-400 dark:text-slate-500">{tr('تفعيل الباقات الشهرية')}</span>
              </div>
              <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-700 dark:text-slate-300 font-medium">
                  {freeTrialEnabled ? tr('مفعل') : tr('معطل')}
                </span>
                <span className="text-slate-400 dark:text-slate-500">{tr('تفعيل النسخة المجانية')}</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-700 dark:text-slate-300 font-medium font-mono">
                  {freeTrialDays}
                </span>
                <span className="text-slate-400 dark:text-slate-500">{tr('عدد أيام النسخة المجانية')}</span>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Toggle checked={monthlyPlansEnabled} onChange={setMonthlyPlansEnabled} />
                <span className="text-xs text-slate-700 dark:text-slate-300">
                  {tr('تفعيل الباقات الشهرية')}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <Toggle checked={freeTrialEnabled} onChange={setFreeTrialEnabled} />
                <span className="text-xs text-slate-700 dark:text-slate-300">
                  {tr('تفعيل النسخة المجانية')}
                </span>
              </div>
              <div className="pt-2 flex justify-start">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={handleSavePackages}
                  isLoading={updatePackagesMutation.isPending}
                >
                  {tr('حفظ')}
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Card 2: Google Tag Manager */}
        <Card className="general-card">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setIsEditingGtm(!isEditingGtm)}
              className="text-slate-400 hover:text-brand-primary dark:hover:text-blue-400 transition-colors"
              title={tr('تعديل')}
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <h3 className="font-bold text-brand-primary dark:text-blue-400 text-sm">
              Google Tag Manager
            </h3>
          </div>

          {!isEditingGtm ? (
            <div className="flex items-center justify-between py-3 text-xs">
              <span className="text-slate-700 dark:text-slate-300 font-medium font-mono">
                {gtmId || 'google tag manager id'}
              </span>
              <span className="text-slate-400 dark:text-slate-500">{tr('الكود الخاص بـ GTM')}</span>
            </div>
          ) : (
            <div className="space-y-4">
              <Input
                label={tr('الكود الخاص بـ GTM')}
                value={gtmId}
                onChange={(e) => setGtmId(e.target.value)}
                placeholder="GTM-XXXXXXX"
                className="font-mono text-left"
                dir="ltr"
              />
              <div className="flex justify-start">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={handleSaveGtm}
                  isLoading={updateGtmMutation.isPending}
                >
                  {tr('حفظ')}
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Card 3: عناصر الميتا */}
        <Card className="general-card">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setIsMetaModalOpen(true)}
              className="text-brand-primary hover:text-brand-secondary text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{tr('إضافة')}</span>
            </button>
            <h3 className="font-bold text-brand-primary dark:text-blue-400 text-sm">{tr('عناصر الميتا')}</h3>
          </div>

          <div className="border border-slate-100 dark:border-slate-800 rounded-lg overflow-hidden">
            <table className="w-full text-right text-xs">
              <thead className="bg-slate-50/70 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="py-2.5 px-4 font-semibold text-center w-12"></th>
                  <th className="py-2.5 px-4 font-semibold">{tr('المحتوى')}</th>
                  <th className="py-2.5 px-4 font-semibold">{tr('الاسم')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {data?.metaItems && data.metaItems.length > 0 ? (
                  data.metaItems.map((meta) => (
                    <tr key={meta.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30">
                      <td className="py-2.5 px-4 text-center">
                        <button
                          onClick={() => handleDeleteMeta(meta.id)}
                          className="text-slate-400 hover:text-red-500"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                      <td className="py-2.5 px-4 text-slate-700 dark:text-slate-300">
                        {meta.contentAr || meta.contentEn}
                      </td>
                      <td className="py-2.5 px-4 font-medium text-slate-900 dark:text-white">
                        {meta.name}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="py-6 text-center text-slate-400 dark:text-slate-500">
                      {tr('لا يوجد بيانات')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Card 4: Snap Pixel Managment */}
        <Card className="general-card">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setIsEditingSnap(!isEditingSnap)}
              className="text-slate-400 hover:text-brand-primary dark:hover:text-blue-400 transition-colors"
              title={tr('تعديل')}
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <h3 className="font-bold text-brand-primary dark:text-blue-400 text-sm">
              Snap Pixel Managment
            </h3>
          </div>

          {!isEditingSnap ? (
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-700 dark:text-slate-300 font-medium">
                  {snapEventName || 'snap pixel name'}
                </span>
                <span className="text-slate-400 dark:text-slate-500">Event Name</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-slate-700 dark:text-slate-300 font-medium font-mono">
                  {snapEventId || 'snap pixel id'}
                </span>
                <span className="text-slate-400 dark:text-slate-500">Event Id</span>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <Input
                label="snap pixel name"
                value={snapEventName}
                onChange={(e) => setSnapEventName(e.target.value)}
                placeholder="Event Name"
              />
              <Input
                label="snap pixel id"
                value={snapEventId}
                onChange={(e) => setSnapEventId(e.target.value)}
                placeholder="Event Id"
              />
              <div className="flex justify-start">
                <Button
                  size="sm"
                  variant="primary"
                  onClick={handleSaveSnap}
                  isLoading={updateSnapPixelMutation.isPending}
                >
                  {tr('حفظ')}
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Meta Item Modal */}
      <MetaItemModal
        isOpen={isMetaModalOpen}
        onClose={() => setIsMetaModalOpen(false)}
        onSubmit={handleAddMeta}
        isLoading={addMetaMutation.isPending}
      />
    </div>
  );
};

