import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { websitePackageService } from '../services/websitePackageService';
import {
  WebsitePackageFormValues,
  WebsitePackagesQuery,
} from '../types/websitePackage.types';

export const websitePackageKeys = {
  all: ['website-packages'] as const,
  list: (query: WebsitePackagesQuery) => [...websitePackageKeys.all, 'list', query] as const,
  allPackages: () => [...websitePackageKeys.all, 'all-packages'] as const,
  featureSlugs: () => [...websitePackageKeys.all, 'feature-slugs'] as const,
  detail: (id: number | string) => [...websitePackageKeys.all, 'detail', id] as const,
};

export const useWebsitePackages = (query: WebsitePackagesQuery) =>
  useQuery({
    queryKey: websitePackageKeys.list(query),
    queryFn: () => websitePackageService.getPackages(query),
  });

export const useAllWebsitePackages = (enabled = true) =>
  useQuery({
    queryKey: websitePackageKeys.allPackages(),
    queryFn: () => websitePackageService.getAllPackages(),
    enabled,
  });

export const usePackageFeatureSlugs = (enabled = true) =>
  useQuery({
    queryKey: websitePackageKeys.featureSlugs(),
    queryFn: () => websitePackageService.getFeatureSlugs(),
    enabled,
  });

export const useSaveWebsitePackage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      values,
      packageableId,
    }: {
      id?: number | string | null;
      values: WebsitePackageFormValues;
      packageableId: number | null;
    }) =>
      id
        ? websitePackageService.updatePackage(id, values, packageableId)
        : websitePackageService.createPackage(values, packageableId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: websitePackageKeys.all });
    },
  });
};

export const useDeleteWebsitePackage = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => websitePackageService.deletePackage(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: websitePackageKeys.all });
    },
  });
};

export const useReorderWebsitePackages = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (packages: { id: number; order: number }[]) =>
      websitePackageService.reorderPackages(packages),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: websitePackageKeys.all });
    },
  });
};

export const useSyncPackageOrder = () =>
  useMutation({
    mutationFn: ({
      id,
      order,
      slug,
    }: {
      id?: number | null;
      order: number | null;
      slug?: string;
    }) => websitePackageService.syncPackageOrder(id, order, slug),
  });
