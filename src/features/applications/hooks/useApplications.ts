import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { applicationService } from '../services/applicationService';
import {
  AddonFormData,
  ApplicationFormData,
  ApplicationPackage,
  PackageFormData,
  SubscribersQuery,
} from '../types/application.types';
import { useToast } from '@/components/feedback/Toast';
import { normalizeApiError } from '@/services/api/errorHandler';
import { useI18n } from '@/i18n/useI18n';
import { appT } from '../i18n';

export const applicationKeys = {
  all: ['applications'] as const,
  apps: (search: string, page: number) =>
    [...applicationKeys.all, 'apps', { search, page }] as const,
  addons: (search: string, page: number) =>
    [...applicationKeys.all, 'addons', { search, page }] as const,
  application: (id: string) => [...applicationKeys.all, 'application', id] as const,
  addon: (id: string) => [...applicationKeys.all, 'addon', id] as const,
  subscribers: (targetType: string, targetId: string, query: SubscribersQuery) =>
    [...applicationKeys.all, 'subscribers', targetType, targetId, query] as const,
};

export function useApplications(search: string, page: number, enabled = true) {
  return useQuery({
    queryKey: applicationKeys.apps(search, page),
    queryFn: () => applicationService.getApplications(search, page),
    enabled,
  });
}

export function useAddons(search: string, page: number, enabled = true) {
  return useQuery({
    queryKey: applicationKeys.addons(search, page),
    queryFn: () => applicationService.getAddons(search, page),
    enabled,
  });
}

export function useApplicationDetail(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: applicationKeys.application(id ?? ''),
    queryFn: () => applicationService.getApplication(id as string),
    enabled: enabled && Boolean(id),
    staleTime: 0,
  });
}

export function useAddonDetail(id: string | null, enabled: boolean) {
  return useQuery({
    queryKey: applicationKeys.addon(id ?? ''),
    queryFn: () => applicationService.getAddon(id as string),
    enabled: enabled && Boolean(id),
    staleTime: 0,
  });
}

export function useSubscribers(
  targetType: 'application' | 'addon',
  targetId: string | null,
  query: SubscribersQuery,
  enabled: boolean
) {
  return useQuery({
    queryKey: applicationKeys.subscribers(targetType, targetId ?? '', query),
    queryFn: () => applicationService.getSubscribers(targetType, targetId as string, query),
    enabled: enabled && Boolean(targetId),
  });
}

function useInvalidateLists() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: applicationKeys.all });
}

export function useSaveApplication() {
  const invalidate = useInvalidateLists();
  const { success, error } = useToast();
  const { lang } = useI18n();

  return useMutation({
    mutationFn: async ({ id, form }: { id?: string; form: ApplicationFormData }) => {
      if (id) return applicationService.updateApplication(id, form);
      const created = await applicationService.createApplication(form);
      return { success: true, message: created.message, data: undefined };
    },
    onSuccess: (res) => {
      invalidate();
      success(res.message || appT(lang, 'savedSuccessfully'));
    },
    onError: (err: unknown) => {
      error(normalizeApiError(err).message);
    },
  });
}

export function useUpdateAddon() {
  const invalidate = useInvalidateLists();
  const { success, error } = useToast();
  const { lang } = useI18n();

  return useMutation({
    mutationFn: ({ id, form, logo }: { id: string; form: AddonFormData; logo: File | null }) =>
      applicationService.updateAddon(id, form, logo),
    onSuccess: (res) => {
      invalidate();
      success(res.message || appT(lang, 'savedSuccessfully'));
    },
    onError: (err: unknown) => {
      error(normalizeApiError(err).message);
    },
  });
}

export function useSavePackage() {
  const invalidate = useInvalidateLists();
  const { success, error } = useToast();
  const { lang } = useI18n();

  return useMutation({
    mutationFn: ({
      featureId,
      form,
      packageId,
    }: {
      featureId: string;
      form: PackageFormData;
      packageId?: string;
    }) => applicationService.savePackage(featureId, form, packageId),
    onSuccess: (res) => {
      invalidate();
      success(res.message || appT(lang, 'savedSuccessfully'));
    },
    onError: (err: unknown) => {
      error(normalizeApiError(err).message);
    },
  });
}

export function useDeletePackage() {
  const invalidate = useInvalidateLists();
  const { success, error } = useToast();
  const { lang } = useI18n();

  return useMutation({
    mutationFn: ({ packageId }: { packageId: string }) =>
      applicationService.deletePackage(packageId),
    onSuccess: (res) => {
      invalidate();
      success(res.message || appT(lang, 'deletedSuccessfully'));
    },
    onError: (err: unknown) => {
      error(normalizeApiError(err).message);
    },
  });
}

export function useTogglePackage() {
  const { success, error } = useToast();
  const { lang } = useI18n();

  return useMutation({
    mutationFn: ({ featureId, pkg }: { featureId: string; pkg: ApplicationPackage }) =>
      applicationService.togglePackage(featureId, pkg),
    onSuccess: (res) => {
      success(res.message || appT(lang, 'savedSuccessfully'));
    },
    onError: (err: unknown) => {
      error(normalizeApiError(err).message);
    },
  });
}
