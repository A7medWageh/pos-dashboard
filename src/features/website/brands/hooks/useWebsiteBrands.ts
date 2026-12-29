import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/components/feedback/Toast';
import { websiteBrandService } from '../services/websiteBrandService';
import { WebsiteBrandFormValues } from '../types/websiteBrand.types';

export const websiteBrandKeys = {
  all: ['website-brands'] as const,
  list: (page: number, perPage: number) =>
    [...websiteBrandKeys.all, 'list', page, perPage] as const,
};

export const useWebsiteBrands = (page: number, perPage = 10, search = '') => {
  return useQuery({
    queryKey: [...websiteBrandKeys.all, 'list', page, perPage, search] as const,
    queryFn: () => websiteBrandService.getBrands(page, perPage, search),
  });
};

export const useCreateWebsiteBrand = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (values: WebsiteBrandFormValues) => websiteBrandService.createBrand(values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteBrandKeys.all });
      success('تمت إضافة الشريك / العلامة التجارية بنجاح');
    },
    onError: (err: Error) => {
      error(err.message || 'تعذر إضافة الشريك / العلامة التجارية');
    },
  });
};

export const useUpdateWebsiteBrand = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: WebsiteBrandFormValues }) =>
      websiteBrandService.updateBrand(id, values),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteBrandKeys.all });
      success('تم تحديث الشريك / العلامة التجارية بنجاح');
    },
    onError: (err: Error) => {
      error(err.message || 'تعذر تحديث الشريك / العلامة التجارية');
    },
  });
};

export const useDeleteWebsiteBrand = () => {
  const queryClient = useQueryClient();
  const { success, error } = useToast();

  return useMutation({
    mutationFn: (id: string) => websiteBrandService.deleteBrand(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: websiteBrandKeys.all });
      success('تم حذف الشريك / العلامة التجارية بنجاح');
    },
    onError: (err: Error) => {
      error(err.message || 'تعذر حذف الشريك / العلامة التجارية');
    },
  });
};
