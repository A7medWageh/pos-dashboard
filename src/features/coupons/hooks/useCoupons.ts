import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { couponService } from '../services/couponService';
import { CreateCouponDto, UpdateCouponDto } from '../types/coupon.types';

export const couponKeys = {
  all: ['coupons'] as const,
  list: (search?: string, page = 1) => [...couponKeys.all, 'list', { search, page }] as const,
  beneficiaries: (search?: string, page = 1) => [...couponKeys.all, 'beneficiaries', { search, page }] as const,
  usages: (id: string, page = 1) => [...couponKeys.all, 'usages', id, page] as const,
  applicableModels: () => [...couponKeys.all, 'applicable-models'] as const,
};

export const useCoupons = (search?: string, page = 1) => {
  return useQuery({
    queryKey: couponKeys.list(search, page),
    queryFn: () => couponService.getCoupons(search, page),
  });
};

export const useBeneficiaryCompanies = (search?: string, page = 1) => {
  return useQuery({
    queryKey: couponKeys.beneficiaries(search, page),
    queryFn: () => couponService.getBeneficiaryCompanies(page, { search }),
  });
};

/** Fetches the full coupon row on demand (live flow before opening the edit dialog). */
export const useFetchCoupon = () => {
  const queryClient = useQueryClient();
  return (id: string) =>
    queryClient.fetchQuery({
      queryKey: [...couponKeys.all, 'detail', id] as const,
      queryFn: () => couponService.getCoupon(id),
      staleTime: 0,
    });
};

export const useCouponUsages = (id?: string, page = 1) => {
  return useQuery({
    queryKey: couponKeys.usages(id ?? '', page),
    queryFn: () => couponService.getCouponUsages(id as string, page),
    enabled: Boolean(id),
  });
};

export const useApplicableModels = () => {
  return useQuery({
    queryKey: couponKeys.applicableModels(),
    queryFn: () => couponService.getApplicableModels(),
    staleTime: 5 * 60 * 1000,
  });
};

export const useCreateCoupon = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (dto: CreateCouponDto) => couponService.createCoupon(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: couponKeys.all });
    },
  });
};

export const useUpdateCoupon = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateCouponDto }) =>
      couponService.updateCoupon(id, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: couponKeys.all });
    },
  });
};

export const useDeleteCoupon = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => couponService.deleteCoupon(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: couponKeys.all });
    },
  });
};
