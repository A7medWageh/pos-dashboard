import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiGet } from '@/services/api/helpers';
import { API_ENDPOINTS } from '@/services/api/endpoints';
import { companyService } from '../services/companyService';
import {
  CompanyFilters,
  FeatureCatalogItem,
  SubscriptionDetails,
  SubscriptionHistoryRow,
  TenantFeatureRow,
  TenantSettingItem,
  UpdateCompanyDto,
} from '../types/company.types';
import { useToast } from '@/components/feedback/Toast';

export function useCompanies(filters: CompanyFilters) {
  return useQuery({
    queryKey: ['companies', filters],
    queryFn: () => companyService.getCompanies(filters),
    placeholderData: (prev) => prev,
  });
}

export interface TenantStatusOption {
  value: string;
  label: string;
}

/** Account-status dropdown options — GET /tenancy/tenants-status (same source as live edit dialog). */
export function useTenantStatuses() {
  return useQuery<TenantStatusOption[]>({
    queryKey: ['tenants', 'statuses'],
    staleTime: 5 * 60_000,
    queryFn: async () => {
      const body = await apiGet<{ status?: Record<string, string> }>(API_ENDPOINTS.TENANTS.STATUS);
      return Object.entries(body.status ?? {}).map(([value, label]) => ({ value, label: String(label) }));
    },
  });
}

export function useCompanyDetails(id: string) {
  return useQuery({
    queryKey: ['company', id],
    queryFn: () => companyService.getCompanyById(id),
    enabled: !!id,
  });
}

export function useCompanySubscription(id: string) {
  return useQuery<SubscriptionDetails | null>({
    queryKey: ['company', id, 'subscription'],
    queryFn: () => companyService.getSubscription(id),
    enabled: !!id,
  });
}

export function useCompanySubscriptionHistory(id: string) {
  return useQuery<SubscriptionHistoryRow[]>({
    queryKey: ['company', id, 'subscription-history'],
    queryFn: () => companyService.getSubscriptionHistory(id),
    enabled: !!id,
  });
}

export function useTenantFeatures(id: string, tenantOwnerId?: string | number) {
  return useQuery<TenantFeatureRow[]>({
    queryKey: ['company', id, 'features', tenantOwnerId ?? null],
    queryFn: () => companyService.getTenantFeatures(id, tenantOwnerId),
    enabled: !!id,
  });
}

export function useAllFeatures(tenantOwnerId?: string | number) {
  return useQuery<FeatureCatalogItem[]>({
    queryKey: ['features', 'catalog', tenantOwnerId ?? null],
    queryFn: () => companyService.getAllFeatures(tenantOwnerId),
  });
}

export function useCompanySettings(id: string, enabled = true) {
  return useQuery<TenantSettingItem[]>({
    queryKey: ['company', id, 'settings'],
    queryFn: () => companyService.getSettings(id),
    enabled: enabled && !!id,
  });
}

export function useAssignFeatures(id: string) {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: ({ slugs, tenantOwnerId }: { slugs: string[]; tenantOwnerId?: string | number }) =>
      companyService.assignFeatures(id, slugs, tenantOwnerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['company', id, 'features'] });
      success('تم الحفظ بنجاح');
    },
    onError: (err: Error) => {
      error(err.message || 'حدث خطأ أثناء حفظ التطبيقات');
    },
  });
}

export interface UpdateCompanyPayload {
  dto: Omit<UpdateCompanyDto, 'authToken'>;
  password: string;
}

export function useUpdateCompany() {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: async ({ dto, password }: UpdateCompanyPayload) => {
      const authToken = await companyService.confirmPasswordForUpdate(password);
      return companyService.updateCompany({ ...dto, authToken });
    },
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['companies'] });
      queryClient.invalidateQueries({ queryKey: ['company'] });
      success(res.message || 'تم تحديث بيانات الشركة بنجاح');
    },
    onError: (err: Error) => {
      error(err.message || 'تعذر تحديث بيانات الشركة');
    },
  });
}
